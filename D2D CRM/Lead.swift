import Foundation

enum LeadStatus: String, CaseIterable, Codable {
    case new
    case contacted
    case qualified
    case lost
    case won
    
    var title: String {
        switch self {
        case .new:
            return "New"
        case .contacted:
            return "Contacted"
        case .qualified:
            return "Qualified"
        case .lost:
            return "Lost"
        case .won:
            return "Won"
        }
    }
}

struct Lead: Identifiable, Codable {
    let id: UUID
    var address: String
    var lat: Double
    var lng: Double
    var status: LeadStatus
    var name: String
    var phone: String
    var email: String
    var notes: String
    var createdAt: Date
}
