import { useState } from 'react';
import { useLeads } from '../context/LeadContext';
import type { Lead, LeadStatus } from '../types/lead';

const PIPELINE_STAGES: { status: LeadStatus; label: string; color: string }[] = [
  { status: 'new', label: 'New', color: 'bg-gray-100 border-gray-300' },
  { status: 'contacted', label: 'Contacted', color: 'bg-blue-50 border-blue-300' },
  { status: 'interested', label: 'Interested', color: 'bg-purple-50 border-purple-300' },
  { status: 'proposal', label: 'Proposal', color: 'bg-yellow-50 border-yellow-300' },
  { status: 'negotiation', label: 'Negotiation', color: 'bg-orange-50 border-orange-300' },
  { status: 'closed-won', label: 'Closed Won', color: 'bg-green-50 border-green-300' },
  { status: 'closed-lost', label: 'Closed Lost', color: 'bg-red-50 border-red-300' },
];

function LeadCard({ lead }: { lead: Lead }) {
  const [expanded, setExpanded] = useState(false);
  const { updateLead, deleteLead } = useLeads();

  const handleStatusChange = async (newStatus: LeadStatus) => {
    try {
      await updateLead(lead.id, { status: newStatus });
    } catch (error) {
      console.error('Failed to update lead status:', error);
    }
  };

  const handleDelete = async () => {
    if (confirm(`Are you sure you want to delete lead "${lead.name}"?`)) {
      try {
        await deleteLead(lead.id);
      } catch (error) {
        console.error('Failed to delete lead:', error);
      }
    }
  };

  return (
    <div className="bg-white p-3 rounded-md shadow-sm border border-gray-200 mb-2 cursor-pointer hover:shadow-md transition-shadow">
      <div onClick={() => setExpanded(!expanded)}>
        <h4 className="font-medium text-gray-900 text-sm">{lead.name}</h4>
        <p className="text-xs text-gray-600 mt-1">{lead.email || lead.phone || 'No contact'}</p>
      </div>
      
      {expanded && (
        <div className="mt-3 pt-3 border-t border-gray-200 space-y-2">
          <div className="text-xs space-y-1">
            {lead.location.address && (
              <p className="text-gray-600"><span className="font-medium">Address:</span> {lead.location.address}</p>
            )}
            {lead.notes && (
              <p className="text-gray-600"><span className="font-medium">Notes:</span> {lead.notes}</p>
            )}
          </div>
          
          <div className="flex gap-2">
            <select
              value={lead.status}
              onChange={(e) => handleStatusChange(e.target.value as LeadStatus)}
              className="text-xs px-2 py-1 border border-gray-300 rounded"
              onClick={(e) => e.stopPropagation()}
            >
              {PIPELINE_STAGES.map(stage => (
                <option key={stage.status} value={stage.status}>{stage.label}</option>
              ))}
            </select>
            <button
              onClick={(e) => { e.stopPropagation(); handleDelete(); }}
              className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200"
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function PipelineView() {
  const { leads, loading } = useLeads();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-gray-600">Loading pipeline...</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Sales Pipeline</h2>
        <p className="text-sm text-gray-600">{leads.length} total leads</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
        {PIPELINE_STAGES.map(stage => {
          const stageLeads = leads.filter(lead => lead.status === stage.status);
          return (
            <div key={stage.status} className={`rounded-lg border-2 p-3 ${stage.color}`}>
              <div className="mb-3">
                <h3 className="font-semibold text-gray-800 text-sm">{stage.label}</h3>
                <p className="text-xs text-gray-600">{stageLeads.length} leads</p>
              </div>
              <div className="space-y-2">
                {stageLeads.map(lead => (
                  <LeadCard key={lead.id} lead={lead} />
                ))}
                {stageLeads.length === 0 && (
                  <p className="text-xs text-gray-400 italic text-center py-4">No leads</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
