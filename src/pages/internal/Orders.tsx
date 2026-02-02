import { useState } from 'react';
import { Tabs } from 'antd';
import AppLayout from '@/components/layout/AppLayout';
import QuotationManager from '@/features/orders/components/QuotationManager';
import OrderTracker from '@/features/orders/components/OrderTracker';
import ExceptionManager from '@/features/orders/components/ExceptionManager';
import type { Quotation, Order, Exception } from '@/types/business';

// Mock Data
const mockQuotations: Quotation[] = [
  {
    id: '1',
    quotationNo: 'Q202310001',
    clientId: 'client-1',
    clientName: '深圳市跨境贸易有限公司',
    route: '深圳 - 洛杉矶',
    containerType: '40HQ',
    quantity: 2,
    status: 'pending',
    requestDate: '2023-10-25T10:00:00Z',
  },
  {
    id: '2',
    quotationNo: 'Q202310002',
    clientId: 'client-2',
    clientName: '上海电子进出口公司',
    route: '上海 - 汉堡',
    containerType: '20GP',
    quantity: 5,
    status: 'quoted',
    requestDate: '2023-10-24T14:30:00Z',
    price: 12500,
    cost: 10500,
    profit: 2000,
    expiryDate: '2023-11-01T00:00:00Z',
  },
];

const mockOrders: Order[] = [
  {
    id: '1',
    orderNo: 'ORD-202310-001',
    clientId: 'client-1',
    clientName: '深圳市跨境贸易有限公司',
    status: 'shipping',
    route: '深圳 - 洛杉矶',
    containerType: '40HQ',
    etd: '2023-10-20',
    eta: '2023-11-05',
    currentLocation: '太平洋公海',
    exceptionStatus: 'none',
  },
  {
    id: '2',
    orderNo: 'ORD-202310-002',
    clientId: 'client-3',
    clientName: '广州服装出口有限公司',
    status: 'customs',
    route: '广州 - 纽约',
    containerType: '40HQ',
    etd: '2023-10-28',
    eta: '2023-11-20',
    currentLocation: '广州南沙港',
    exceptionStatus: 'warning',
  },
];

const mockExceptions: Exception[] = [
  {
    id: '1',
    ticketNo: 'TKT-001234',
    orderId: '2',
    orderNo: 'ORD-202310-002',
    clientId: 'client-3',
    clientName: '广州服装出口有限公司',
    type: 'delay',
    status: 'investigating',
    priority: 'high',
    description: '报关文件缺失，导致货物滞留港口超过2天。',
    createdAt: '2023-10-27T09:00:00Z',
    updatedAt: '2023-10-27T10:30:00Z',
    assignee: '张三',
  },
];

export default function Orders() {
  const [activeTab, setActiveTab] = useState('quotations');
  const [quotations, setQuotations] = useState<Quotation[]>(mockQuotations);
  const [orders] = useState<Order[]>(mockOrders);
  const [exceptions, setExceptions] = useState<Exception[]>(mockExceptions);

  const handleUpdateQuotation = (id: string, data: Partial<Quotation>) => {
    setQuotations(prev => prev.map(q => q.id === id ? { ...q, ...data } : q));
  };

  const handleAddException = (data: Partial<Exception>) => {
    const newException = { ...data, id: Date.now().toString() } as Exception;
    setExceptions(prev => [newException, ...prev]);
  };

  const handleUpdateException = (id: string, data: Partial<Exception>) => {
    setExceptions(prev => prev.map(e => e.id === id ? { ...e, ...data } : e));
  };

  const items = [
    {
      key: 'quotations',
      label: '询价管理',
      children: (
        <QuotationManager 
          quotations={quotations} 
          onUpdateQuotation={handleUpdateQuotation}
        />
      ),
    },
    {
      key: 'tracking',
      label: '订单追踪',
      children: <OrderTracker orders={orders} />,
    },
    {
      key: 'exceptions',
      label: '异常处理',
      children: (
        <ExceptionManager 
          exceptions={exceptions} 
          onAddException={handleAddException}
          onUpdateException={handleUpdateException}
        />
      ),
    },
  ];

  return (
    <AppLayout>
      <div>
        <h1 className="text-2xl font-bold mb-6">订单服务</h1>
        <Tabs 
          activeKey={activeTab} 
          onChange={setActiveTab} 
          items={items}
          type="card"
          className="bg-white p-4 rounded-lg shadow-sm"
        />
      </div>
    </AppLayout>
  );
}
