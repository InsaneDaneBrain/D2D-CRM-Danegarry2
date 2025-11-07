import SwiftUI
import MapKit

struct PickLocationView: View {
    var initialCoordinate: CLLocationCoordinate2D
    var onPick: (CLLocationCoordinate2D) -> Void
    @Environment(\.dismiss) private var dismiss

    @State private var mapPosition: MapCameraPosition
    @State private var selectedCoordinate: CLLocationCoordinate2D

    init(initialCoordinate: CLLocationCoordinate2D, onPick: @escaping (CLLocationCoordinate2D) -> Void) {
        self.initialCoordinate = initialCoordinate
        self.onPick = onPick
        _mapPosition = State(initialValue: .region(MKCoordinateRegion(center: initialCoordinate, span: MKCoordinateSpan(latitudeDelta: 0.01, longitudeDelta: 0.01))))
        _selectedCoordinate = State(initialValue: initialCoordinate)
    }

    var body: some View {
        NavigationStack {
            ZStack {
                Map(position: $mapPosition) {
                    UserAnnotation()
                }
                .onMapCameraChange(frequency: .continuous) { context in
                    selectedCoordinate = context.region.center
                }
                .ignoresSafeArea()

                // Crosshair overlay
                Image(systemName: "plus")
                    .font(.system(size: 24, weight: .bold))
                    .foregroundStyle(.blue)
                    .padding(8)
                    .background(Circle().fill(.thinMaterial))
                    .accessibilityHidden(true)
            }
            .navigationTitle("Pick Location")
            #if os(iOS)
            .navigationBarTitleDisplayMode(.inline)
            #endif
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Cancel") { dismiss() }
                }
                ToolbarItem(placement: .confirmationAction) {
                    Button("Use") {
                        onPick(selectedCoordinate)
                        dismiss()
                    }
                }
            }
        }
    }
}

#Preview {
    PickLocationView(initialCoordinate: CLLocationCoordinate2D(latitude: 37.3349, longitude: -122.0090)) { _ in }
}
