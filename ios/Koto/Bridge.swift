// Between the page and the app's sound thread (host.c): the messages of native-koto.js become HostMsg, and the sound thread's answers go
// back to the page. Runs on the main thread. Also used by test/app-test.swift on a Mac, so nothing here is only for iOS.
import Foundation
import WebKit

final class KotoBridge {
  weak var web: WKWebView?
  var sampleRate: () -> Double = { 48000 }
  var latency: () -> Double = { 0 }                 // how long the app's sound takes to be heard
  var startAudio: (Double) -> Void = { _ in }
  var stopAudio: () -> Void = {}
  private let mesh: UnsafeMutableRawPointer, order: UnsafeMutablePointer<Int32>, orderCount: Int32
  private var places: [UnsafeMutableRawPointer] = []     // every place the koto stood on: the sound thread may still read them
  private(set) var seconds = 0                      // how many second kotos the page has asked for (duets)
  private var params = [KotoParams(), KotoParams()], twoOpened: [String: Any]?, seen: [(at: Double, off: Double)] = [], pageLatency = 0.0, timer: Timer?, opened: (d: [String: Any], fs: Double)?

  init(files: URL) {
    let m = (try? Data(contentsOf: files.appendingPathComponent("body-mesh.bin"))) ?? Data()
    mesh = .allocate(byteCount: max(m.count, 1), alignment: 16); m.copyBytes(to: mesh.assumingMemoryBound(to: UInt8.self), count: m.count)
    let o = ((try? JSONSerialization.jsonObject(with: Data(contentsOf: files.appendingPathComponent("order.json")))) as? [NSNumber] ?? []).map { $0.int32Value }
    order = .allocate(capacity: max(o.count, 1)); order.initialize(from: o, count: o.count); orderCount = Int32(o.count)
    koto_defaults(&params[0]); params[1] = params[0]
    timer = Timer.scheduledTimer(withTimeInterval: 1 / 60, repeats: true) { [weak self] _ in self?.answer() }
  }

  // ---- the page's clock: where it stands each time a message comes, and how long its sound takes ----
  private func see(_ clock: [Double]) {
    let now = host_now(); seen.append((now, now - clock[0])); seen.removeAll { now - $0.at > 5 }; pageLatency = clock[1]
  }
  private func onAppClock(_ t: Double) -> Double {      // a time of the page's clock on the app's, so that what was planned is heard when it would have been
    (seen.map(\.off).min() ?? 0) + t + pageLatency - latency()
  }

