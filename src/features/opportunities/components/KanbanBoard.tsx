import { useState } from 'react';
import { Card, Badge, Button, Dropdown, Modal, Form, Input, InputNumber, Row, Col, Tag, Collapse } from 'antd';
import { PlusOutlined, MoreOutlined, EditOutlined, DeleteOutlined, ArrowDownOutlined, CaretRightOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import type { Opportunity } from '@/api/modules/opportunities';
import { STAGES } from '@/lib/constants';

const { Panel } = Collapse;
const { TextArea } = Input;

interface KanbanBoardProps {
  opportunities: Opportunity[];
  onUpdateStage: (id: string, stage: Opportunity['stage']) => void;
  onUpdate: (id: string, data: Partial<Opportunity>) => void;
  onDelete: (id: string) => void;
}

interface KanbanStageSectionProps {
  stage: typeof STAGES[number];
  opportunities: Opportunity[];
  onUpdateStage: (id: string, stage: Opportunity['stage']) => void;
  onUpdate: (id: string, data: Partial<Opportunity>) => void;
  onDelete: (id: string) => void;
  isLast: boolean;
}

function KanbanStageSection({ stage, opportunities, onUpdateStage, onUpdate, onDelete, isLast }: KanbanStageSectionProps) {
  const [editingOpportunity, setEditingOpportunity] = useState<Opportunity | null>(null);
  const [form] = Form.useForm();

  const handleEdit = (opportunity: Opportunity) => {
    setEditingOpportunity(opportunity);
    form.setFieldsValue(opportunity);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      if (editingOpportunity) {
        onUpdate(editingOpportunity.id, values);
        setEditingOpportunity(null);
        form.resetFields();
      }
    } catch (error) {
      // Validation failed
    }
  };

  const getMenuItems = (opportunity: Opportunity): MenuProps['items'] => [
    {
      key: 'edit',
      icon: <EditOutlined />,
      label: '编辑',
      onClick: () => handleEdit(opportunity),
    },
    ...STAGES.filter((s) => s.value !== stage.value).map((s) => ({
      key: `move-${s.value}`,
      label: `移动到${s.label}`,
      onClick: () => onUpdateStage(opportunity.id, s.value),
    })),
    {
      type: 'divider' as const,
    },
    {
      key: 'delete',
      icon: <DeleteOutlined />,
      label: '删除',
      danger: true,
      onClick: () => {
        Modal.confirm({
          title: '确认删除',
          content: '确定要删除这个商机吗？',
          onOk: () => onDelete(opportunity.id),
        });
      },
    },
  ];

  return (
    <div className="w-full">
      <div 
        className="mb-4 p-4 rounded-lg border-l-4 bg-white shadow-sm"
        style={{ borderLeftColor: stage.color }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-bold m-0" style={{ color: stage.color }}>{stage.label}</h3>
            <Tag color={stage.color}>{opportunities.length}</Tag>
            <span className="text-gray-400 text-sm">
              总金额: ¥{opportunities.reduce((sum, op) => sum + (op.value || 0), 0).toLocaleString()}
            </span>
          </div>
          <Button
            type="primary"
            ghost
            icon={<PlusOutlined />}
            size="small"
            onClick={() => {
              const newOpp: Opportunity = {
                id: `new-${Date.now()}`,
                clientId: '',
                title: '新商机',
                stage: stage.value,
                status: 'open',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
              };
              handleEdit(newOpp);
            }}
          >
            新建
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {opportunities.map((opportunity) => (
            <Card
              key={opportunity.id}
              size="small"
              className="hover:shadow-md transition-all cursor-pointer border-gray-200"
              extra={
                <Dropdown menu={{ items: getMenuItems(opportunity) }} trigger={['click']}>
                  <Button type="text" icon={<MoreOutlined />} className="text-gray-400" />
                </Dropdown>
              }
              onClick={(e) => {
                 // Prevent triggering edit when clicking dropdown
                 if ((e.target as HTMLElement).closest('.ant-dropdown-trigger')) return;
                 handleEdit(opportunity);
              }}
            >
              <div>
                <div className="font-semibold mb-2 line-clamp-1" title={opportunity.title}>{opportunity.title}</div>
                <div className="space-y-1">
                  {opportunity.value && (
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>金额:</span>
                      <span className="font-medium">¥{opportunity.value.toLocaleString()}</span>
                    </div>
                  )}
                  {opportunity.probability && (
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>赢单率:</span>
                      <span 
                        className="font-medium"
                        style={{ color: opportunity.probability > 50 ? '#52c41a' : '#faad14' }}
                      >
                        {opportunity.probability}%
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
          {opportunities.length === 0 && (
            <div className="col-span-full text-center py-8 bg-gray-50 rounded border border-dashed border-gray-200 text-gray-400">
              暂无商机
            </div>
          )}
        </div>
      </div>

      {!isLast && (
        <div className="flex justify-center mb-4">
          <div className="bg-gray-100 p-2 rounded-full text-gray-400">
            <ArrowDownOutlined />
          </div>
        </div>
      )}

      <Modal
        title="编辑商机"
        open={!!editingOpportunity}
        onOk={handleSave}
        onCancel={() => {
          setEditingOpportunity(null);
          form.resetFields();
        }}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="title" label="标题" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="value" label="金额">
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="probability" label="概率 (%)">
            <InputNumber min={0} max={100} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="expectedCloseDate" label="预计成交日期">
            <Input type="date" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default function KanbanBoard({ opportunities, onUpdateStage, onUpdate, onDelete }: KanbanBoardProps) {
  const opportunitiesByStage = STAGES.map((stage) => ({
    stage,
    opportunities: opportunities.filter((opp) => opp.stage === stage.value),
  }));

  return (
    <div className="flex flex-col gap-2 p-4 bg-gray-50 rounded-lg">
      {opportunitiesByStage.map(({ stage, opportunities }, index) => (
        <KanbanStageSection
          key={stage.value}
          stage={stage}
          opportunities={opportunities}
          onUpdateStage={onUpdateStage}
          onUpdate={onUpdate}
          onDelete={onDelete}
          isLast={index === STAGES.length - 1}
        />
      ))}
    </div>
  );
}
