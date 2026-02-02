import { Table, Tag, Button, Space, Card, Modal, Form, Input, InputNumber } from 'antd';
import { DownloadOutlined, PlusOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { useState } from 'react';
import type { PortalQuotation, QuotationItem } from '@/api/modules/portal';

const { TextArea } = Input;

interface QuotationListProps {
  quotations: PortalQuotation[];
  onAddCompetitorQuoteClick: (quotationId: string) => void;
}

export default function QuotationList({ quotations, onAddCompetitorQuoteClick }: QuotationListProps) {
  const getStatusTag = (status: PortalQuotation['status']) => {
    const statusMap = {
      pending: { color: 'default', text: '待报价' },
      quoted: { color: 'blue', text: '已报价' },
      accepted: { color: 'green', text: '已接受' },
      rejected: { color: 'red', text: '已拒绝' },
    };
    const config = statusMap[status];
    return <Tag color={config.color}>{config.text}</Tag>;
  };

  const columns: ColumnsType<PortalQuotation> = [
    {
      title: '询价日期',
      dataIndex: 'requestDate',
      key: 'requestDate',
      width: 120,
    },
    {
      title: '航线',
      dataIndex: 'route',
      key: 'route',
      width: 150,
    },
    {
      title: '箱型',
      dataIndex: 'containerType',
      key: 'containerType',
      width: 100,
    },
    {
      title: '数量',
      dataIndex: 'quantity',
      key: 'quantity',
      width: 80,
    },
    {
      title: '报价数量',
      key: 'quoteCount',
      width: 100,
      render: (_, record) => record.quotes?.length || 0,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status) => getStatusTag(status),
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      render: (_, record) => (
        <Space>
          <Button type="link" icon={<DownloadOutlined />}>
            下载报价单
          </Button>
          <Button
            type="link"
            icon={<PlusOutlined />}
            onClick={() => onAddCompetitorQuoteClick(record.id)}
          >
            添加竞对报价
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <Card title="我的询价">
      <Table
        columns={columns}
        dataSource={quotations}
        rowKey="id"
        pagination={{ pageSize: 10 }}
      />
    </Card>
  );
}