  func receive(_ d: [String: Any]) {
    guard let type = d["type"] as? String else { return }
    if let c = d["clock"] as? [Double], c.count == 2 { see(c) }
    switch type {
    case "open": open(d)
    case "song", "add": notes(d, add: type == "add")
    case "second": second(d)
    default: if var m = message(type, d) { _ = host_post(&m) }
    }
  }
  private func open(_ d: [String: Any]) {
    let lengths = (d["lengths"] as? [Double]) ?? []; guard lengths.count == Int(KOTO_NS) else { return }
    stopAudio(); seen = []; koto_defaults(&params[0]); params[1] = params[0]; twoOpened = nil; let fs = sampleRate(); opened = (d, fs)
    let kind = (d["body"] as? String) == "mesh" ? Int32(KOTO_MESH) : Int32(KOTO_SKETCH)
    _ = lengths.withUnsafeBufferPointer { host_open(fs, mesh, orderCount > 0 ? UnsafePointer(order) : nil, orderCount, $0.baseAddress, kind, 0) }      // 0: all resonances
    startAudio(fs)
  }
  // After a call, or when the output changed: the same koto again. A new sample rate needs a new koto, with the settings it had.
  func restart() {
    stopAudio(); guard let (d, fs) = opened else { startAudio(sampleRate()); return }
    if fs == sampleRate() { startAudio(fs); return }
    let kept = params, two = twoOpened; open(d); params = kept; var m = HostMsg(); m.type = Int32(HM_SET); m.p = kept[0]; _ = host_post(&m)
    if let two { second(two); params[1] = kept[1]; m.who = 1; m.p = kept[1]; _ = host_post(&m) }
  }
  // The second koto of a duet (second-koto.js): with lengths it comes, without it goes. Fewer resonances than the player's, which keeps all.
  private func second(_ d: [String: Any]) {
    var m = HostMsg(); m.type = Int32(HM_SECOND); m.who = 1; koto_defaults(&params[1]); twoOpened = nil
    if let lengths = d["lengths"] as? [Double], lengths.count == Int(KOTO_NS) {
      let kind = (d["body"] as? String) == "mesh" ? Int32(KOTO_MESH) : Int32(KOTO_SKETCH)
      guard let p = lengths.withUnsafeBufferPointer({ host_second_new($0.baseAddress, kind, 289) }) else { return }
      m.ptr = UnsafeRawPointer(p); twoOpened = d; seconds += 1
    }
    _ = host_post(&m)
  }
  private func notes(_ d: [String: Any], add: Bool) {
    let who = Int32(or(d["who"], 0)), now = host_now(), at0 = num(d["at0"]), list = ((d["notes"] as? [[String: Any]]) ?? []).sorted { num($0["t"]) < num($1["t"]) }
    let t0 = add ? max(now, at0.isNaN ? now : onAppClock(at0)) : at0.isNaN ? now + 0.1 : onAppClock(at0)
    if !add { var stop = HostMsg(); stop.type = Int32(HM_STOP); stop.who = who; _ = host_post(&stop) }
    for n in list { guard let type = n["type"] as? String, var m = message(type, n) else { continue }; m.who = who; m.queued = 1; m.at = t0 + (num(n["t"]).isNaN ? 0 : num(n["t"])); _ = host_post(&m) }
  }

  private func num(_ v: Any?) -> Double { (v as? NSNumber)?.doubleValue ?? .nan }
  private func or(_ v: Any?, _ x: Double) -> Double { let n = num(v); return n.isNaN ? x : n }
  private func floats(_ v: Any?) -> [Float] {
    guard let s = v as? String, let data = Data(base64Encoded: s) else { return [] }
    return data.withUnsafeBytes { Array($0.bindMemory(to: Float.self)) }
  }
  private static let paramKeys: [String: WritableKeyPath<KotoParams, Double>] = [
    "tanDelta": \.tanDelta, "stringLoss": \.stringLoss, "airLoss": \.airLoss, "pluckPos": \.pluckPos, "pluckAngle": \.pluckAngle, "pluckForce": \.pluckForce,
    "release": \.release, "mobility": \.mobility, "bodyQ": \.bodyQ, "jointLoss": \.jointLoss, "scrape": \.scrape, "rubForce": \.rubForce, "rubRidge": \.rubRidge,
    "rubUneven": \.rubUneven, "rubEdge": \.rubEdge, "rubLow": \.rubLow, "rubHiss": \.rubHiss, "rubRise": \.rubRise, "rubTug": \.rubTug, "rubHold": \.rubHold,
    "hiss": \.hiss, "footStiff": \.footStiff, "bridgeQ": \.bridgeQ]
  private static let pluckKeys: [(String, WritableKeyPath<KotoPluck, Double>, WritableKeyPath<KotoPluck, Double>)] = [
    ("pluckForce", \.pluckForce, \.tForce), ("pluckAngle", \.pluckAngle, \.tAngle), ("pluckPos", \.pluckPos, \.tPos), ("release", \.release, \.tRelease),
    ("scrape", \.scrape, \.tScrape), ("touch", \.touch, \.tTouch), ("touchTime", \.touchTime, \.tTouchTime), ("contact", \.contact, \.tContact),
    ("grip", \.grip, \.tGrip), ("rattle", \.rattle, \.tRattle)]

