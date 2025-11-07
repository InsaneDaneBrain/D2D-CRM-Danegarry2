import Foundation
#if canImport(UIKit)
import UIKit
#endif

enum Haptics {
    static func change() {
        #if canImport(UIKit)
        UIImpactFeedbackGenerator(style: .medium).impactOccurred()
        #endif
    }
}
