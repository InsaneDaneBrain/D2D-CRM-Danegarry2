import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Lead, NewLead } from '../types/lead';
import { leadService } from '../lib/leadService';
import { mockLeadService, useMockData } from '../lib/mockData';

interface LeadContextType {
  leads: Lead[];
  loading: boolean;
  error: string | null;
  refreshLeads: () => void;
  createLead: (lead: NewLead) => Promise<string>;
  updateLead: (id: string, updates: Partial<NewLead>) => Promise<void>;
  deleteLead: (id: string) => Promise<void>;
  usingMockData: boolean;
}

const LeadContext = createContext<LeadContextType | undefined>(undefined);

export const LeadProvider = ({ children }: { children: ReactNode }) => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const isMockMode = useMockData();
  
  const service = isMockMode ? mockLeadService : leadService;

  const refreshLeads = () => {
    setLoading(true);
    service.getAll()
      .then(setLeads)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  };

  const createLead = async (lead: NewLead): Promise<string> => {
    const id = await service.create(lead);
    await refreshLeads();
    return id;
  };

  const updateLead = async (id: string, updates: Partial<NewLead>): Promise<void> => {
    await service.update(id, updates);
    await refreshLeads();
  };

  const deleteLead = async (id: string): Promise<void> => {
    await service.delete(id);
    await refreshLeads();
  };

  useEffect(() => {
    try {
      const unsubscribe = service.subscribeToLeads((newLeads) => {
        setLeads(newLeads);
        setLoading(false);
      });
      return () => unsubscribe();
    } catch (err) {
      console.error('Service connection error:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
      setLoading(false);
    }
  }, [isMockMode]);

  return (
    <LeadContext.Provider value={{ 
      leads, 
      loading, 
      error, 
      refreshLeads, 
      createLead,
      updateLead,
      deleteLead,
      usingMockData: isMockMode 
    }}>
      {children}
    </LeadContext.Provider>
  );
};

export const useLeads = () => {
  const context = useContext(LeadContext);
  if (!context) {
    throw new Error('useLeads must be used within a LeadProvider');
  }
  return context;
};
