//
//  ServicesStubsWhenFirebasePresent.swift
//  D2D CRM / HailyCRM
//
//  Temporary stubs compiled when FirebaseCore is available but real service implementations
//  are not yet present in this target. Remove this file once you add concrete implementations
//  for these services.
//

import Foundation
import SwiftUI

#if canImport(FirebaseCore)

@MainActor
final class FirestoreService: ObservableObject {
    /// Mirror the API used in AppDelegate. Replace with real implementation.
    static func configureEmulatorIfNeeded() { /* no-op for now */ }
    
    init() {}
}

@MainActor
final class AnalyticsService: ObservableObject {
    init() {}
}

#endif

