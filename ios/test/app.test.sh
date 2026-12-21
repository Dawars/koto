#!/bin/sh
# The app's own code on this Mac, with the real game: see app-test.swift. Needs Xcode. sh ios/test/app.test.sh
set -e
here=$(cd "$(dirname "$0")" && pwd); out=$(mktemp -d)
for c in "$here/../Koto/host.c" "$here/../../docs/engine/koto.c"; do xcrun clang -O2 -ffp-contract=off -DKOTO_HOST_NO_AUDIO -I"$here/../Koto" -I"$here/../../docs/engine" -c "$c" -o "$out/$(basename "$c" .c).o"; done
cp "$here/app-test.swift" "$out/main.swift"      # top-level code is only allowed there
xcrun swiftc -O -import-objc-header "$here/../Koto/Koto-Bridging-Header.h" -Xcc -I"$here/../Koto" -Xcc -I"$here/../../docs/engine" -Xcc -DKOTO_HOST_NO_AUDIO \
  "$here/../Koto/Bridge.swift" "$out/main.swift" "$out/host.o" "$out/koto.o" -framework WebKit -framework Accelerate -framework AppKit -o "$out/app-test"
"$out/app-test" "$here/../../docs"; status=$?; rm -rf "$out"; exit $status
