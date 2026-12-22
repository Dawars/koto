// The app's sound: the koto engine (docs/engine/koto.c) on the phone's real-time audio thread, with what the page's audio graph adds
// in sound.js (volume, trim, the microphone tone, the room and the soft limit). Swift posts messages; the audio thread answers through host_poll.
// Nothing on the audio thread allocates, locks or waits: the two directions are single-writer rings.
#ifndef KOTO_HOST_H
#define KOTO_HOST_H
#include <stdint.h>
#include "koto.h"

enum {      // what a message does, as in koto-processor.js
  HM_PLUCK = 1, HM_RUB, HM_PRESS, HM_STILL, HM_LAND, HM_LIFT, HM_MOVE, HM_FALL, HM_STAND, HM_HIT, HM_SET, HM_BODY, HM_PLACE, HM_VOLUME, HM_FEW, HM_SILENCE,
  HM_STOP, HM_REPORT, HM_ROOM, HM_TONE, HM_WET, HM_TRIM,
  HM_SECOND, HM_PAN      // the second koto of duets: ptr from host_second_new (NULL: gone); where a koto sits, -1 left to 1 right
};
typedef struct {
  int32_t type, s, queued, hasOpt;      // queued: played at `at` (seconds of the audio clock), as a note of a song
  int32_t who;                          // 0: the player's koto, 1: the second koto of a duet
  double at, a, b, c, d, e;              // the numbers of each type: see host_run in host.c
  KotoPluck pk; KotoParams p; const void *ptr;
} HostMsg;

enum { HO_PLAYED = 1, HO_LEVEL, HO_WORK, HO_FREE, HO_DROP };      // HO_FREE: a Conv to free, HO_DROP: a second koto (host_player_free)
typedef struct { int32_t type, s, left, K; double work; float level[KOTO_NS], bend[KOTO_NS]; void *ptr; } HostOut;

typedef struct Conv Conv;      // a convolution with a stereo impulse response (the room, the microphone tone)
Conv *host_conv_new(const float *irL, const float *irR, int32_t n);      // on the main thread; send it with HM_ROOM or HM_TONE
void host_conv_free(Conv *c);                                         // when HO_FREE gives it back
void host_conv_run(Conv *c, const float *in, float *out, int32_t ch);  // one block of 128, channel 0 then 1: for tests

// mesh: body-mesh.bin, order: order.json, both kept by the caller for as long as the koto plays. lengths: 13; kind: KOTO_MESH or KOTO_SKETCH;
// want: how many resonances (0: all). Call with the sound stopped.
int host_open(double fs, const void *mesh, const int32_t *order, int32_t norder, const double *lengths, int32_t kind, int32_t want);
typedef struct Player Player;      // a koto with its own queue of notes
// The second koto of a duet, on the main thread after host_open; send it with HM_SECOND (who 1). want: how many resonances (0: all).
Player *host_second_new(const double *lengths, int32_t kind, int32_t want);
void host_player_free(Player *p);                 // when HO_DROP gives one back
int host_post(const HostMsg *m);                  // from one thread only (Swift's main thread); 0 when the ring is full
int host_poll(HostOut *o);                        // the same thread: 1 while there is something
double host_now(void);                            // seconds of the audio clock, now
void host_render(float *L, float *R, int32_t n);  // the audio thread (or a test)
// The phone's audio output (RemoteIO), calling host_render. Not in tests built with KOTO_HOST_NO_AUDIO.
int host_audio_start(double fs);
void host_audio_stop(void);
uint32_t host_audio_calls(void);      // how often the phone has asked for sound: stands still when the output was stopped
#endif
