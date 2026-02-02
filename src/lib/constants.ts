// 常量定义

// 四段模型阶段配置
export const STAGES = [
  { value: 'prospecting', label: '线索寻找', color: '#1890ff' },
  { value: 'interest', label: '激发兴趣', color: '#52c41a' },
  { value: 'close', label: '促成成交', color: '#faad14' },
  { value: 'retention', label: '增进复购', color: '#722ed1' },
] as const;

// 订单状态配置
export const ORDER_STATUSES = [
  { value: 'pending', label: '待处理', color: '#d9d9d9' },
  { value: 'picked_up', label: '已提货', color: '#1890ff' },
  { value: 'customs', label: '报关中', color: '#52c41a' },
  { value: 'shipped', label: '已开船', color: '#faad14' },
  { value: 'arrived', label: '已到港', color: '#722ed1' },
  { value: 'delivered', label: '已派送', color: '#13c2c2' },
] as const;

// 客户状态配置
export const CLIENT_STATUSES = [
  { value: 'active', label: '活跃', color: '#52c41a' },
  { value: 'inactive', label: '不活跃', color: '#d9d9d9' },
  { value: 'lost', label: '流失', color: '#ff4d4f' },
] as const;

// 路由配置
export const INTERNAL_ROUTES = {
  dashboard: '/internal/dashboard',
  leads: '/internal/leads',
  clients: '/internal/clients',
  opportunities: '/internal/opportunities',
  orders: '/internal/orders',
  portalConfig: '/internal/portal-config',
} as const;

export const PORTAL_ROUTES = {
  quotation: '/portal/quotation',
  tracking: '/portal/tracking',
  wallet: '/portal/wallet',
} as const;

