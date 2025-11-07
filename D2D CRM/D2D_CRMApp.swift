//
//  D2D_CRMApp.swift
//  D2D CRM
//
//  Updated to use Firebase-optional architecture and inject services.
//

import SwiftUI
#if canImport(UIKit)
import UIKit
#endif
#if canImport(FirebaseCore)
import FirebaseCore
#endif

@main
@MainActor
struct D2DCRMApp: App {
    #if canImport(UIKit)
    @UIApplicationDelegateAdaptor(AppDelegate.self) var appDelegate
    #endif

    // Service singletons injected into the environment.
    private let firestoreService = FirestoreService()

    #if canImport(FirebaseCore)
    private let leadRepositoryStore = LeadRepositoryStore(backend: FirestoreLeadRepository())
    #elseif canImport(CloudKit)
    private let leadRepositoryStore = LeadRepositoryStore(backend: CloudKitLeadRepository())
    #else
    private let leadRepositoryStore = LeadRepositoryStore(backend: InMemoryLeadRepository())
    #endif

    private let analytics = AnalyticsService()

    var body: some Scene {
        WindowGroup {
            RootView()
                .environmentObject(firestoreService)
                .environmentObject(leadRepositoryStore)
                .environmentObject(analytics)
        }
    }
}
