// The app on a Mac: the real game page in WebKit, the app's bridge and file server (Bridge.swift) and its sound thread (host.c), as on the
// iPhone, but silent: a clock here calls the sound thread instead of the phone's output. Plays free notes and a song and checks what comes back.
// Built and run by app.test.sh.
import AppKit
import WebKit

final class Pump {      // stands in for the phone's audio output: asks for 256 samples every 5.3 ms
  var on = false, peak: Float = 0, rendered = 0
  func start(_ fs: Double) {
    on = true; let t = Thread { [self] in
      var L = [Float](repeating: 0, count: 256), R = L; let start = Date()
      while on { host_render(&L, &R, 256); rendered += 256; for x in L { peak = max(peak, abs(x)) }; let due = Double(rendered) / fs - Date().timeIntervalSince(start); if due > 0 { Thread.sleep(forTimeInterval: due) } }
    }
    t.qualityOfService = .userInteractive; t.start()
  }
  func stop() { on = false; Thread.sleep(forTimeInterval: 0.02) }
}

let docs = URL(fileURLWithPath: CommandLine.arguments[1]), pump = Pump(), bridge = KotoBridge(files: docs)
var opened = 0
bridge.startAudio = { fs in opened += 1; pump.rendered = 0; pump.start(fs) }
bridge.stopAudio = { pump.stop() }
let app = NSApplication.shared
let web = gameView(files: docs, bridge: bridge)
web.frame = NSRect(x: 0, y: 0, width: 1280, height: 720)
let window = NSWindow(contentRect: web.frame, styleMask: [.titled], backing: .buffered, defer: false); window.contentView = web
web.load(URLRequest(url: URL(string: "koto://app/play.html?debug=1")!))
var failed = 0
func ok(_ c: Bool, _ m: String) { print((c ? "ok   " : "FAIL ") + m); if !c { failed += 1 } }
func js(_ s: String, _ done: @escaping (Any?) -> Void) {
  web.callAsyncJavaScript(s, arguments: [:], in: nil, in: .page) { r in if case .success(let v) = r { done(v) } else if case .failure(let e) = r { print("js:", e); done(nil) } }
}
let watch = "const f = globalThis.__koto; if (f && !f.watched) { const g = l => { for (const d of l) { const k = ['level', 'played', 'work'].find(k => k in d) ?? '?'; (globalThis.__seen ??= {})[k] = (globalThis.__seen[k] ?? 0) + 1; } f(l); }; g.watched = true; globalThis.__koto = g; }"
DispatchQueue.main.asyncAfter(deadline: .now() + 4) {
  js("document.getElementById('free').click(); await new Promise(r => setTimeout(r, 2500)); \(watch); for (const k of ['Digit3', 'Digit5', 'Digit8']) { window.dispatchEvent(new KeyboardEvent('keydown', { code: k, key: k.slice(5), bubbles: true })); await new Promise(r => setTimeout(r, 250)); window.dispatchEvent(new KeyboardEvent('keyup', { code: k, key: k.slice(5), bubbles: true })); } await new Promise(r => setTimeout(r, 1200)); return JSON.stringify({ app: !!globalThis.KOTO_APP, seen: globalThis.__seen ?? {}, hash: location.hash, quality: document.getElementById('quality')?.innerText ?? '' })") { v in
    let s = v as? String ?? "{}"; print("free play:", s.prefix(600))
    let d = (try? JSONSerialization.jsonObject(with: Data(s.utf8))) as? [String: Any] ?? [:], seen = d["seen"] as? [String: Int] ?? [:]
    ok(d["app"] as? Bool == true, "the page knows it is in the app")
    ok(opened == 1, "the page opened the app's koto once (\(opened))")
    ok((seen["level"] ?? 0) > 20, "the strings' levels come back from the app (\(seen["level"] ?? 0) times)")
    ok(pump.peak > 0.01, String(format: "three keys played the app's koto (loudest sample %.3f)", pump.peak))
    // a song: "Listen first" in the menu plays one, on the page's clock
    js("history.back(); await new Promise(r => setTimeout(r, 1500)); globalThis.__seen = {}; document.getElementById('watch').click(); await new Promise(r => setTimeout(r, 6000)); \(watch); await new Promise(r => setTimeout(r, 3000)); return JSON.stringify({ seen: globalThis.__seen ?? {}, hash: location.hash })") { v in
      let s = v as? String ?? "{}"; print("listen first:", s.prefix(400))
      let d = (try? JSONSerialization.jsonObject(with: Data(s.utf8))) as? [String: Any] ?? [:], seen = d["seen"] as? [String: Int] ?? [:]
      ok((seen["played"] ?? 0) >= 3, "the song's notes are played by the app and told back (\(seen["played"] ?? 0))")
      // a game of Furusato for two kotos (opened for this test): the second koto plays its part beside the player's, also from the app
      web.evaluateJavaScript("localStorage.setItem('game-path', 'furusato-duo easy'); localStorage.setItem('game-first', 'menu'); location.hash = '#/song/furusato-duo/easy'; location.reload(); 0", completionHandler: nil)
      DispatchQueue.main.asyncAfter(deadline: .now() + 5) { web.evaluateJavaScript("document.getElementById('tuneIt').click(); 0", completionHandler: nil) }      // the card of the song: play
      DispatchQueue.main.asyncAfter(deadline: .now() + 13) {
        js("const g = window.kotoGame; return location.hash + ' ' + JSON.stringify({ mode: g?.st.mode, game: !!g?.st.game, second: !!g?.st.game?.c?.second, light: g?.sound.light, app: !!g?.sound.node?.app, say: document.getElementById('say')?.innerText, card: [...document.querySelectorAll('dialog[open], .card:not([hidden])')].map(e => e.id).join() })") { v in
          print("game:", v as? String ?? "?")
          ok(bridge.seconds >= 1, "Furusato for two kotos: the second koto also comes from the app (\(bridge.seconds))")
          pump.stop(); print(failed == 0 ? "all checks passed" : "\(failed) FAILED"); exit(failed == 0 ? 0 : 1)
        }
      }
    }
  }
}
DispatchQueue.main.asyncAfter(deadline: .now() + 60) { print("FAIL timeout"); exit(1) }
app.run()
