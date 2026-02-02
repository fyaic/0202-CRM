import { create } from 'zustand';
import type { Lead } from '@/api/modules/leads';

const generateMockLeads = (): Lead[] => {
  const sources = ['海关数据', '展会名单', '官网询盘', '转介绍'];
  const industries = ['电商', '制造业', '贸易', '物流'];
  const tags = ['Amazon卖家', '直客', '大客户', 'FBA业务'];
  const statuses: Lead['status'][] = ['new', 'qualified', 'disqualified', 'converted'];

  return Array.from({ length: 50 }, (_, i): Lead => ({
    id: `lead-${i + 1}`,
    companyName: `测试公司${i + 1}`,
    contactName: `联系人${i + 1}`,
    email: `contact${i + 1}@example.com`,
    phone: `1380000${String(i + 1).padStart(4, '0')}`,
    website: `https://company${i + 1}.com`,
    industry: industries[i % industries.length],
    tags: [tags[i % tags.length], tags[(i + 1) % tags.length]],
    source: sources[i % sources.length],
    status: statuses[i % 4] as Lead['status'],
    assignedTo: i % 3 === 0 ? `user-${i % 3}` : undefined,
    createdAt: new Date(Date.now() - i * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - i * 86400000).toISOString(),
  }));
};

interface LeadsState {
  leads: Lead[];
  selectedLead: Lead | null;
  loading: boolean;
  setLeads: (leads: Lead[]) => void;
  setSelectedLead: (lead: Lead | null) => void;
  setLoading: (loading: boolean) => void;
  updateLead: (id: string, updates: Partial<Lead>) => void;
}

export const useLeadsStore = create<LeadsState>((set) => ({
  leads: generateMockLeads(),
  selectedLead: null,
  loading: false,
  setLeads: (leads) => set({ leads }),
  setSelectedLead: (lead) => set({ selectedLead: lead }),
  setLoading: (loading) => set({ loading }),
  updateLead: (id, updates) =>
    set((state) => ({
      leads: state.leads.map((lead) => (lead.id === id ? { ...lead, ...updates } : lead)),
    })),
}));

