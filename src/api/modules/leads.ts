import { api } from '../client';
import type { ApiResponse, PaginatedResponse, QueryParams } from '../types';

// 线索相关类型
export interface Lead {
  id: string;
  companyName: string;
  contactName?: string;
  email?: string;
  phone?: string;
  website?: string;
  industry?: string;
  tags?: string[];
  source?: string; // 来源：海关数据、展会等
  status: 'new' | 'qualified' | 'disqualified' | 'converted';
  assignedTo?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LeadQualification {
  leadId: string;
  isValid: boolean;
  reason?: string;
  tags?: string[];
}

// API 方法
export const leadsApi = {
  // 获取线索列表
  getLeads: (params?: QueryParams): Promise<ApiResponse<PaginatedResponse<Lead>>> => {
    return api.get('/leads', { params });
  },

  // 获取线索详情
  getLeadById: (id: string): Promise<ApiResponse<Lead>> => {
    return api.get(`/leads/${id}`);
  },

  // 创建线索
  createLead: (data: Partial<Lead>): Promise<ApiResponse<Lead>> => {
    return api.post('/leads', data);
  },

  // 更新线索
  updateLead: (id: string, data: Partial<Lead>): Promise<ApiResponse<Lead>> => {
    return api.put(`/leads/${id}`, data);
  },

  // 线索清洗（标记）
  qualifyLead: (data: LeadQualification): Promise<ApiResponse<Lead>> => {
    return api.post(`/leads/${data.leadId}/qualify`, data);
  },

  // 领取线索
  claimLead: (id: string): Promise<ApiResponse<Lead>> => {
    return api.post(`/leads/${id}/claim`);
  },
};

