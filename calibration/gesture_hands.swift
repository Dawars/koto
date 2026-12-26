// Local hand landmark measurements, one JPEG in base64 per line.
// swiftc -O calibration/gesture_hands.swift -o /tmp/gesture-hands
import Foundation
import Vision
let request = VNDetectHumanHandPoseRequest()
request.maximumHandCount = 4
request.usesCPUOnly = true
let joints: [VNHumanHandPoseObservation.JointName] = [.wrist, .thumbTip, .indexTip, .middleTip, .ringTip, .littleTip, .indexMCP, .middleMCP, .littleMCP]
while let line = readLine() {
    autoreleasepool {
        do {
            guard let data = Data(base64Encoded: line) else { print("null"); return }
            try VNImageRequestHandler(data: data).perform([request])
            let hands = try (request.results ?? []).map { hand in
                try joints.map { joint -> [Int] in
                    let p = try hand.recognizedPoint(joint)
                    return [Int(p.location.x*1000), Int((1-p.location.y)*1000), Int(p.confidence*100)]
                }
            }
            print(hands)
        } catch { print("null"); fputs("\(error)\n", stderr) }
    }
    fflush(stdout)
}
