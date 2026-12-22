// The app's sound thread: koto-processor.js and the audio graph of sound.js, in C. See host.h.
#include "host.h"
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <stdatomic.h>
#include <Accelerate/Accelerate.h>
#include <mach/mach_time.h>
#ifndef KOTO_HOST_NO_AUDIO
#include <AudioToolbox/AudioToolbox.h>
#endif

#define B 128                 // the engine's block, as in the browser
#define LOGN 8
#define N 256                 // the FFT of the convolutions: two blocks
#define RING 8192             // messages in, a power of two
#define OUTS 4096             // messages out
#define QMAX 8192             // notes waiting

// ---- the rings between Swift's thread and the audio thread ----
static struct { _Atomic uint32_t head, tail; HostMsg m[RING]; } inbox;
static struct { _Atomic uint32_t head, tail; HostOut m[OUTS]; } outbox;
int host_post(const HostMsg *m) {
  uint32_t h = atomic_load_explicit(&inbox.head, memory_order_relaxed), t = atomic_load_explicit(&inbox.tail, memory_order_acquire); if (h - t >= RING) return 0;
  inbox.m[h & (RING - 1)] = *m; atomic_store_explicit(&inbox.head, h + 1, memory_order_release); return 1;
}
static int take(HostMsg *m) {
  uint32_t t = atomic_load_explicit(&inbox.tail, memory_order_relaxed), h = atomic_load_explicit(&inbox.head, memory_order_acquire); if (t == h) return 0;
  *m = inbox.m[t & (RING - 1)]; atomic_store_explicit(&inbox.tail, t + 1, memory_order_release); return 1;
}
static HostOut *say(int32_t type) {      // the next free message out, or NULL when Swift is behind (then it is dropped)
  uint32_t h = atomic_load_explicit(&outbox.head, memory_order_relaxed), t = atomic_load_explicit(&outbox.tail, memory_order_acquire); if (h - t >= OUTS) return NULL;
  HostOut *o = &outbox.m[h % OUTS]; memset(o, 0, sizeof *o); o->type = type; return o;
}
static void said(void) { atomic_store_explicit(&outbox.head, atomic_load_explicit(&outbox.head, memory_order_relaxed) + 1, memory_order_release); }
int host_poll(HostOut *o) {
  uint32_t t = atomic_load_explicit(&outbox.tail, memory_order_relaxed), h = atomic_load_explicit(&outbox.head, memory_order_acquire); if (t == h) return 0;
  *o = outbox.m[t % OUTS]; atomic_store_explicit(&outbox.tail, t + 1, memory_order_release); return 1;
}

