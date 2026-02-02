import { Card, Tree, Tag, Button, Modal, Form, Input, Select, Space } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useState } from 'react';
import type { DecisionMaker } from '@/api/modules/clients';

const { Option } = Select;

interface StakeholderMapProps {
  stakeholders: DecisionMaker[];
  onUpdate: (stakeholders: DecisionMaker[]) => void;
}

export default function StakeholderMap({ stakeholders, onUpdate }: StakeholderMapProps) {
  const [editingStakeholder, setEditingStakeholder] = useState<DecisionMaker | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  const getStatusColor = (status: DecisionMaker['status']) => {
    const colorMap = {
      not_contacted: 'default',
      contacted: 'blue',
      positive: 'green',
      negative: 'red',
    };
    return colorMap[status];
  };

  const getStatusText = (status: DecisionMaker['status']) => {
    const textMap = {
      not_contacted: '未接触',
      contacted: '已接触',
      positive: '积极',
      negative: '消极',
    };
    return textMap[status];
  };

  const getTypeText = (type: DecisionMaker['type']) => {
    const textMap = {
      decision_maker: '决策者',
      influencer: '影响者',
      gatekeeper: '守门人',
    };
    return textMap[type];
  };

  const handleAdd = () => {
    setEditingStakeholder(null);
    form.resetFields();
    setModalOpen(true);
  };

  const handleEdit = (stakeholder: DecisionMaker) => {
    setEditingStakeholder(stakeholder);
    form.setFieldsValue(stakeholder);
    setModalOpen(true);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      if (editingStakeholder) {
        // 更新
        const updated = stakeholders.map((s) =>
          s.id === editingStakeholder.id ? { ...s, ...values } : s
        );
        onUpdate(updated);
      } else {
        // 新增
        const newStakeholder: DecisionMaker = {
          id: `stakeholder-${Date.now()}`,
          ...values,
        };
        onUpdate([...stakeholders, newStakeholder]);
      }
      setModalOpen(false);
      form.resetFields();
    } catch (error) {
      // Validation failed
    }
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个决策人吗？',
      onOk: () => {
        onUpdate(stakeholders.filter((s) => s.id !== id));
      },
    });
  };

  // 检查是否有未搞定的关键决策者
  const hasUnresolvedKeyMan = stakeholders.some(
    (s) => s.type === 'decision_maker' && s.status !== 'positive'
  );

  return (
    <>
      <Card
        title="决策链图谱"
        extra={
          <Button type="primary" size="small" icon={<PlusOutlined />} onClick={handleAdd}>
            添加决策人
          </Button>
        }
      >
        {hasUnresolvedKeyMan && (
          <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded">
            <p className="text-sm text-orange-700 mb-0">
              <strong>系统提示：</strong>
              财务王总尚未搞定，建议申请宴请预算
            </p>
          </div>
        )}

        {stakeholders.length === 0 ? (
          <div className="text-center text-gray-400 py-8">
            <p>暂无决策链信息</p>
            <p className="text-sm mt-2">点击"添加决策人"开始构建决策链</p>
          </div>
        ) : (
          <div className="space-y-2">
            {stakeholders.map((stakeholder) => (
              <div
                key={stakeholder.id}
                className="p-3 border rounded hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold">{stakeholder.name}</span>
                      <Tag>{stakeholder.role}</Tag>
                      <Tag color={stakeholder.type === 'decision_maker' ? 'red' : 'blue'}>
                        {getTypeText(stakeholder.type)}
                      </Tag>
                      <Tag color={getStatusColor(stakeholder.status)}>
                        {getStatusText(stakeholder.status)}
                      </Tag>
                    </div>
                    {stakeholder.notes && (
                      <p className="text-sm text-gray-600 mb-0">{stakeholder.notes}</p>
                    )}
                  </div>
                  <Space>
                    <Button
                      type="link"
                      size="small"
                      icon={<EditOutlined />}
                      onClick={() => handleEdit(stakeholder)}
                    />
                    <Button
                      type="link"
                      size="small"
                      danger
                      icon={<DeleteOutlined />}
                      onClick={() => handleDelete(stakeholder.id)}
                    />
                  </Space>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Modal
        title={editingStakeholder ? '编辑决策人' : '添加决策人'}
        open={modalOpen}
        onOk={handleSave}
        onCancel={() => {
          setModalOpen(false);
          form.resetFields();
        }}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="姓名" rules={[{ required: true }]}>
            <Input placeholder="例如：王总" />
          </Form.Item>
          <Form.Item name="role" label="角色" rules={[{ required: true }]}>
            <Input placeholder="例如：财务总监" />
          </Form.Item>
          <Form.Item name="type" label="类型" rules={[{ required: true }]}>
            <Select placeholder="选择类型">
              <Option value="decision_maker">决策者 (Key Man)</Option>
              <Option value="influencer">影响者</Option>
              <Option value="gatekeeper">守门人</Option>
            </Select>
          </Form.Item>
          <Form.Item name="status" label="攻克状态">
            <Select placeholder="选择状态">
              <Option value="not_contacted">未接触</Option>
              <Option value="contacted">已接触</Option>
              <Option value="positive">积极</Option>
              <Option value="negative">消极</Option>
            </Select>
          </Form.Item>
          <Form.Item name="notes" label="备注">
            <Input.TextArea rows={3} placeholder="记录关键信息..." />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}

