import { Card, Table, Tag, Steps, Button, Modal, Row, Col, Typography, Space } from 'antd';
import { EnvironmentOutlined, CarOutlined, ShopOutlined, RocketOutlined, CheckCircleOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { useState } from 'react';
import type { Order } from '@/types/business';
import dayjs from 'dayjs';

const { Text } = Typography;

interface OrderTrackerProps {
  orders: Order[];
}

export default function OrderTracker({ orders }: OrderTrackerProps) {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'booking': return 'orange';
      case 'pickup': return 'cyan';
      case 'customs': return 'blue';
      case 'shipping': return 'geekblue';
      case 'arrived': return 'purple';
      case 'delivered': return 'magenta';
      case 'completed': return 'green';
      case 'cancelled': return 'red';
      default: return 'default';
    }
  };

  const getStatusLabel = (status: Order['status']) => {
    const map: Record<string, string> = {
      booking: '订舱',
      pickup: '提货',
      customs: '报关',
      shipping: '运输中',
      arrived: '到港',
      delivered: '派送',
      completed: '完成',
      cancelled: '取消',
    };
    return map[status] || status;
  };

  const columns: ColumnsType<Order> = [
    {
      title: '订单号',
      dataIndex: 'orderNo',
      key: 'orderNo',
      width: 150,
      render: (text) => <a onClick={() => {}}>{text}</a>, // 点击事件稍后处理
    },
    {
      title: '客户名称',
      dataIndex: 'clientName',
      key: 'clientName',
      width: 150,
    },
    {
      title: '航线',
      dataIndex: 'route',
      key: 'route',
      width: 150,
    },
    {
      title: '预计发货',
      dataIndex: 'etd',
      key: 'etd',
      width: 120,
      render: (date) => dayjs(date).format('YYYY-MM-DD'),
    },
    {
      title: '预计到达',
      dataIndex: 'eta',
      key: 'eta',
      width: 120,
      render: (date) => dayjs(date).format('YYYY-MM-DD'),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status) => (
        <Tag color={getStatusColor(status)}>{getStatusLabel(status)}</Tag>
      ),
    },
    {
      title: '异常',
      dataIndex: 'exceptionStatus',
      key: 'exceptionStatus',
      width: 100,
      render: (status) => {
        if (!status || status === 'none') return <Tag color="success">正常</Tag>;
        if (status === 'warning') return <Tag icon={<ExclamationCircleOutlined />} color="warning">风险</Tag>;
        return <Tag icon={<ExclamationCircleOutlined />} color="error">异常</Tag>;
      },
    },
    {
      title: '操作',
      key: 'action',
      width: 100,
      render: (_, record) => (
        <Button type="link" onClick={() => setSelectedOrder(record)}>
          详情
        </Button>
      ),
    },
  ];

  // Mock 进度步骤
  const getSteps = (status: Order['status']) => {
    const steps = [
      { title: '订舱', status: 'finish', icon: <ShopOutlined /> },
      { title: '提货', status: 'wait', icon: <CarOutlined /> },
      { title: '报关', status: 'wait', icon: <CheckCircleOutlined /> },
      { title: '海运', status: 'wait', icon: <RocketOutlined /> },
      { title: '到港', status: 'wait', icon: <EnvironmentOutlined /> },
      { title: '派送', status: 'wait', icon: <CarOutlined /> },
      { title: '完成', status: 'wait', icon: <CheckCircleOutlined /> },
    ];

    const statusIndexMap: Record<string, number> = {
      booking: 0,
      pickup: 1,
      customs: 2,
      shipping: 3,
      arrived: 4,
      delivered: 5,
      completed: 6,
    };

    const currentIndex = statusIndexMap[status] || 0;

    return steps.map((step, index) => {
      if (index < currentIndex) return { ...step, status: 'finish' };
      if (index === currentIndex) return { ...step, status: 'process' };
      return { ...step, status: 'wait' };
    });
  };

  return (
    <>
      <Card bordered={false}>
        <Table
          columns={columns}
          dataSource={orders}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        title={`订单详情 - ${selectedOrder?.orderNo}`}
        open={!!selectedOrder}
        onCancel={() => setSelectedOrder(null)}
        footer={null}
        width={800}
      >
        {selectedOrder && (
          <div className="py-4">
            <Steps items={getSteps(selectedOrder.status) as any} className="mb-8" />
            
            <Row gutter={24}>
              <Col span={12}>
                <Card title="基本信息" size="small" bordered={false} className="bg-gray-50">
                  <p><Text type="secondary">客户：</Text> {selectedOrder.clientName}</p>
                  <p><Text type="secondary">航线：</Text> {selectedOrder.route}</p>
                  <p><Text type="secondary">箱型：</Text> {selectedOrder.containerType}</p>
                </Card>
              </Col>
              <Col span={12}>
                <Card title="时间信息" size="small" bordered={false} className="bg-gray-50">
                  <p><Text type="secondary">预计发货 (ETD)：</Text> {dayjs(selectedOrder.etd).format('YYYY-MM-DD')}</p>
                  <p><Text type="secondary">预计到达 (ETA)：</Text> {dayjs(selectedOrder.eta).format('YYYY-MM-DD')}</p>
                  <p><Text type="secondary">当前位置：</Text> {selectedOrder.currentLocation || '未知'}</p>
                </Card>
              </Col>
            </Row>

            {selectedOrder.exceptionStatus !== 'none' && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded">
                <Space>
                  <ExclamationCircleOutlined className="text-red-500" />
                  <span className="text-red-700 font-medium">注意：该订单存在异常状态，请及时处理。</span>
                </Space>
              </div>
            )}
          </div>
        )}
      </Modal>
    </>
  );
}