// ---- convolution in blocks of 128 (uniformly partitioned, overlap-save): as a ConvolverNode, and no later ----
static FFTSetup fft;
struct Conv { int32_t P, pos; float *H, *X, *acc, *frame, *prev; };      // H, X: P partitions x 2 channels x N (split: N/2 real, N/2 imaginary)
static DSPSplitComplex split(float *a) { return (DSPSplitComplex){ a, a + N / 2 }; }
Conv *host_conv_new(const float *irL, const float *irR, int32_t n) {
  if (!fft) fft = vDSP_create_fftsetup(LOGN, kFFTRadix2);
  Conv *c = calloc(1, sizeof *c); c->P = (n + B - 1) / B; c->H = calloc((size_t)c->P * 2 * N, 4); c->X = calloc((size_t)c->P * 2 * N, 4); c->acc = calloc(N, 4); c->frame = calloc(N, 4); c->prev = calloc(2 * B, 4);
  for (int ch = 0; ch < 2; ch++) for (int p = 0; p < c->P; p++) {
    const float *ir = ch ? irR : irL; float t[N] = { 0 }; for (int i = 0; i < B && p * B + i < n; i++) t[i] = ir[p * B + i] / (4.0f * N);      // vDSP's forward transforms count twice, its inverse N times
    DSPSplitComplex h = split(c->H + ((size_t)p * 2 + ch) * N); vDSP_ctoz((const DSPComplex *)t, 2, &h, 1, N / 2); vDSP_fft_zrip(fft, &h, 1, LOGN, FFT_FORWARD);
  }
  return c;
}
void host_conv_free(Conv *c) { if (!c) return; free(c->H); free(c->X); free(c->acc); free(c->frame); free(c->prev); free(c); }
static void conv_run(Conv *c, const float *in, float *out, int ch) {      // one block of one channel; call for channel 0, then 1
  float *prev = c->prev + ch * B; memcpy(c->frame, prev, B * 4); memcpy(c->frame + B, in, B * 4); memcpy(prev, in, B * 4);
  DSPSplitComplex x = split(c->X + ((size_t)c->pos * 2 + ch) * N), a = split(c->acc); vDSP_ctoz((const DSPComplex *)c->frame, 2, &x, 1, N / 2); vDSP_fft_zrip(fft, &x, 1, LOGN, FFT_FORWARD);
  memset(c->acc, 0, N * 4);
  for (int p = 0; p < c->P; p++) {
    DSPSplitComplex X = split(c->X + ((size_t)((c->pos - p + c->P) % c->P) * 2 + ch) * N), H = split(c->H + ((size_t)p * 2 + ch) * N);
    const float xr = X.realp[0], xi = X.imagp[0], hr = H.realp[0], hi = H.imagp[0];
    vDSP_zvma(&X, 1, &H, 1, &a, 1, &a, 1, N / 2);
    a.realp[0] += xi * hi; a.imagp[0] += xi * hi - xr * hi - xi * hr;      // bin 0 holds two real numbers (0 Hz and the highest), not one complex
  }
  vDSP_fft_zrip(fft, &a, 1, LOGN, FFT_INVERSE); vDSP_ztoc(&a, 1, (DSPComplex *)c->frame, 2, N / 2); memcpy(out, c->frame + B, B * 4);
  if (ch) c->pos = (c->pos + 1) % c->P;
}
void host_conv_run(Conv *c, const float *in, float *out, int32_t ch) { conv_run(c, in, out, ch); }

