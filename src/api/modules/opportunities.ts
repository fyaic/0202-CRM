import { api } from '../client';
import type { ApiResponse, PaginatedResponse, QueryParams } from '../types';

// 商机相关类型
export interface Opportunity {
  id: string;
  clientId: string;
  title: string;
  stage: 'prospecting' | 'interest' | 'close' | 'retention';
  value?: number;
  probability?: number;
  expectedCloseDate?: string;
  assignedTo?: string;
  status: 'open' | 'won' | 'lost';
  createdAt: string;
  updatedAt: string;
}

export interface Quotation {
  id: string;
  opportunityId: string;
  route: string; // 航线
  containerType: string; // 箱型
  price: number;
  currency: string;
  validUntil?: string;
  strategy?: 'aggressive' | 'profit'; // 激进价/利润价
  status: 'draft' | 'sent' | 'accepted' | 'rejected';
  createdAt: string;
}

// API 方法
export const opportunitiesApi = {
  // 获取商机列表
  getOpportunities: (params?: QueryParams): Promise<ApiResponse<PaginatedResponse<Opportunity>>> => {
    return api.get('/opportunities', { params });
  },

  // 获取商机详情
  getOpportunityById: (id: string): Promise<ApiResponse<Opportunity>> => {
    return api.get(`/opportunities/${id}`);
  },

  // 创建商机
  createOpportunity: (data: Partial<Opportunity>): Promise<ApiResponse<Opportunity>> => {
    return api.post('/opportunities', data);
  },

  // 更新商机阶段
  updateStage: (id: string, stage: Opportunity['stage']): Promise<ApiResponse<Opportunity>> => {
    return api.put(`/opportunities/${id}/stage`, { stage });
  },

  // 创建报价
  createQuotation: (data: Partial<Quotation>): Promise<ApiResponse<Quotation>> => {
    return api.post('/quotations', data);
  },

  // 获取报价列表
  getQuotations: (opportunityId?: string): Promise<ApiResponse<Quotation[]>> => {
    return api.get('/quotations', { params: { opportunityId } });
  },
};

