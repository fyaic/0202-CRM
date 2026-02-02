import { api } from '../client';
import type { ApiResponse, PaginatedResponse, QueryParams } from '../types';

// 客户相关类型
export interface Client {
  id: string;
  companyName: string;
  contactName?: string;
  email?: string;
  phone?: string;
  address?: string;
  industry?: string;
  tags?: string[];
  status: 'active' | 'inactive' | 'lost';
  assignedTo?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ClientProfile {
  clientId: string;
  mainRoutes?: string[]; // 主营航线
  painPoints?: string[]; // 痛点
  decisionChain?: DecisionMaker[]; // 决策链
}

export interface DecisionMaker {
  id: string;
  name: string;
  role: string;
  type: 'decision_maker' | 'influencer' | 'gatekeeper';
  status: 'not_contacted' | 'contacted' | 'positive' | 'negative';
  notes?: string;
}

// API 方法
export const clientsApi = {
  // 获取客户列表
  getClients: (params?: QueryParams): Promise<ApiResponse<PaginatedResponse<Client>>> => {
    return api.get('/clients', { params });
  },

  // 获取客户详情
  getClientById: (id: string): Promise<ApiResponse<Client>> => {
    return api.get(`/clients/${id}`);
  },

  // 获取客户画像
  getClientProfile: (id: string): Promise<ApiResponse<ClientProfile>> => {
    return api.get(`/clients/${id}/profile`);
  },

  // 更新客户画像
  updateClientProfile: (id: string, data: Partial<ClientProfile>): Promise<ApiResponse<ClientProfile>> => {
    return api.put(`/clients/${id}/profile`, data);
  },
};

