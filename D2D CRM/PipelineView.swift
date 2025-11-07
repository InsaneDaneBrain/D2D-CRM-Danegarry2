//
//  PipelineView.swift
//  D2D CRM
//
//  Functional placeholder pipeline that lists in-memory leads with toolbar actions.
//

import SwiftUI
#if canImport(UIKit)
import UIKit
#endif

struct PipelineView: View {
    @EnvironmentObject private var store: LeadRepositoryStore
    @State private var selectedTab: LeadStatus = .qualified

    private var pipelineStatuses: [LeadStatus] { [.qualified, .contacted, .won] }

    private func leads(for status: LeadStatus) -> [Lead] {
        store.leads.filter { $0.status == status }
    }

    var body: some View {
        VStack(spacing: 0) {
            Picker("Stage", selection: $selectedTab) {
                ForEach(pipelineStatuses, id: \.self) { status in
                    Text("\(status.title) (\(leads(for: status).count))").tag(status)
                }
            }
            .pickerStyle(.segmented)
            .padding()

            List {
                let items = leads(for: selectedTab)
                if items.isEmpty {
                    ContentUnavailableView("No Leads in \(selectedTab.title)", systemImage: "tray")
                } else {
                    ForEach(items) { lead in
                        Button(action: { /* open lead sheet */ }) {
                            HStack(spacing: 12) {
                                Circle().fill(PipelineView.pinColor(for: lead.status)).frame(width: 10, height: 10)
                                VStack(alignment: .leading) {
                                    Text(lead.name.isEmpty ? lead.address : lead.name).font(.headline)
                                    Text(lead.address).font(.subheadline).foregroundStyle(.secondary)
                                }
                                Spacer()
                                StatusChip(lead.status)
                            }
                        }
                        .swipeActions(edge: .leading) {
                            Button("Advance") { advance(lead) }.tint(.blue)
                        }
                        .swipeActions(edge: .trailing) {
                            Button("Follow-Up") { setStatus(.contacted, for: lead) }.tint(.yellow)
                            Button("Lost") { setStatus(.lost, for: lead) }.tint(.red)
                        }
                    }
                }
            }
        }
        .navigationTitle("Pipeline")
        .toolbar {
            #if os(macOS)
            ToolbarItemGroup(placement: .automatic) {
                Button(action: addDemoLead) {
                    Label("Add Lead", systemImage: "plus")
                }
            }
            #else
            ToolbarItemGroup(placement: .topBarTrailing) {
                Button(action: addDemoLead) {
                    Label("Add Lead", systemImage: "plus")
                }
            }
            #endif
        }
    }

    private func addDemoLead() {
        let sample = Lead(
            id: UUID(),
            address: "200 Placeholder Ave",
            lat: 40.7128,
            lng: -74.0060,
            status: selectedTab,
            name: "Pipeline Demo",
            phone: "555-0505",
            email: "pipeline@sample.com",
            notes: "Added from Pipeline toolbar",
            createdAt: Date()
        )
        Task { await store.add(sample) }
    }

    private func advance(_ lead: Lead) {
        var updated = lead
        switch lead.status {
        case .qualified: updated.status = .contacted
        case .contacted: updated.status = .won
        default: break
        }
        Task { await store.update(updated); Haptics.change() }
    }

    private func setStatus(_ status: LeadStatus, for lead: Lead) {
        var updated = lead
        updated.status = status
        Task { await store.update(updated); Haptics.change() }
    }

    private static func pinColor(for status: LeadStatus) -> Color {
        switch status {
        case .lost: return .red
        case .qualified: return .blue
        case .contacted: return .green
        case .won: return .purple
        case .new: return .gray
        }
    }

    private struct StatusChip: View {
        let status: LeadStatus
        init(_ status: LeadStatus) { self.status = status }
        var body: some View {
            Text(status.title)
                .font(.caption.weight(.semibold))
                .padding(.horizontal, 8)
                .padding(.vertical, 4)
                .background(Capsule().fill(PipelineView.pinColor(for: status).opacity(0.15)))
                .foregroundStyle(PipelineView.pinColor(for: status))
        }
    }
}

#Preview {
    let store = LeadRepositoryStore(backend: InMemoryLeadRepository())
    return NavigationStack { PipelineView() }
        .environmentObject(store)
}
