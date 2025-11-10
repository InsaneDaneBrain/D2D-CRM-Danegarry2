export type LeadStatus = 'new' | 'contacted' | 'interested' | 'proposal' | 'negotiation' | 'closed-won' | 'closed-lost';

export interface LeadLocation {
  latitude: number;
  longitude: number;
  address?: string;
}

export interface Lead {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  status: LeadStatus;
  location: LeadLocation;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface NewLead extends Omit<Lead, 'id' | 'createdAt' | 'updatedAt'> {}
