// Plays a scene with the native build of koto.c, as the iPhone app does: test/c-engine.test.mjs compares it with the WebAssembly build.
// Reads commands from stdin, one per line, and writes the sound (left, right as 32-bit floats, 128 at a time) to stdout. Arguments: body-mesh.bin order.json
//   body mesh K | body sketch | place body-stand.bin | run blocks | pluck s vel [pos] | press s semis time | move s L | fall s vel | stand s | hit s speed | land s | lift s | still s | rub s vel time from to speed | set mobility ji path
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include "koto.h"

static char *slurp(const char *path, long *n) { FILE *f = fopen(path, "rb"); if (!f) { perror(path); exit(1); } fseek(f, 0, SEEK_END); *n = ftell(f); rewind(f); char *b = malloc(*n + 1); if (fread(b, 1, *n, f) != (size_t)*n) exit(1); b[*n] = 0; fclose(f); return b; }

int main(int argc, char **argv) {
  if (argc < 3) { fprintf(stderr, "play body-mesh.bin order.json < scene\n"); return 1; }
  long n; char *mesh = slurp(argv[1], &n), *json = slurp(argv[2], &n); int order[1024], no = 0;
  for (char *p = json; *p && no < 1024; ) { if (*p >= '0' && *p <= '9') { order[no++] = (int)strtol(p, &p, 10); } else p++; }
  const int Kmax = 720; void *mem = calloc(1, koto_size(Kmax)); Koto *k = koto_init(mem, Kmax, 48000);
  double L[13]; const int steps[13] = { 0, -7, -5, -4, 0, 1, 5, 7, 8, 12, 13, 17, 19 }; for (int s = 0; s < 13; s++) L[s] = sqrt(147.0 / 0.00105) / (2 * 293.665 * pow(2, steps[s] / 12.0)); koto_lengths(k, L);
  float outL[128], outR[128], both[256]; char line[512], cmd[32]; KotoPluck pk; int started = 0, Kb = 0; char *placed = NULL;
  while (fgets(line, sizeof line, stdin)) {
    double a = NAN, b = NAN, c = NAN, d = NAN, e = NAN, f = NAN; char word[32] = ""; if (sscanf(line, "%31s", cmd) != 1) continue;
    if (!strcmp(cmd, "body")) { int K = 0; sscanf(line, "%*s %31s %d", word, &K); if (!strcmp(word, "mesh")) { K = koto_fill_mesh(k, mesh, K < 720 ? order : NULL, K); koto_use_body(k, K, KOTO_MESH); Kb = K; } else { koto_fill_sketch(k, 64); koto_use_body(k, 64, KOTO_SKETCH); } started = 1; continue; }
    if (!started) { fprintf(stderr, "body first\n"); return 1; }
    if (!strcmp(cmd, "place")) { long m; char path[400]; sscanf(line, "%*s %399s", path); free(placed); placed = slurp(path, &m); koto_fill_place(k, mesh, placed, Kb < 720 ? order : NULL, Kb); koto_use_body(k, Kb, KOTO_MESH); continue; }
    sscanf(line, "%*s %lf %lf %lf %lf %lf %lf", &a, &b, &c, &d, &e, &f); int s = (int)a;
    if (!strcmp(cmd, "run")) for (int i = 0; i < (int)a; i++) { koto_process(k, outL, outR, 128); for (int j = 0; j < 128; j++) { both[2 * j] = outL[j]; both[2 * j + 1] = outR[j]; } fwrite(both, 4, 256, stdout); }
    else if (!strcmp(cmd, "pluck")) { koto_pluck_clear(&pk); pk.pluckPos = c; koto_pluck(k, s, b, &pk); }
    else if (!strcmp(cmd, "press")) koto_press(k, s, b, c);
    else if (!strcmp(cmd, "move")) koto_move(k, s, b, 0);
    else if (!strcmp(cmd, "fall")) koto_fall(k, s, b);
    else if (!strcmp(cmd, "stand")) koto_stand(k, s, NAN);
    else if (!strcmp(cmd, "hit")) koto_hit(k, s, b, NAN);
    else if (!strcmp(cmd, "land")) koto_land(k, s, NAN, NAN, NAN, NAN, NAN);
    else if (!strcmp(cmd, "lift")) koto_lift(k, s);
    else if (!strcmp(cmd, "still")) koto_still(k, s, NAN);
    else if (!strcmp(cmd, "rub")) koto_rub(k, s, b, c, d, e, f);
    else if (!strcmp(cmd, "set")) { KotoParams p = *koto_params(k); p.mobility = a; p.ji = (int)b; p.path = (int)c; koto_set(k, &p); }
    else { fprintf(stderr, "unknown: %s", line); return 1; }
  }
  return 0;
}
