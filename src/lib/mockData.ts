import type { Lead, NewLead } from '../types/lead';

let mockLeadsData: Lead[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.j@example.com',
    phone: '(555) 123-4567',
    status: 'new',
    location: { latitude: 40.7589, longitude: -73.9851 },
    notes: 'Interested in solar panels',
    createdAt: new Date('2025-11-09T10:00:00'),
    updatedAt: new Date('2025-11-09T10:00:00'),
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'mchen@example.com',
    phone: '(555) 234-5678',
    status: 'contacted',
    location: { latitude: 40.7489, longitude: -73.9680 },
    notes: 'Called, scheduled follow-up for next week',
    createdAt: new Date('2025-11-08T14:30:00'),
    updatedAt: new Date('2025-11-09T09:15:00'),
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily.r@example.com',
    status: 'interested',
    location: { latitude: 40.7614, longitude: -73.9776 },
    notes: 'Wants quote for home security system',
    createdAt: new Date('2025-11-07T16:45:00'),
    updatedAt: new Date('2025-11-08T11:20:00'),
  },
  {
    id: '4',
    name: 'David Park',
    phone: '(555) 456-7890',
    status: 'proposal',
    location: { latitude: 40.7549, longitude: -73.9840 },
    notes: 'Sent proposal for roofing services',
    createdAt: new Date('2025-11-06T09:00:00'),
    updatedAt: new Date('2025-11-07T15:30:00'),
  },
  {
    id: '5',
    name: 'Lisa Thompson',
    email: 'lisa.t@example.com',
    phone: '(555) 567-8901',
    status: 'negotiation',
    location: { latitude: 40.7689, longitude: -73.9595 },
    notes: 'Negotiating price for lawn care service',
    createdAt: new Date('2025-11-05T13:20:00'),
    updatedAt: new Date('2025-11-09T08:45:00'),
  },
  {
    id: '6',
    name: 'James Wilson',
    email: 'jwilson@example.com',
    status: 'closed-won',
    location: { latitude: 40.7514, longitude: -73.9754 },
    notes: 'Signed contract for window installation! 🎉',
    createdAt: new Date('2025-11-04T10:15:00'),
    updatedAt: new Date('2025-11-08T16:00:00'),
  },
];

export const useMockData = () => {
  return !import.meta.env.VITE_FIREBASE_API_KEY || import.meta.env.VITE_FIREBASE_API_KEY === '';
};

export const mockLeadService = {
  async getAll(): Promise<Lead[]> {
    return Promise.resolve([...mockLeadsData]);
  },

  subscribeToLeads(callback: (leads: Lead[]) => void): () => void {
    callback([...mockLeadsData]);
    return () => {};
  },

  async create(lead: NewLead): Promise<string> {
    const newLead: Lead = {
      ...lead,
      id: `mock-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    mockLeadsData = [newLead, ...mockLeadsData];
    return Promise.resolve(newLead.id);
  },

  async update(id: string, updates: Partial<NewLead>): Promise<void> {
    const index = mockLeadsData.findIndex(lead => lead.id === id);
    if (index !== -1) {
      mockLeadsData[index] = {
        ...mockLeadsData[index],
        ...updates,
        updatedAt: new Date(),
      };
    }
    return Promise.resolve();
  },

  async delete(id: string): Promise<void> {
    mockLeadsData = mockLeadsData.filter(lead => lead.id !== id);
    return Promise.resolve();
  },
};