// ---- the koto and its queue (koto-processor.js) ----
static struct {
  Koto *k; void *mem; double fs; _Atomic int ready;
  const void *mesh, *place; const int32_t *order; int32_t norder, kind, want, most, wider, report, bad, tick;
  HostMsg q[QMAX]; int32_t qh, qn;
  double volume, busy; int32_t blocks; uint64_t frames;
  float eL[B], eR[B], fL[B], fR[B]; int32_t have;            // fL, fR: a block made, of which `have` samples are still to give
  Conv *room, *tone; double wet, wetT, trim, trimT, toneG, toneT, step;
  float t1[B], t2[B], t3[B], t4[B];
} H;
static _Atomic uint64_t clockFrames, clockMach; static double tick_s;
static double soft(double x) { double a = fabs(x); return a < 0.7 ? x : copysign(0.7 + 0.28 * tanh((a - 0.7) / 0.28), x); }
static int32_t nowK(void) { return (int32_t)koto_get(H.k, KG_K, 0); }
static int32_t aim(void) { int32_t K = H.norder; if (H.want && H.want < K) K = H.want; if (H.most && H.most < K) K = H.most; return K; }
static void meshOf(int32_t K) { if (H.place) koto_fill_place(H.k, H.mesh, H.place, H.order, K); else koto_fill_mesh(H.k, H.mesh, H.order, K); koto_use_body(H.k, K, KOTO_MESH); }
static void fit(void) {      // as many resonances as wanted and as the phone can do: fewer at once, more only while no string sounds
  if (!H.order || H.kind != KOTO_MESH) return; int32_t K = aim(), was = nowK(); H.wider = K > was; if (K == was || (H.wider && !koto_get(H.k, KG_ASLEEP, 0))) return;
  if (H.wider) meshOf(K); else koto_shrink(H.k, K); H.wider = 0;
}
static void balance(void) {
  double load = H.busy / (H.blocks * B / H.fs); H.busy = 0; H.blocks = 0; HostOut *o;
  if (H.report && (o = say(HO_WORK))) { o->work = load; o->K = nowK(); said(); }
  if (!H.order || load < .6) { H.bad = 0; return; } int32_t K = nowK(); if (K > 60) { double f = .5 / load; H.most = (int32_t)fmax(60, round(K * fmin(.7, f))); fit(); }
}
static void run(const HostMsg *m) {
  Koto *k = H.k; int32_t s = m->s; HostOut *o;
  switch (m->type) {
    case HM_PLUCK: koto_pluck(k, s, m->a, m->hasOpt ? &m->pk : NULL); break;
    case HM_RUB: koto_rub(k, s, m->a, m->b, m->c, m->d, m->e); break;
    case HM_PRESS: koto_press(k, s, m->a, m->b); break;
    case HM_STILL: koto_still(k, s, NAN); break;
    case HM_LAND: koto_land(k, s, m->a, m->b, m->c, m->d, m->e); if (m->hasOpt) koto_still(k, s, NAN); break;      // hasOpt: the finger mutes the string, as in koto-wasm-engine.js
    case HM_LIFT: koto_lift(k, s); break;
    case HM_MOVE: koto_move(k, s, m->a, 0); break;
    case HM_FALL: koto_fall(k, s, m->a); break;
    case HM_STAND: koto_stand(k, s, m->a); break;
    case HM_HIT: koto_hit(k, s, m->a, m->b); break;
    case HM_SET: koto_set(k, &m->p); break;
    case HM_BODY: koto_silence(k); H.kind = s; if (s == KOTO_MESH && H.mesh) meshOf(aim()); else { H.kind = KOTO_SKETCH; koto_fill_sketch(k, 64); koto_use_body(k, 64, KOTO_SKETCH); } break;
    case HM_PLACE: H.place = m->ptr; if (H.kind == KOTO_MESH && H.mesh) { koto_silence(k); meshOf(nowK()); } break;      // on the floor, a stand or a desk
    case HM_VOLUME: H.volume = m->a; break;
    case HM_FEW: H.want = s; fit(); break;
    case HM_SILENCE: H.qn = 0; koto_silence(k); break;
    case HM_STOP: H.qn = 0; break;
    case HM_REPORT: H.report = s; H.busy = 0; H.blocks = 0; break;
    case HM_ROOM: if (H.room && (o = say(HO_FREE))) { o->ptr = H.room; said(); } H.room = (Conv *)m->ptr; break;
    case HM_TONE: if (m->ptr) { if (H.tone && (o = say(HO_FREE))) { o->ptr = H.tone; said(); } H.tone = (Conv *)m->ptr; H.toneT = 1; } else H.toneT = 0; break;
    case HM_WET: H.wetT = m->a; break;
    case HM_TRIM: H.trimT = m->a; break;
  }
}
static void enqueue(const HostMsg *m) {      // in time order; songs come in order, so this is nearly always at the end
  if (H.qn >= QMAX) return; int32_t j = H.qn++;
  while (j > 0 && H.q[(H.qh + j - 1) & (QMAX - 1)].at > m->at) { H.q[(H.qh + j) & (QMAX - 1)] = H.q[(H.qh + j - 1) & (QMAX - 1)]; j--; }
  H.q[(H.qh + j) & (QMAX - 1)] = *m;
}
static void block(void) {
  HostMsg m; HostOut *o; while (take(&m)) { if (m.queued) enqueue(&m); else run(&m); }
  if (H.wider && koto_get(H.k, KG_ASLEEP, 0)) fit();
  const double now = (double)H.frames / H.fs;
  while (H.qn && H.q[H.qh].at <= now) { const HostMsg *n = &H.q[H.qh]; run(n); H.qh = (H.qh + 1) & (QMAX - 1); H.qn--; if ((o = say(HO_PLAYED))) { o->s = n->s; o->left = H.qn; said(); } }
  const uint64_t t0 = mach_absolute_time(); koto_process(H.k, H.eL, H.eR, B); const int busy = !koto_get(H.k, KG_ASLEEP, 0);
  if (++H.tick % 12 == 0 && (o = say(HO_LEVEL))) { const double *lv = koto_addr(H.k, KA_LEVEL), *bd = koto_addr(H.k, KA_BEND); for (int s = 0; s < KOTO_NS; s++) { o->level[s] = (float)lv[s]; o->bend[s] = (float)bd[s]; } said(); }
  // the graph of sound.js: volume and limit (the processor), trim, microphone tone or straight, + room, then the soft limit of the output
  float *dL = H.t1, *dR = H.t2;
  for (int i = 0; i < B; i++) { H.trim += (H.trimT - H.trim) * H.step; dL[i] = (float)(soft(H.eL[i] * H.volume) * H.trim); dR[i] = (float)(soft(H.eR[i] * H.volume) * H.trim); }
  if (H.tone) {
    conv_run(H.tone, dL, H.t3, 0); conv_run(H.tone, dR, H.t4, 1);
    for (int i = 0; i < B; i++) { H.toneG += (H.toneT - H.toneG) * H.step; dL[i] += (float)(H.toneG * (H.t3[i] - dL[i])); dR[i] += (float)(H.toneG * (H.t4[i] - dR[i])); }
    if (H.toneT == 0 && H.toneG < 1e-5 && (o = say(HO_FREE))) { o->ptr = H.tone; said(); H.tone = NULL; H.toneG = 0; }
  }
  if (H.room) { conv_run(H.room, dL, H.t3, 0); conv_run(H.room, dR, H.t4, 1); } else { memset(H.t3, 0, sizeof H.t3); memset(H.t4, 0, sizeof H.t4); }
  for (int i = 0; i < B; i++) { H.wet += (H.wetT - H.wet) * H.step; H.fL[i] = (float)soft(fmax(-4, fmin(4, dL[i] + H.wet * H.t3[i]))); H.fR[i] = (float)soft(fmax(-4, fmin(4, dR[i] + H.wet * H.t4[i]))); }
  if (busy) { H.busy += (mach_absolute_time() - t0) * tick_s; if (++H.blocks >= 750) balance(); }
  H.frames += B;
}
void host_render(float *L, float *R, int32_t n) {
  if (!atomic_load_explicit(&H.ready, memory_order_acquire)) { memset(L, 0, n * 4); memset(R, 0, n * 4); return; }
  atomic_store_explicit(&clockMach, mach_absolute_time(), memory_order_relaxed); atomic_store_explicit(&clockFrames, H.frames - H.have, memory_order_relaxed);
  for (int o = 0; o < n; ) {
    if (!H.have) { block(); H.have = B; }
    int m = n - o < H.have ? n - o : H.have, at = B - H.have; memcpy(L + o, H.fL + at, m * 4); memcpy(R + o, H.fR + at, m * 4); o += m; H.have -= m;
  }
}
double host_now(void) {
  if (!H.fs) return 0; const double since = (mach_absolute_time() - atomic_load_explicit(&clockMach, memory_order_relaxed)) * tick_s;
  return atomic_load_explicit(&clockFrames, memory_order_relaxed) / H.fs + fmin(fmax(since, 0), 0.1);
}
int host_open(double fs, const void *mesh, const int32_t *order, int32_t norder, const double *lengths, int32_t kind, int32_t want) {
  atomic_store(&H.ready, 0); if (!tick_s) { mach_timebase_info_data_t tb; mach_timebase_info(&tb); tick_s = (double)tb.numer / tb.denom * 1e-9; }
  const int32_t Kmax = 718; free(H.mem); H.mem = calloc(1, koto_size(Kmax)); if (!H.mem) return 0; H.k = koto_init(H.mem, Kmax, fs); H.fs = fs;
  H.mesh = mesh; H.order = order; H.norder = order ? norder : Kmax; H.place = NULL; H.want = want; H.most = 0; H.wider = 0; H.report = 0; H.bad = 0; H.tick = 0;
  H.qh = H.qn = 0; H.volume = 1; H.busy = 0; H.blocks = 0; H.have = 0; H.frames = 0;
  if (H.room) host_conv_free(H.room); if (H.tone) host_conv_free(H.tone); H.room = H.tone = NULL; H.wet = H.wetT = 0.55; H.trim = H.trimT = 1; H.toneG = H.toneT = 0; H.step = 1 - exp(-1 / (fs * 0.02));      // setTargetAtTime(v, t, 0.02)
  atomic_store(&inbox.head, 0); atomic_store(&inbox.tail, 0); atomic_store(&outbox.head, 0); atomic_store(&outbox.tail, 0);
  koto_lengths(H.k, lengths); H.kind = mesh && kind == KOTO_MESH ? KOTO_MESH : KOTO_SKETCH;
  if (H.kind == KOTO_MESH) meshOf(aim()); else { koto_fill_sketch(H.k, 64); koto_use_body(H.k, 64, KOTO_SKETCH); }
  atomic_store_explicit(&clockFrames, 0, memory_order_relaxed); atomic_store_explicit(&clockMach, mach_absolute_time(), memory_order_relaxed);
  atomic_store_explicit(&H.ready, 1, memory_order_release); return 1;
}

