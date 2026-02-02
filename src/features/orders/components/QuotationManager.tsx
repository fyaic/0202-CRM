import { Table, Tag, Button, Space, Card, Modal, Form, Input, InputNumber, DatePicker, message } from 'antd';
import { EditOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { useState } from 'react';
import type { Quotation } from '@/types/business';
import dayjs from 'dayjs';

const { TextArea } = Input;

interface QuotationManagerProps {
  quotations: Quotation[];
  onUpdateQuotation: (id: string, data: Partial<Quotation>) => void;
}

export default function QuotationManager({ quotations, onUpdateQuotation }: QuotationManagerProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedQuotation, setSelectedQuotation] = useState<Quotation | null>(null);
  const [form] = Form.useForm();

  const getStatusTag = (status: Quotation['status']) => {
    const statusMap = {
      pending: { color: 'gold', text: '待报价' },
      quoted: { color: 'blue', text: '已报价' },
      accepted: { color: 'green', text: '已接受' },
      rejected: { color: 'red', text: '已拒绝' },
      expired: { color: 'default', text: '已过期' },
    };
    const config = statusMap[status];
    return <Tag color={config.color}>{config.text}</Tag>;
  };

  const handleQuote = (record: Quotation) => {
    setSelectedQuotation(record);
    form.setFieldsValue({
      price: record.price,
      cost: record.cost,
      expiryDate: record.expiryDate ? dayjs(record.expiryDate) : undefined,
      notes: record.notes,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (values: any) => {
    if (selectedQuotation) {
      const profit = (values.price || 0) - (values.cost || 0);
      onUpdateQuotation(selectedQuotation.id, {
        ...values,
        profit,
        status: 'quoted',
        expiryDate: values.expiryDate ? values.expiryDate.toISOString() : undefined,
      });
      message.success('报价已更新');
      setModalOpen(false);
      form.resetFields();
      setSelectedQuotation(null);
    }
  };

  const columns: ColumnsType<Quotation> = [
    {
      title: '询价单号',
      dataIndex: 'quotationNo',
      key: 'quotationNo',
      width: 120,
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
      title: '箱型/数量',
      key: 'container',
      width: 120,
      render: (_, record) => `${record.containerType} * ${record.quantity}`,
    },
    {
      title: '询价日期',
      dataIndex: 'requestDate',
      key: 'requestDate',
      width: 120,
      render: (date) => dayjs(date).format('YYYY-MM-DD'),
    },
    {
      title: '成本 (¥)',
      dataIndex: 'cost',
      key: 'cost',
      width: 100,
      render: (val) => val ? val.toLocaleString() : '-',
    },
    {
      title: '报价 (¥)',
      dataIndex: 'price',
      key: 'price',
      width: 100,
      render: (val) => val ? val.toLocaleString() : '-',
    },
    {
      title: '利润 (¥)',
      dataIndex: 'profit',
      key: 'profit',
      width: 100,
      render: (val) => {
        if (val === undefined) return '-';
        const color = val >= 0 ? 'green' : 'red';
        return <span style={{ color }}>{val.toLocaleString()}</span>;
      },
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
      width: 150,
      render: (_, record) => (
        <Space>
          <Button 
            type="link" 
            icon={<EditOutlined />} 
            onClick={() => handleQuote(record)}
            disabled={record.status === 'accepted' || record.status === 'rejected'}
          >
            报价
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Card bordered={false}>
        <div className="mb-4 flex justify-between items-center">
          <h3 className="text-lg font-medium">询价列表</h3>
          <Space>
            {/* 这里可以添加筛选器 */}
          </Space>
        </div>
        <Table
          columns={columns}
          dataSource={quotations}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        title={`报价处理 - ${selectedQuotation?.quotationNo}`}
        open={modalOpen}
        onOk={() => form.submit()}
        onCancel={() => {
          setModalOpen(false);
          form.resetFields();
          setSelectedQuotation(null);
        }}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <div className="grid grid-cols-2 gap-4">
            <Form.Item name="cost" label="预估成本 (¥)" rules={[{ required: true }]}>
              <InputNumber style={{ width: '100%' }} min={0} />
            </Form.Item>
            <Form.Item name="price" label="销售报价 (¥)" rules={[{ required: true }]}>
              <InputNumber style={{ width: '100%' }} min={0} />
            </Form.Item>
          </div>
          <Form.Item name="expiryDate" label="报价有效期" rules={[{ required: true }]}>
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="notes" label="内部备注">
            <TextArea rows={3} placeholder="备注仅内部可见" />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