  // One message of koto-processor.js as the sound thread's HostMsg. Missing numbers are NaN, the engine's "as usual", as in koto-wasm-engine.js.
  private func message(_ type: String, _ d: [String: Any]) -> HostMsg? {
    var m = HostMsg(); m.who = Int32(or(d["who"], 0)) == 1 ? 1 : 0; m.s = Int32(or(d["s"], 0)); m.a = .nan; m.b = .nan; m.c = .nan; m.d = .nan; m.e = .nan
    let opt = d["opt"] as? [String: Any] ?? [:]
    switch type {
    case "pluck":
      m.type = Int32(HM_PLUCK); m.a = or(d["vel"], 1)
      if d["opt"] is [String: Any] {
        m.hasOpt = 1; koto_pluck_clear(&m.pk); let times = opt["times"] as? [String: Any] ?? [:]
        for (k, own, factor) in Self.pluckKeys { m.pk[keyPath: own] = num(opt[k]); m.pk[keyPath: factor] = or(times[k], 1) }
      }
    case "rub": m.type = Int32(HM_RUB); m.a = or(d["vel"], 1); m.b = num(opt["time"]); m.c = num(opt["from"]); m.d = num(opt["to"]); m.e = num(opt["speed"])
    case "press": m.type = Int32(HM_PRESS); m.a = or(d["semis"], 0); m.b = or(d["time"], 0.025)
    case "still": m.type = Int32(HM_STILL)
    case "land": m.type = Int32(HM_LAND); m.a = num(d["speed"]); m.b = num(opt["at"]); m.c = num(opt["time"]); m.d = num(opt["hard"]); m.e = num(opt["drag"]); m.hasOpt = (opt["mute"] as? Bool) == true ? 1 : 0
    case "lift": m.type = Int32(HM_LIFT)
    case "move": m.type = Int32(HM_MOVE); m.a = num(d["L"]); if m.a.isNaN { return nil }
    case "fall": m.type = Int32(HM_FALL); m.a = num(d["vel"])
    case "stand": m.type = Int32(HM_STAND); m.a = num(d["L"])
    case "hit": m.type = Int32(HM_HIT); m.a = num(d["speed"]); m.b = num(opt["at"])
    case "set":
      let p = d["params"] as? [String: Any] ?? [:]
      let w = Int(m.who)
      for (k, v) in p { if let path = Self.paramKeys[k], let x = v as? NSNumber { params[w][keyPath: path] = x.doubleValue } }
      if let ji = p["ji"] as? String { params[w].ji = ji == "ivory" ? Int32(KOTO_JI_IVORY) : Int32(KOTO_JI_PLASTIC) }
      if let path = p["path"] as? String { params[w].path = path == "string" ? Int32(KOTO_PATH_STRING) : path == "one" ? Int32(KOTO_PATH_ONE) : Int32(KOTO_PATH_TWO) }
      m.type = Int32(HM_SET); m.p = params[w]
    case "body": m.type = Int32(HM_BODY); m.s = (d["body"] as? String) == "mesh" ? Int32(KOTO_MESH) : Int32(KOTO_SKETCH)
    case "place":
      m.type = Int32(HM_PLACE)
      if let s = d["data"] as? String, let data = Data(base64Encoded: s) { let p = UnsafeMutableRawPointer.allocate(byteCount: data.count, alignment: 16); data.copyBytes(to: p.assumingMemoryBound(to: UInt8.self), count: data.count); places.append(p); m.ptr = UnsafeRawPointer(p) }
    case "volume": m.type = Int32(HM_VOLUME); m.a = or(d["value"], 1)
    case "pan": m.type = Int32(HM_PAN); m.a = or(d["value"], 0)
    case "few": m.type = Int32(HM_FEW); m.s = Int32(or(d["n"], 0))
    case "silence": m.type = Int32(HM_SILENCE)
    case "stop": m.type = Int32(HM_STOP)
    case "report": m.type = Int32(HM_REPORT); m.s = (d["on"] as? Bool) == true ? 1 : 0
    case "room":
      let l = floats(d["l"]), r = floats(d["r"]); guard !l.isEmpty, l.count == r.count else { return nil }
      m.type = Int32(HM_ROOM); m.ptr = UnsafeRawPointer(host_conv_new(l, r, Int32(l.count)))
    case "tone":
      m.type = Int32(HM_TONE); let ir = floats(d["ir"]); if !ir.isEmpty { m.ptr = UnsafeRawPointer(host_conv_new(ir, ir, Int32(ir.count))) }
    case "wet": m.type = Int32(HM_WET); m.a = or(d["value"], 0.55)
    case "trim": m.type = Int32(HM_TRIM); m.a = or(d["value"], 1)
    default: return nil
    }
    return m
  }

