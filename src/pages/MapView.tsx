import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { useLeads } from '../context/LeadContext';
import type { Lead } from '../types/lead';
import 'leaflet/dist/leaflet.css';
import { Icon } from 'leaflet';

const defaultIcon = new Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const getStatusColor = (status: Lead['status']) => {
  const colors = {
    'new': 'bg-gray-100 text-gray-800',
    'contacted': 'bg-blue-100 text-blue-800',
    'interested': 'bg-purple-100 text-purple-800',
    'proposal': 'bg-yellow-100 text-yellow-800',
    'negotiation': 'bg-orange-100 text-orange-800',
    'closed-won': 'bg-green-100 text-green-800',
    'closed-lost': 'bg-red-100 text-red-800',
  };
  return colors[status] || colors.new;
};

export default function MapView() {
  const { leads, loading } = useLeads();

  const defaultCenter: [number, number] = [40.7128, -74.0060];
  const center: [number, number] = leads.length > 0
    ? [leads[0].location.latitude, leads[0].location.longitude]
    : defaultCenter;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-gray-600">Loading map...</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-4 border-b">
        <h2 className="text-lg font-semibold text-gray-800">Lead Locations</h2>
        <p className="text-sm text-gray-600">{leads.length} leads on map</p>
      </div>
      <div className="h-[calc(100vh-16rem)]">
        <MapContainer
          center={center}
          zoom={13}
          style={{ height: '100%', width: '100%' }}
          className="z-0"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {leads.map((lead) => (
            <Marker
              key={lead.id}
              position={[lead.location.latitude, lead.location.longitude]}
              icon={defaultIcon}
            >
              <Popup>
                <div className="p-2 min-w-[200px]">
                  <h3 className="font-semibold text-gray-900 mb-1">{lead.name}</h3>
                  <div className="space-y-1 text-sm">
                    <p className="text-gray-700">{lead.email || 'No email'}</p>
                    <p className="text-gray-700">{lead.phone || 'No phone'}</p>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(lead.status)}`}>
                      {lead.status}
                    </span>
                    {lead.notes && (
                      <p className="text-gray-600 mt-2 italic">{lead.notes}</p>
                    )}
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
