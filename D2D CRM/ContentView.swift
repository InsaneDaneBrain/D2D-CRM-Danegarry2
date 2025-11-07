//
//  ContentView.swift
//  HailyCRM / D2D CRM
//
//  RootView: Always load the main app UI regardless of Firebase availability.
//

import SwiftUI

struct RootView: View {
    var body: some View {
        #if os(macOS)
        // macOS: Use NavigationSplitView with sidebar and dashboard content
        NavigationSplitView {
            PipelineView()
                .frame(minWidth: 200)
        } detail: {
            DashboardView()
        }
        .toolbar {
            // Toolbar button to toggle sidebar visibility
            ToolbarItem(placement: .navigation) {
                Button(action: {
                    NSApp.keyWindow?.firstResponder?.tryToPerform(#selector(NSSplitViewController.toggleSidebar(_:)), with: nil)
                }) {
                    Image(systemName: "sidebar.leading")
                }
                .help("Toggle Sidebar")
            }
        }
        #else
        // Other platforms: show standard tab view
        MainTabView()
        #endif
    }
}

struct MainTabView: View {
    var body: some View {
        TabView {
            MapView()
                .tabItem {
                    Label("Map", systemImage: "map")
                }
            PipelineView()
                .tabItem {
                    Label("Pipeline", systemImage: "chart.bar")
                }
        }
    }
}

/// DashboardView for macOS showing a summary list of leads and a Map section below
struct DashboardView: View {
    var body: some View {
        VStack(alignment: .leading) {
            Text("Leads Summary")
                .font(.title)
                .padding(.bottom, 4)
            // Example summary list - replace with actual data as needed
            List {
                Text("Lead 1: Contacted")
                Text("Lead 2: Interested")
                Text("Lead 3: Proposal Sent")
                Text("Lead 4: Negotiation")
            }
            .frame(minHeight: 200)

            Divider()
                .padding(.vertical)

            Text("Map Overview")
                .font(.title2)
                .padding(.bottom, 4)

            MapView()
                .frame(minHeight: 300)
        }
        .padding()
    }
}

#Preview {
    MainTabView()
}
