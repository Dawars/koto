// The koto game as an iPhone app: the website's own pages (a copy of docs/, inside the app) on the whole screen, and the koto's sound
// from engine/koto.c on the phone's real-time audio thread (host.c) with a 5 ms buffer, instead of the browser's audio thread.
import SwiftUI
import AVFoundation
import WebKit

@main
struct KotoApp: App {
  var body: some Scene {
    WindowGroup { GameScreen().ignoresSafeArea().statusBarHidden(true).persistentSystemOverlays(.hidden) }
  }
}

struct GameScreen: UIViewControllerRepresentable {
  func makeUIViewController(context: Context) -> GameController { GameController() }
  func updateUIViewController(_ c: GameController, context: Context) {}
}

final class GameController: UIViewController {
  private let files = Bundle.main.resourceURL!.appendingPathComponent("docs")
  private lazy var bridge = KotoBridge(files: files)
  private var web: WKWebView!

  override func loadView() {
    let s = AVAudioSession.sharedInstance()
    bridge.sampleRate = { s.sampleRate }
    bridge.latency = { s.outputLatency + s.ioBufferDuration }
    bridge.startAudio = { [weak self] fs in self?.claimAudio(); if host_audio_start(fs) == 0 { print("Koto: the sound output did not start (\(fs) Hz)") } }
    bridge.stopAudio = { host_audio_stop() }
    claimAudio()
    web = gameView(files: files, bridge: bridge)
    web.scrollView.contentInsetAdjustmentBehavior = .never
    web.isOpaque = false; web.backgroundColor = UIColor(red: 0.965, green: 0.804, blue: 0.824, alpha: 1)
    view = web
    let n = NotificationCenter.default
    n.addObserver(forName: AVAudioSession.interruptionNotification, object: s, queue: .main) { [weak self] note in      // a call or an alarm took the sound: take it back afterwards
      guard let raw = note.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt, AVAudioSession.InterruptionType(rawValue: raw) == .ended else { return }
      self?.restart()
    }
    n.addObserver(forName: AVAudioSession.mediaServicesWereResetNotification, object: s, queue: .main) { [weak self] _ in self?.restart() }
    n.addObserver(forName: UIApplication.didBecomeActiveNotification, object: nil, queue: .main) { [weak self] _ in self?.restart() }
    // The sound output can stop without an end being told (an interruption that never ends, a route that changed): then it starts again
    watch = Timer.scheduledTimer(withTimeInterval: 1, repeats: true) { [weak self] _ in
      guard let self, UIApplication.shared.applicationState == .active else { return }
      let n = host_audio_calls(); if n == self.calls { print("Koto: the sound output stood still, starting it again"); self.restart() }; self.calls = host_audio_calls()
    }
  }
  private var watch: Timer?, calls: UInt32 = .max
  override func viewDidLoad() { super.viewDidLoad(); web.load(URLRequest(url: URL(string: "koto://app/play.html")!)) }
  override var prefersHomeIndicatorAutoHidden: Bool { true }
  override var prefersStatusBarHidden: Bool { true }

  // Plays even with the silent switch on, as the website asks with navigator.audioSession; a small buffer: the sooner a tap is heard.
  // Mixes with others: WebKit plays the page's own sounds in a session of its own, which would otherwise interrupt this one and silence the koto.
  private func claimAudio() {
    let s = AVAudioSession.sharedInstance()
    do { try s.setCategory(.playback, mode: .default, options: [.mixWithOthers]) } catch { print("Koto: audio category: \(error)") }
    try? s.setPreferredSampleRate(48000)
    try? s.setPreferredIOBufferDuration(0.005)
    do { try s.setActive(true) } catch { print("Koto: audio session: \(error)") }
  }
  private func restart() { claimAudio(); bridge.restart() }
}
