import { useState } from 'react';
import { Card, Row, Col, Statistic, Table, Tag, message } from 'antd';
import { UserOutlined, TeamOutlined, DollarOutlined, RiseOutlined, WarningOutlined, SearchOutlined, BulbOutlined, CheckCircleOutlined, HeartOutlined } from '@ant-design/icons';
import AppLayout from '@/components/layout/AppLayout';
import HealthScoreWidget from '@/features/clients/components/HealthScoreWidget';
import CrossSellRecommendation from '@/features/clients/components/CrossSellRecommendation';
import TodayTasks from '@/features/dashboard/components/TodayTasks';
import FourStageFunnel from '@/features/dashboard/components/FourStageFunnel';
import type { HealthScore, CrossSellOpportunity, Task } from '@/types/business';

const mockHealthScore: HealthScore = {
  clientId: 'client-1',
  score: 75,
  rfmScore: {
    recency: 15,
    frequency: 8,
    monetary: 125000,
  },
  riskLevel: 'medium',
  lastUpdated: new Date().toISOString(),
};

const mockCrossSellOpportunities: CrossSellOpportunity[] = [
  {
    id: '1',
    clientId: 'client-1',
    title: '推荐海外仓换标服务',
    description: '该客户只走海运，但有FBA业务',
    recommendedService: '海外仓换标服务',
    reason: '分析客户业务盲点，发现FBA业务需求',
    priority: 'high',
  },
  {
    id: '2',
    clientId: 'client-2',
    title: '推荐空运服务',
    description: '客户目前仅使用海运，有紧急订单需求',
    recommendedService: '空运快线',
    reason: '历史订单显示有紧急发货需求',
    priority: 'medium',
  },
];

const mockAtRiskClients = [
  {
    id: '1',
    companyName: '测试公司1',
    lastInquiry: '30天前',
    riskLevel: 'high',
  },
  {
    id: '2',
    companyName: '测试公司2',
    lastInquiry: '25天前',
    riskLevel: 'medium',
  },
];

const mockTodayTasks: Task[] = [
  {
    id: 'task-1',
    title: '回访客户：测试公司1',
    type: 'follow_up',
    priority: 'urgent',
    dueDate: new Date().toISOString(),
    relatedId: 'client-1',
    relatedType: 'client',
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'task-2',
    title: '跟进报价：深圳-洛杉矶 40HQ',
    type: 'quotation',
    priority: 'high',
    dueDate: new Date().toISOString(),
    relatedId: 'opp-1',
    relatedType: 'opportunity',
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'task-3',
    title: '清洗线索：测试公司10',
    type: 'lead_qualification',
    priority: 'medium',
    dueDate: new Date().toISOString(),
    relatedId: 'lead-10',
    relatedType: 'lead',
    completed: false,
    createdAt: new Date().toISOString(),
  },
];

const funnelData = [
  {
    stage: 'prospecting' as const,
    name: '寻找',
    count: 156,
    target: 200,
    conversionRate: 100,
    color: '#ff6b35',
    icon: <SearchOutlined />,
    description: '雷达模式：扩充流量池，对接海关数据、展会名单',
  },
  {
    stage: 'interest' as const,
    name: '兴趣',
    count: 89,
    target: 120,
    conversionRate: 57.1,
    color: '#ff9f43',
    icon: <BulbOutlined />,
    description: '种草模式：精准画像与话术匹配，追踪客户阅读行为',
  },
  {
    stage: 'close' as const,
    name: '成交',
    count: 45,
    target: 60,
    conversionRate: 50.6,
    color: '#ff6b35',
    icon: <CheckCircleOutlined />,
    description: '逼单模式：报价策略与决策链管理',
  },
  {
    stage: 'retention' as const,
    name: '复购',
    count: 32,
    target: 40,
    conversionRate: 71.1,
    color: '#ff9f43',
    icon: <HeartOutlined />,
    description: '养鱼模式：流失预警与交叉销售推荐',
  },
];

export default function Dashboard() {
  const [healthScore] = useState<HealthScore>(mockHealthScore);
  const [crossSellOpportunities] = useState<CrossSellOpportunity[]>(mockCrossSellOpportunities);
  const [todayTasks, setTodayTasks] = useState<Task[]>(mockTodayTasks);

  const handleCrossSellAction = (opportunity: CrossSellOpportunity) => {
    message.info(`查看 ${opportunity.title} 详情`);
  };

  const handleTaskComplete = (taskId: string) => {
    setTodayTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, completed: true } : t)));
    message.success('任务已完成');
  };

  const columns = [
    {
      title: '公司名称',
      dataIndex: 'companyName',
      key: 'companyName',
    },
    {
      title: '最后询价',
      dataIndex: 'lastInquiry',
      key: 'lastInquiry',
    },
    {
      title: '风险等级',
      dataIndex: 'riskLevel',
      key: 'riskLevel',
      render: (riskLevel: string) => {
        const colorMap = {
          high: 'red',
          medium: 'orange',
          low: 'green',
        };
        return <Tag color={colorMap[riskLevel as keyof typeof colorMap]}>{riskLevel}</Tag>;
      },
    },
  ];

  return (
    <AppLayout>
      <div>
        <h1 className="text-2xl font-bold mb-6">销售工作台</h1>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="本月业绩"
                value={1250000}
                prefix={<DollarOutlined />}
                suffix="元"
                valueStyle={{ color: '#ff6b35' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="线索数量"
                value={156}
                prefix={<UserOutlined />}
                valueStyle={{ color: '#ff9f43' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="活跃客户"
                value={42}
                prefix={<TeamOutlined />}
                valueStyle={{ color: '#ff6b35' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="转化率"
                value={68.5}
                prefix={<RiseOutlined />}
                suffix="%"
                valueStyle={{ color: '#ff9f43' }}
              />
            </Card>
          </Col>
        </Row>

        <Row gutter={[16, 16]} className="mt-6 items-stretch">
          <Col xs={24} lg={8}>
            <FourStageFunnel data={funnelData} />
          </Col>
          <Col xs={24} lg={8}>
            <TodayTasks tasks={todayTasks} onComplete={handleTaskComplete} />
          </Col>
          <Col xs={24} lg={8}>
            <HealthScoreWidget healthScore={healthScore} />
          </Col>
        </Row>

        <Row gutter={[16, 16]} className="mt-6">
          <Col xs={24} lg={12}>
            <CrossSellRecommendation
              opportunities={crossSellOpportunities}
              onAction={handleCrossSellAction}
            />
          </Col>
          <Col xs={24} lg={12}>
            <Card title={<><WarningOutlined /> 流失预警</>}>
              <Table
                columns={columns}
                dataSource={mockAtRiskClients}
                rowKey="id"
                pagination={false}
              />
            </Card>
          </Col>
        </Row>
      </div>
    </AppLayout>
  );
}
