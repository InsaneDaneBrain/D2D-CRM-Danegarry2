//
//  ServicesPlaceholders.swift
//  D2D CRM
//
//  Firebase-optional placeholder services and in-memory data so the app runs without Firebase.
//

import Foundation
import Combine
import SwiftUI

#if !canImport(FirebaseCore)

@MainActor
final class FirestoreService: ObservableObject {
    static func configureEmulatorIfNeeded() { /* no-op */ }
}

@MainActor
final class AnalyticsService: ObservableObject {
    func log(_ event: String, params: [String: Any] = [:]) { /* no-op */ }
}

#endif

