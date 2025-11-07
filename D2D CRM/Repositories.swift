import Foundation
import SwiftUI
import Combine

// MARK: - Abstractions

protocol LeadRepositoryBackend {
    func load() async throws -> [Lead]
    func add(_ lead: Lead) async throws -> [Lead]
    func update(_ lead: Lead) async throws -> [Lead]
}

@MainActor
final class LeadRepositoryStore: ObservableObject {
    @Published private(set) var leads: [Lead] = []
    private let backend: LeadRepositoryBackend

    init(backend: LeadRepositoryBackend) {
        self.backend = backend
        Task { await refresh() }
    }

    func refresh() async {
        do {
            let items = try await backend.load()
            self.leads = items
        } catch {
            // In early scaffolding, ignore errors and keep current leads.
        }
    }

    func add(_ lead: Lead) async {
        do {
            let items = try await backend.add(lead)
            self.leads = items
        } catch {
            // No-op for scaffold
        }
    }

    func update(_ lead: Lead) async {
        do {
            let items = try await backend.update(lead)
            self.leads = items
        } catch {
            // No-op for scaffold
        }
    }
}

// MARK: - In-Memory Backend

actor InMemoryLeadRepository: LeadRepositoryBackend {
    private var storage: [Lead] = []

    func load() async throws -> [Lead] {
        storage
    }

    func add(_ lead: Lead) async throws -> [Lead] {
        storage.append(lead)
        return storage
    }

    func update(_ lead: Lead) async throws -> [Lead] {
        if let idx = storage.firstIndex(where: { $0.id == lead.id }) {
            storage[idx] = lead
        } else {
            storage.append(lead)
        }
        return storage
    }
}

// MARK: - Firestore Backend (stubbed)

#if canImport(FirebaseCore)
final class FirestoreLeadRepository: LeadRepositoryBackend {
    private let fallback = InMemoryLeadRepository()

    func load() async throws -> [Lead] { try await fallback.load() }
    func add(_ lead: Lead) async throws -> [Lead] { try await fallback.add(lead) }
    func update(_ lead: Lead) async throws -> [Lead] { try await fallback.update(lead) }
}
#endif

// MARK: - CloudKit Backend (stubbed)

#if canImport(CloudKit)
final class CloudKitLeadRepository: LeadRepositoryBackend {
    private let fallback = InMemoryLeadRepository()

    func load() async throws -> [Lead] { try await fallback.load() }
    func add(_ lead: Lead) async throws -> [Lead] { try await fallback.add(lead) }
    func update(_ lead: Lead) async throws -> [Lead] { try await fallback.update(lead) }
}
#endif

