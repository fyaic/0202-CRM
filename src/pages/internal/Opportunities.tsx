import { useState, useEffect } from 'react';
import { Row, Col, Card, message, Tabs, Button, Space, Statistic, Progress, Tag } from 'antd';
import { PlusOutlined, ThunderboltOutlined, DollarOutlined, TeamOutlined, RiseOutlined } from '@ant-design/icons';
import AppLayout from '@/components/layout/AppLayout';
import KanbanBoard from '@/features/opportunities/components/KanbanBoard';
import QuotationCalculator from '@/features/opportunities/components/QuotationCalculator';
import StakeholderMap from '@/features/opportunities/components/StakeholderMap';
import PriceReferencePanel from '@/features/opportunities/components/PriceReferencePanel';
import ContentLibrary from '@/features/opportunities/components/ContentLibrary';
import type { Opportunity } from '@/api/modules/opportunities';
import type { DecisionMaker } from '@/api/modules/clients';
import type { ContentMaterial } from '@/features/opportunities/components/ContentLibrary';

const generateMockOpportunities = (): Opportunity[] => {
  const stages: Opportunity['stage'][] = ['prospecting', 'interest', 'close', 'retention'];
  return Array.from({ length: 12 }, (_, i) => ({
    id: `opp-${i + 1}`,
    clientId: `client-${i % 5}`,
    title: `深圳-洛杉矶 40HQ - 测试公司${i % 5}`,
    stage: stages[i % stages.length],
    value: (i + 1) * 50000,
    probability: 20 + (i % 4) * 20,
    status: 'open' as const,
    createdAt: new Date(Date.now() - i * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - i * 86400000).toISOString(),
  }));
};

const mockStakeholders: DecisionMaker[] = [
  {
    id: 'stakeholder-1',
    name: '王总',
    role: '财务总监',
    type: 'decision_maker',
    status: 'contacted',
    notes: '对价格敏感，需要详细成本分析',
  },
  {
    id: 'stakeholder-2',
    name: '李经理',
    role: '物流经理',
    type: 'influencer',
    status: 'contacted',
    notes: '支持我司服务',
  },
  {
    id: 'stakeholder-3',
    name: '张助理',
    role: '采购助理',
    type: 'gatekeeper',
    status: 'not_contacted',
    notes: '负责初步沟通',
  },
];

const mockContentMaterials: ContentMaterial[] = [
  {
    id: 'material-1',
    title: '清关避坑指南',
    type: 'guide',
    description: '详细说明常见清关问题和解决方案',
    sendCount: 15,
  },
  {
    id: 'material-2',
    title: '成功案例集',
    type: 'case',
    description: '展示我司服务的成功案例和客户评价',
    sendCount: 8,
  },
  {
    id: 'material-3',
    title: '公司介绍宣传册',
    type: 'brochure',
    description: '公司实力、服务范围、优势介绍',
    sendCount: 20,
  },
  {
    id: 'material-4',
    title: 'FBA物流解决方案',
    type: 'solution',
    description: '针对亚马逊卖家的专属物流方案',
    sendCount: 12,
  },
];

export default function Opportunities() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [stakeholders, setStakeholders] = useState<DecisionMaker[]>(mockStakeholders);
  const [selectedRoute, setSelectedRoute] = useState<string>('深圳-洛杉矶');
  const [selectedContainerType, setSelectedContainerType] = useState<string>('40HQ');

  useEffect(() => {
    loadOpportunities();
  }, []);

  const loadOpportunities = async () => {
    try {
      const mockOpps = generateMockOpportunities();
      setOpportunities(mockOpps);
    } catch (error) {
      message.error('加载商机失败');
    }
  };

  const handleUpdateStage = async (id: string, stage: Opportunity['stage']) => {
    try {
      setOpportunities((prev) =>
        prev.map((opp) => (opp.id === id ? { ...opp, stage, updatedAt: new Date().toISOString() } : opp))
      );
    } catch (error) {
      message.error('更新失败');
    }
  };

  const handleUpdate = async (id: string, data: Partial<Opportunity>) => {
    try {
      setOpportunities((prev) =>
        prev.map((opp) => (opp.id === id ? { ...opp, ...data, updatedAt: new Date().toISOString() } : opp))
      );
    } catch (error) {
      message.error('更新失败');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      setOpportunities((prev) => prev.filter((opp) => opp.id !== id));
      message.success('删除成功');
    } catch (error) {
      message.error('删除失败');
    }
  };

  const handleQuotationSubmit = (data: any) => {
    message.success('报价单已生成');
    setSelectedRoute(data.route);
    setSelectedContainerType(data.containerType);
  };

  const handleSendContent = (material: ContentMaterial) => {
    message.success(`已发送《${material.title}》给客户`);
  };

  const totalValue = opportunities.reduce((sum, opp) => sum + opp.value, 0);
  const avgProbability = opportunities.length > 0 
    ? opportunities.reduce((sum, opp) => sum + opp.probability, 0) / opportunities.length 
    : 0;
  const closeCount = opportunities.filter(opp => opp.stage === 'close').length;
  const wonCount = opportunities.filter(opp => opp.stage === 'retention').length;

  return (
    <AppLayout>
      <div>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">商机漏斗</h1>
          <Space>
            <Button type="primary" icon={<PlusOutlined />}>
              新建商机
            </Button>
          </Space>
        </div>

        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="商机总额"
                value={totalValue}
                prefix={<DollarOutlined />}
                suffix="元"
                valueStyle={{ color: '#ff6b35' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="平均赢单率"
                value={avgProbability}
                prefix={<RiseOutlined />}
                suffix="%"
                valueStyle={{ color: '#ff9f43' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="逼单中"
                value={closeCount}
                prefix={<ThunderboltOutlined />}
                valueStyle={{ color: '#ff6b35' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="已成交"
                value={wonCount}
                prefix={<TeamOutlined />}
                valueStyle={{ color: '#52c41a' }}
              />
            </Card>
          </Col>
        </Row>

        <Tabs
          items={[
            {
              key: 'kanban',
              label: '商机看板',
              children: (
                <Card>
                  <KanbanBoard
                    opportunities={opportunities}
                    onUpdateStage={handleUpdateStage}
                    onUpdate={handleUpdate}
                    onDelete={handleDelete}
                  />
                </Card>
              ),
            },
            {
              key: 'quotation',
              label: '报价策略',
              children: (
                <Row gutter={16}>
                  <Col xs={24} lg={14}>
                    <QuotationCalculator onSubmit={handleQuotationSubmit} />
                  </Col>
                  <Col xs={24} lg={10}>
                    <div className="space-y-4">
                      <PriceReferencePanel
                        route={selectedRoute}
                        containerType={selectedContainerType}
                      />
                      <StakeholderMap
                        stakeholders={stakeholders}
                        onUpdate={setStakeholders}
                      />
                    </div>
                  </Col>
                </Row>
              ),
            },
            {
              key: 'content',
              label: '内容军火库',
              children: (
                <ContentLibrary
                  materials={mockContentMaterials}
                  onSend={handleSendContent}
                />
              ),
            },
          ]}
        />
      </div>
    </AppLayout>
  );
}
