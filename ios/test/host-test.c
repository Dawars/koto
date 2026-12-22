// Runs the app's sound thread (ios/Koto/host.c) on a Mac, for host.test.mjs. Commands on stdin, sound (left, right, 32-bit floats) on stdout.
// A command starting with + is for the second koto (who 1).
//   conv n: a convolution test, see host.test.mjs | open K | second K | pan v | room file.f32 (n left, then n right) | wet v | trim v | volume v | pluck s vel | queue at s vel | press s semis | render frames
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include "host.h"
static char *slurp(const char *p, long *n) { FILE *f = fopen(p, "rb"); if (!f) { perror(p); exit(1); } fseek(f, 0, SEEK_END); *n = ftell(f); rewind(f); char *b = malloc(*n); if (fread(b, 1, *n, f) != (size_t)*n) exit(1); fclose(f); return b; }
int main(int argc, char **argv) {
  if (argc < 3) { fprintf(stderr, "host-test body-mesh.bin order.json < commands\n"); return 1; }
  long n; char *mesh = slurp(argv[1], &n), *json = slurp(argv[2], &n); static int32_t order[1024]; int no = 0;
  for (char *p = json; p < json + n && no < 1024; ) { if (*p >= '0' && *p <= '9') order[no++] = (int32_t)strtol(p, &p, 10); else p++; }
  char line[512], cmd[32], path[400]; static float L[8192], R[8192], both[16384]; HostOut o;
  double lengths[13]; const int steps[13] = { 0, -7, -5, -4, 0, 1, 5, 7, 8, 12, 13, 17, 19 }; for (int s = 0; s < 13; s++) lengths[s] = sqrt(147.0 / 0.00105) / (2 * 293.665 * pow(2, steps[s] / 12.0));
  int chunk = 0; const int sizes[4] = { 100, 156, 256, 37 };
  while (fgets(line, sizeof line, stdin)) {
    double a = NAN, b = NAN, c = NAN; if (sscanf(line, "%31s", cmd) != 1) continue; sscanf(line, "%*s %lf %lf %lf", &a, &b, &c); HostMsg m; memset(&m, 0, sizeof m);
    if (cmd[0] == '+') { m.who = 1; memmove(cmd, cmd + 1, strlen(cmd)); }
    if (!strcmp(cmd, "conv")) {      // a random response of a taps, random sound of b blocks: the convolution, then the exact sum, both to stdout
      int taps = (int)a, blocks = (int)b; float *ir = malloc(2 * taps * 4), *x = malloc(2 * blocks * 128 * 4), y[128]; srand(7); for (int i = 0; i < 2 * taps; i++) ir[i] = rand() / (float)RAND_MAX - .5f; for (int i = 0; i < 2 * blocks * 128; i++) x[i] = rand() / (float)RAND_MAX - .5f;
      Conv *cv = host_conv_new(ir, ir + taps, taps); double worst = 0, peak = 0;
      for (int k = 0; k < blocks; k++) for (int ch = 0; ch < 2; ch++) { host_conv_run(cv, x + ch * blocks * 128 + k * 128, y, ch); for (int i = 0; i < 128; i++) { const int t = k * 128 + i; double e = 0; for (int j = 0; j < taps && j <= t; j++) e += (double)ir[ch * taps + j] * x[ch * blocks * 128 + t - j]; worst = fmax(worst, fabs(e - y[i])); peak = fmax(peak, fabs(e)); } }
      printf("%g\n", worst / peak); host_conv_free(cv); free(ir); free(x); return 0;
    }
    if (!strcmp(cmd, "open")) { if (!host_open(48000, mesh, order, no, lengths, KOTO_MESH, (int)a)) return 1; continue; }
    if (!strcmp(cmd, "room")) { long k; sscanf(line, "%*s %399s", path); float *f = (float *)slurp(path, &k); m.type = HM_ROOM; m.ptr = host_conv_new(f, f + k / 8, (int32_t)(k / 8)); free(f); }
    else if (!strcmp(cmd, "wet")) { m.type = HM_WET; m.a = a; } else if (!strcmp(cmd, "trim")) { m.type = HM_TRIM; m.a = a; } else if (!strcmp(cmd, "volume")) { m.type = HM_VOLUME; m.a = a; }
    else if (!strcmp(cmd, "second")) { m.type = HM_SECOND; m.who = 1; m.ptr = host_second_new(lengths, KOTO_MESH, (int)a); if (!m.ptr) return 1; }
    else if (!strcmp(cmd, "pan")) { m.type = HM_PAN; m.a = a; }
    else if (!strcmp(cmd, "pluck")) { m.type = HM_PLUCK; m.s = (int)a; m.a = b; }
    else if (!strcmp(cmd, "queue")) { m.type = HM_PLUCK; m.queued = 1; m.at = a; m.s = (int)b; m.a = c; }
    else if (!strcmp(cmd, "press")) { m.type = HM_PRESS; m.s = (int)a; m.a = b; m.b = 0.025; }
    else if (!strcmp(cmd, "render")) { for (int left = (int)a; left > 0; ) { int k = sizes[chunk++ % 4]; if (k > left) k = left; host_render(L, R, k); for (int i = 0; i < k; i++) { both[2 * i] = L[i]; both[2 * i + 1] = R[i]; } fwrite(both, 4, 2 * k, stdout); left -= k; } while (host_poll(&o)) { if (o.type == HO_PLAYED) fprintf(stderr, "played %d left %d\n", o.s, o.left); if (o.type == HO_FREE) host_conv_free(o.ptr); } continue; }
    else { fprintf(stderr, "unknown: %s", line); return 1; }
    if (!host_post(&m)) return 1;
  }
  return 0;
}
