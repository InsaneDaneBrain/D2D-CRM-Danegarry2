import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { useLeads } from '../context/LeadContext';
import type { Lead, LeadStatus } from '../types/lead';

const PIPELINE_STAGES: { status: LeadStatus; label: string; color: string; icon: string }[] = [
  { status: 'new', label: 'New', color: 'bg-gray-50 border-gray-300', icon: '📋' },
  { status: 'contacted', label: 'Contacted', color: 'bg-blue-50 border-blue-300', icon: '📞' },
  { status: 'interested', label: 'Interested', color: 'bg-purple-50 border-purple-300', icon: '⭐' },
  { status: 'proposal', label: 'Proposal', color: 'bg-yellow-50 border-yellow-300', icon: '📝' },
  { status: 'negotiation', label: 'Negotiation', color: 'bg-orange-50 border-orange-300', icon: '💬' },
  { status: 'closed-won', label: 'Closed Won', color: 'bg-green-50 border-green-300', icon: '🎉' },
  { status: 'closed-lost', label: 'Closed Lost', color: 'bg-red-50 border-red-300', icon: '❌' },
];

function LeadCard({ lead }: { lead: Lead }) {
  const [expanded, setExpanded] = useState(false);
  const { updateLead, deleteLead } = useLeads();

  const handleStatusChange = async (newStatus: LeadStatus) => {
    try {
      await updateLead(lead.id, { status: newStatus });
      toast.success(`Lead moved to ${newStatus.replace('-', ' ')}`);
    } catch (error) {
      console.error('Failed to update lead status:', error);
      toast.error('Failed to update lead status');
    }
  };

  const handleDelete = async () => {
    if (confirm(`Are you sure you want to delete lead "${lead.name}"?`)) {
      try {
        await deleteLead(lead.id);
        toast.success(`Deleted ${lead.name}`);
      } catch (error) {
        console.error('Failed to delete lead:', error);
        toast.error('Failed to delete lead');
      }
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all"
    >
      <div onClick={() => setExpanded(!expanded)} className="cursor-pointer">
        <div className="flex items-start justify-between">
          <h4 className="font-medium text-gray-900">{lead.name}</h4>
          {expanded ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
        </div>
        <p className="text-sm text-gray-600 mt-1">{lead.email || lead.phone || 'No contact'}</p>
      </div>
      
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="mt-3 pt-3 border-t border-gray-200 space-y-3">
              <div className="text-sm space-y-1">
                {lead.location.address && (
                  <p className="text-gray-600">📍 {lead.location.address}</p>
                )}
                {lead.notes && (
                  <p className="text-gray-600 bg-gray-50 p-2 rounded">💭 {lead.notes}</p>
                )}
              </div>
              
              <div className="flex gap-2">
                <select
                  value={lead.status}
                  onChange={(e) => handleStatusChange(e.target.value as LeadStatus)}
                  className="flex-1 text-sm px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  onClick={(e) => e.stopPropagation()}
                >
                  {PIPELINE_STAGES.map(stage => (
                    <option key={stage.status} value={stage.status}>{stage.icon} {stage.label}</option>
                  ))}
                </select>
                <button
                  onClick={(e) => { e.stopPropagation(); handleDelete(); }}
                  className="px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors flex items-center gap-1"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function PipelineView() {
  const { leads, loading } = useLeads();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-pulse text-gray-600">Loading pipeline...</div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Sales Pipeline</h1>
        <p className="text-gray-600 mt-1">{leads.length} total leads across all stages</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
        {PIPELINE_STAGES.map((stage, index) => {
          const stageLeads = leads.filter(lead => lead.status === stage.status);
          return (
            <motion.div
              key={stage.status}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`rounded-xl border-2 p-4 ${stage.color} min-h-[200px]`}
            >
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-2xl">{stage.icon}</span>
                  <h3 className="font-semibold text-gray-800">{stage.label}</h3>
                </div>
                <p className="text-sm text-gray-600 font-medium">{stageLeads.length} leads</p>
              </div>
              
              <div className="space-y-3">
                <AnimatePresence mode="popLayout">
                  {stageLeads.map(lead => (
                    <LeadCard key={lead.id} lead={lead} />
                  ))}
                </AnimatePresence>
                
                {stageLeads.length === 0 && (
                  <p className="text-sm text-gray-400 italic text-center py-8">No leads yet</p>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
