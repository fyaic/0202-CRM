import { api } from '../client';
import type { ApiResponse, PaginatedResponse, QueryParams } from '../types';

// 订单相关类型
export interface Order {
  id: string;
  orderNo: string;
  clientId: string;
  route: string;
  containerType: string;
  status: 'pending' | 'picked_up' | 'customs' | 'shipped' | 'arrived' | 'delivered';
  etd?: string; // 预计开船日
  atd?: string; // 实际开船日
  eta?: string; // 预计到港日
  ata?: string; // 实际到港日
  carrier?: string; // 承运人
  createdAt: string;
  updatedAt: string;
}

export interface OrderTrackingNode {
  id: string;
  orderId: string;
  node: string; // 节点名称
  status: 'pending' | 'in_progress' | 'completed' | 'exception';
  timestamp?: string;
  location?: string;
  notes?: string;
}

// API 方法
export const ordersApi = {
  // 获取订单列表
  getOrders: (params?: QueryParams): Promise<ApiResponse<PaginatedResponse<Order>>> => {
    return api.get('/orders', { params });
  },

  // 获取订单详情
  getOrderById: (id: string): Promise<ApiResponse<Order>> => {
    return api.get(`/orders/${id}`);
  },

  // 获取订单追踪节点
  getTrackingNodes: (orderId: string): Promise<ApiResponse<OrderTrackingNode[]>> => {
    return api.get(`/orders/${orderId}/tracking`);
  },
};

