import { Card, Table, Tag, Button, Space, Modal, Form, Input, Select, DatePicker, message } from 'antd';
import { ExclamationCircleOutlined, PlusOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { useState } from 'react';
import type { Exception } from '@/types/business';
import dayjs from 'dayjs';

const { TextArea } = Input;
const { Option } = Select;

interface ExceptionManagerProps {
  exceptions: Exception[];
  onAddException: (data: Partial<Exception>) => void;
  onUpdateException: (id: string, data: Partial<Exception>) => void;
}

export default function ExceptionManager({ exceptions, onAddException, onUpdateException }: ExceptionManagerProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingException, setEditingException] = useState<Exception | null>(null);
  const [form] = Form.useForm();

  const getPriorityColor = (priority: Exception['priority']) => {
    switch (priority) {
      case 'urgent': return 'red';
      case 'high': return 'orange';
      case 'medium': return 'blue';
      case 'low': return 'green';
      default: return 'default';
    }
  };

  const getStatusColor = (status: Exception['status']) => {
    switch (status) {
      case 'open': return 'red';
      case 'investigating': return 'orange';
      case 'resolved': return 'green';
      case 'closed': return 'default';
      default: return 'default';
    }
  };

  const getTypeText = (type: Exception['type']) => {
    const map: Record<string, string> = {
      damage: '货物破损',
      delay: '物流延误',
      lost: '货物丢失',
      complaint: '客户投诉',
      other: '其他',
    };
    return map[type] || type;
  };

  const handleSubmit = async (values: any) => {
    if (editingException) {
      onUpdateException(editingException.id, values);
      message.success('工单已更新');
    } else {
      onAddException({
        ...values,
        ticketNo: `TKT-${Date.now().toString().slice(-6)}`,
        status: 'open',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      message.success('工单已创建');
    }
    setModalOpen(false);
    form.resetFields();
    setEditingException(null);
  };

  const openEditModal = (record: Exception) => {
    setEditingException(record);
    form.setFieldsValue(record);
    setModalOpen(true);
  };

  const columns: ColumnsType<Exception> = [
    {
      title: '工单编号',
      dataIndex: 'ticketNo',
      key: 'ticketNo',
      width: 120,
    },
    {
      title: '客户',
      dataIndex: 'clientName',
      key: 'clientName',
      width: 150,
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      width: 120,
      render: (type) => getTypeText(type),
    },
    {
      title: '优先级',
      dataIndex: 'priority',
      key: 'priority',
      width: 100,
      render: (priority) => <Tag color={getPriorityColor(priority)}>{priority.toUpperCase()}</Tag>,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status) => <Tag color={getStatusColor(status)}>{status.toUpperCase()}</Tag>,
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 150,
      render: (date) => dayjs(date).format('YYYY-MM-DD HH:mm'),
    },
    {
      title: '处理人',
      dataIndex: 'assignee',
      key: 'assignee',
      width: 100,
      render: (text) => text || '-',
    },
    {
      title: '操作',
      key: 'action',
      width: 100,
      render: (_, record) => (
        <Button type="link" onClick={() => openEditModal(record)}>
          处理
        </Button>
      ),
    },
  ];

  return (
    <>
      <Card 
        bordered={false} 
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={() => { setEditingException(null); setModalOpen(true); }}>
            新建工单
          </Button>
        }
      >
        <Table
          columns={columns}
          dataSource={exceptions}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        title={editingException ? `处理工单 - ${editingException.ticketNo}` : '新建异常工单'}
        open={modalOpen}
        onOk={() => form.submit()}
        onCancel={() => {
          setModalOpen(false);
          form.resetFields();
          setEditingException(null);
        }}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          {!editingException && (
            <>
              <Form.Item name="clientName" label="客户名称" rules={[{ required: true }]}>
                <Input placeholder="输入客户名称" />
              </Form.Item>
              <Form.Item name="clientId" hidden initialValue="client-1" /> {/* Mock ID */}
            </>
          )}
          <div className="grid grid-cols-2 gap-4">
            <Form.Item name="type" label="异常类型" rules={[{ required: true }]}>
              <Select>
                <Option value="damage">货物破损</Option>
                <Option value="delay">物流延误</Option>
                <Option value="lost">货物丢失</Option>
                <Option value="complaint">客户投诉</Option>
                <Option value="other">其他</Option>
              </Select>
            </Form.Item>
            <Form.Item name="priority" label="优先级" rules={[{ required: true }]}>
              <Select>
                <Option value="low">Low</Option>
                <Option value="medium">Medium</Option>
                <Option value="high">High</Option>
                <Option value="urgent">Urgent</Option>
              </Select>
            </Form.Item>
          </div>
          
          <Form.Item name="status" label="当前状态" rules={[{ required: true }]}>
            <Select>
              <Option value="open">Open</Option>
              <Option value="investigating">Investigating</Option>
              <Option value="resolved">Resolved</Option>
              <Option value="closed">Closed</Option>
            </Select>
          </Form.Item>

          <Form.Item name="assignee" label="指派给">
            <Input placeholder="输入处理人姓名" />
          </Form.Item>

          <Form.Item name="description" label="问题描述" rules={[{ required: true }]}>
            <TextArea rows={4} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
