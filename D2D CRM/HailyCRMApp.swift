//
//  HailyCRMApp.swift
//  HailyCRM
//
//  Created by Scaffold on 9/11/25.
//


import SwiftUI
import Combine
#if canImport(FirebaseCore)
import FirebaseCore
#endif
#if canImport(UIKit)
import UIKit
#endif

@MainActor struct HailyCRMApp: App {
#if canImport(UIKit)
    @UIApplicationDelegateAdaptor(AppDelegate.self) var appDelegate
#endif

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

#if canImport(UIKit)
final class AppDelegate: NSObject, UIApplicationDelegate {
    func application(_ application: UIApplication,
                    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey : Any]? = nil) -> Bool {
        #if canImport(FirebaseCore)
        if FirebaseApp.app() == nil {
            FirebaseApp.configure()
        }
        // Keep Firestore emulator configuration under the same availability check if it uses Firebase.
        FirestoreService.configureEmulatorIfNeeded()
        #endif
        return true
    }
}
#endif
