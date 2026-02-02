import { api } from '../client';
import type { ApiResponse, PaginatedResponse, QueryParams } from '../types';

// 客户门户相关类型
export interface PortalQuotation {
  id: string;
  route: string;
  containerType: string;
  quantity?: number;
  requestDate: string;
  status: 'pending' | 'quoted' | 'accepted' | 'rejected';
  quotes?: QuotationItem[];
}

export interface QuotationItem {
  id: string;
  supplier: string; // 供应商名称
  price: number;
  currency: string;
  validUntil?: string;
  notes?: string;
  isOurCompany: boolean; // 是否为我司报价
}

export interface PortalOrder {
  id: string;
  orderNo: string;
  supplier: string;
  route: string;
  containerType?: string;
  status: string;
  currentLocation?: string;
  etd?: string;
  eta?: string;
  progress?: number;
}

// API 方法
export const portalApi = {
  // 创建询价
  createQuotationRequest: (data: Partial<PortalQuotation>): Promise<ApiResponse<PortalQuotation>> => {
    return api.post('/portal/quotations', data);
  },

  // 获取询价列表
  getQuotationRequests: (params?: QueryParams): Promise<ApiResponse<PaginatedResponse<PortalQuotation>>> => {
    return api.get('/portal/quotations', { params });
  },

  // 添加竞对报价
  addCompetitorQuote: (quotationId: string, data: Partial<QuotationItem>): Promise<ApiResponse<PortalQuotation>> => {
    return api.post(`/portal/quotations/${quotationId}/competitor-quotes`, data);
  },

  // 获取订单列表（客户视角）
  getOrders: (params?: QueryParams): Promise<ApiResponse<PaginatedResponse<PortalOrder>>> => {
    return api.get('/portal/orders', { params });
  },

  // 添加外部订单（跨供应商）
  addExternalOrder: (data: Partial<PortalOrder>): Promise<ApiResponse<PortalOrder>> => {
    return api.post('/portal/orders/external', data);
  },
};