  // ---- the sound thread's answers, sixty times a second ----
  private func answer() {
    var o = HostOut(), list: [[String: Any]] = []
    while host_poll(&o) != 0 {
      switch Int(o.type) {
      case Int(HO_PLAYED): list.append(["played": o.s, "left": o.left])
      case Int(HO_LEVEL): list.append(["level": withUnsafeBytes(of: o.level) { Array($0.bindMemory(to: Float.self)) }, "bend": withUnsafeBytes(of: o.bend) { Array($0.bindMemory(to: Float.self)) }])
      case Int(HO_WORK): list.append(["work": o.work, "K": o.K])
      case Int(HO_FREE): host_conv_free(OpaquePointer(o.ptr))
      case Int(HO_DROP): host_player_free(OpaquePointer(o.ptr))
      default: break
      }
    }
    guard !list.isEmpty, let web, let json = try? JSONSerialization.data(withJSONObject: list), let text = String(data: json, encoding: .utf8) else { return }
    web.evaluateJavaScript("globalThis.__koto?.(\(text))", completionHandler: nil)
  }
}

// The game's files, from the app's own copy of docs/, at koto://app/...: a secure page like the website, with its own storage.
final class GameFiles: NSObject, WKURLSchemeHandler {
  let root: URL
  init(root: URL) { self.root = root.standardizedFileURL }
  private static let types = ["html": "text/html", "js": "text/javascript", "mjs": "text/javascript", "css": "text/css", "json": "application/json", "webmanifest": "application/manifest+json",
    "png": "image/png", "jpg": "image/jpeg", "jpeg": "image/jpeg", "webp": "image/webp", "svg": "image/svg+xml", "mp3": "audio/mpeg", "wasm": "application/wasm", "txt": "text/plain", "woff2": "font/woff2"]
  func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
    guard let url = task.request.url else { return }
    let path = url.path.isEmpty || url.path == "/" ? "play.html" : String(url.path.dropFirst()), file = root.appendingPathComponent(path).standardizedFileURL
    guard file.path.hasPrefix(root.path + "/"), let data = try? Data(contentsOf: file) else {
      task.didReceive(HTTPURLResponse(url: url, statusCode: 404, httpVersion: "HTTP/1.1", headerFields: ["Content-Type": "text/plain"])!); task.didReceive(Data()); task.didFinish(); return
    }
    let type = Self.types[file.pathExtension.lowercased()] ?? "application/octet-stream"
    task.didReceive(HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: ["Content-Type": type, "Content-Length": String(data.count), "Cache-Control": "no-cache"])!)
    task.didReceive(data); task.didFinish()
  }
  func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}
}

// WebKit keeps its message handlers: this one does not keep the page's owner alive.
final class WeakHandler: NSObject, WKScriptMessageHandler {
  weak var bridge: KotoBridge?
  init(_ bridge: KotoBridge) { self.bridge = bridge }
  func userContentController(_ c: WKUserContentController, didReceive message: WKScriptMessage) { if let d = message.body as? [String: Any] { bridge?.receive(d) } }
}

// The web view of the game, the same on the iPhone and in the Mac test.
func gameView(files: URL, bridge: KotoBridge) -> WKWebView {
  let c = WKWebViewConfiguration()
  c.setURLSchemeHandler(GameFiles(root: files), forURLScheme: "koto")
  c.mediaTypesRequiringUserActionForPlayback = []
  c.userContentController.addUserScript(WKUserScript(source: "globalThis.KOTO_APP = true;", injectionTime: .atDocumentStart, forMainFrameOnly: true))
  c.userContentController.add(WeakHandler(bridge), name: "koto")
  let web = WKWebView(frame: .zero, configuration: c)
  web.isInspectable = true      // Safari's Develop menu can look inside, as on the website
  bridge.web = web
  return web
}