#ifndef KOTO_HOST_NO_AUDIO
// ---- the phone's output: RemoteIO, 32-bit floats, two separate channels ----
static AudioUnit unit;
static _Atomic uint32_t calls;
uint32_t host_audio_calls(void) { return atomic_load_explicit(&calls, memory_order_relaxed); }
static OSStatus render(void *ref, AudioUnitRenderActionFlags *flags, const AudioTimeStamp *ts, UInt32 bus, UInt32 n, AudioBufferList *io) {
  atomic_fetch_add_explicit(&calls, 1, memory_order_relaxed); (void)ref; (void)flags; (void)ts; (void)bus; float *L = io->mBuffers[0].mData, *R = io->mNumberBuffers > 1 ? io->mBuffers[1].mData : L;
  if (R == L) { static float spare[4096]; if (n > 4096) n = 4096; host_render(L, spare, (int32_t)n); } else host_render(L, R, (int32_t)n);
  return noErr;
}
int host_audio_start(double fs) {
  if (unit) return 1;
  AudioComponentDescription d = { kAudioUnitType_Output, kAudioUnitSubType_RemoteIO, kAudioUnitManufacturer_Apple, 0, 0 }; AudioComponent c = AudioComponentFindNext(NULL, &d);
  if (!c || AudioComponentInstanceNew(c, &unit)) return 0;
  AudioStreamBasicDescription f = { fs, kAudioFormatLinearPCM, kAudioFormatFlagIsFloat | kAudioFormatFlagIsPacked | kAudioFormatFlagIsNonInterleaved, 4, 1, 4, 2, 32, 0 };
  AURenderCallbackStruct cb = { render, NULL };
  if (AudioUnitSetProperty(unit, kAudioUnitProperty_StreamFormat, kAudioUnitScope_Input, 0, &f, sizeof f) || AudioUnitSetProperty(unit, kAudioUnitProperty_SetRenderCallback, kAudioUnitScope_Input, 0, &cb, sizeof cb)
      || AudioUnitInitialize(unit) || AudioOutputUnitStart(unit)) { AudioComponentInstanceDispose(unit); unit = NULL; return 0; }
  return 1;
}
void host_audio_stop(void) { if (!unit) return; AudioOutputUnitStop(unit); AudioUnitUninitialize(unit); AudioComponentInstanceDispose(unit); unit = NULL; }
#endif
