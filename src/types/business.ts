// 业务实体类型定义

// 四段模型阶段
export type FunnelStage = 'prospecting' | 'interest' | 'close' | 'retention';

export type Stage = FunnelStage;

// 用户角色
export type UserRole = 'admin' | 'sales_manager' | 'sales' | 'client';

// 任务类型
export interface Task {
  id: string;
  title: string;
  type: 'follow_up' | 'quotation' | 'lead_qualification' | 'other';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate?: string;
  relatedId?: string; // 关联的客户/商机ID
  relatedType?: 'client' | 'opportunity' | 'lead';
  completed: boolean;
  createdAt: string;
}

// 客户健康度评分
export interface HealthScore {
  clientId: string;
  score: number; // 0-100
  rfmScore?: {
    recency: number;
    frequency: number;
    monetary: number;
  };
  riskLevel: 'low' | 'medium' | 'high';
  lastUpdated: string;
}

// 交叉销售推荐
export interface CrossSellOpportunity {
  id: string;
  clientId: string;
  title: string;
  description: string;
  recommendedService: string;
  reason: string;
  priority: 'low' | 'medium' | 'high';
}

// 询价管理
export interface Quotation {
  id: string;
  quotationNo: string;
  clientId: string;
  clientName: string;
  route: string; // 航线
  containerType: string; // 箱型
  quantity: number;
  status: 'pending' | 'quoted' | 'accepted' | 'rejected' | 'expired';
  requestDate: string;
  expiryDate?: string;
  price?: number; // 销售报价
  cost?: number; // 内部成本
  profit?: number; // 利润
  notes?: string;
}

// 订单追踪
export interface Order {
  id: string;
  orderNo: string;
  clientId: string;
  clientName: string;
  status: 'booking' | 'pickup' | 'customs' | 'shipping' | 'arrived' | 'delivered' | 'completed' | 'cancelled';
  route: string;
  containerType: string;
  etd: string; // 预计发货时间
  eta: string; // 预计到达时间
  currentLocation?: string;
  exceptionStatus?: 'none' | 'warning' | 'error'; // 异常状态
}

// 异常处理
export interface Exception {
  id: string;
  ticketNo: string;
  orderId?: string;
  orderNo?: string;
  clientId: string;
  clientName: string;
  type: 'damage' | 'delay' | 'lost' | 'complaint' | 'other';
  status: 'open' | 'investigating' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  description: string;
  createdAt: string;
  updatedAt: string;
  assignee?: string; // 处理人
}
