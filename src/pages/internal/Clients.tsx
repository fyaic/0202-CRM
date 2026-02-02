import { useState, useEffect } from 'react';
import { Row, Col, Card, message, Tabs, Button, Space, Input, Select, Tag, Avatar, List, Statistic, Progress, Badge } from 'antd';
import { SearchOutlined, PhoneOutlined, MailOutlined, PlusOutlined, StarOutlined, WarningOutlined, CheckCircleOutlined, ClockCircleOutlined } from '@ant-design/icons';
import AppLayout from '@/components/layout/AppLayout';
import ActivityTimeline, { type Activity } from '@/features/clients/components/ActivityTimeline';
import ClientProfileForm from '@/features/clients/components/ClientProfileForm';
import ReadingAlert, { type ReadingAlert as ReadingAlertType } from '@/features/clients/components/ReadingAlert';
import HealthScoreWidget from '@/features/clients/components/HealthScoreWidget';
import CrossSellRecommendation from '@/features/clients/components/CrossSellRecommendation';
import type { ClientProfile, DecisionMaker } from '@/api/modules/clients';
import type { HealthScore, CrossSellOpportunity } from '@/types/business';

const { Search } = Input;
const { Option } = Select;

interface Client extends ClientProfile {
  id: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  avatar?: string;
  tags: string[];
  healthScore: number;
  lastContact: string;
  totalOrders: number;
  totalValue: number;
}

const mockClients: Client[] = Array.from({ length: 20 }, (_, i) => ({
  id: `client-${i + 1}`,
  clientId: `client-${i + 1}`,
  companyName: `测试公司${i + 1}`,
  contactName: `联系人${i + 1}`,
  email: `contact${i + 1}@example.com`,
  phone: `1380000${String(i + 1).padStart(4, '0')}`,
  avatar: undefined,
  tags: i % 2 === 0 ? ['Amazon卖家', 'FBA业务'] : ['直客', '大客户'],
  healthScore: 60 + (i % 5) * 10,
  lastContact: new Date(Date.now() - i * 86400000 * 3).toISOString(),
  totalOrders: 5 + (i % 10),
  totalValue: (5 + (i % 10)) * 50000,
  mainRoutes: ['深圳-洛杉矶', '上海-纽约'],
  painPoints: ['清关延误', '成本高'],
  decisionChain: [],
}));

const mockActivities: Activity[] = [
  {
    id: '1',
    type: 'document',
    title: '发送《公司介绍》',
    description: '客户已阅读 3分钟',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    duration: 180,
    status: 'read',
  },
  {
    id: '2',
    type: 'document',
    title: '发送《案例集》',
    description: '客户已点击查看',
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    duration: 120,
    status: 'clicked',
  },
  {
    id: '3',
    type: 'email',
    title: '发送报价单',
    description: '客户正在查看报价单，已阅读 5分钟',
    timestamp: new Date(Date.now() - 1800000).toISOString(),
    duration: 300,
    status: 'read',
  },
];

const mockReadingAlerts: ReadingAlertType[] = [
  {
    id: 'alert-1',
    clientName: '测试公司1',
    contactName: '张总',
    documentName: '报价单-深圳洛杉矶40HQ',
    readingDuration: 180,
    timestamp: new Date().toISOString(),
    clientId: 'client-1',
  },
];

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
    clientId: 'client-1',
    title: '推荐空运服务',
    description: '客户目前仅使用海运，有紧急订单需求',
    recommendedService: '空运快线',
    reason: '历史订单显示有紧急发货需求',
    priority: 'medium',
  },
];

export default function Clients() {
  const [clients, setClients] = useState<Client[]>(mockClients);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [profile, setProfile] = useState<ClientProfile | null>(null);
  const [loading, setLoading] = useState(false);
  const [readingAlerts, setReadingAlerts] = useState<ReadingAlertType[]>(mockReadingAlerts);
  const [searchText, setSearchText] = useState('');
  const [filterTag, setFilterTag] = useState<string>('');

  const filteredClients = clients.filter((client) => {
    if (searchText && !client.companyName.toLowerCase().includes(searchText.toLowerCase()) && 
        !client.contactName.toLowerCase().includes(searchText.toLowerCase())) {
      return false;
    }
    if (filterTag && !client.tags.includes(filterTag)) return false;
    return true;
  });

  const handleSelectClient = (client: Client) => {
    setSelectedClient(client);
    setProfile({
      clientId: client.id,
      mainRoutes: client.mainRoutes,
      painPoints: client.painPoints,
      decisionChain: [],
    });
  };

  const handleSubmitProfile = async (values: Partial<ClientProfile>) => {
    setLoading(true);
    try {
      setProfile({ ...profile!, ...values });
      message.success('保存成功');
    } catch (error) {
      message.error('保存失败');
    } finally {
      setLoading(false);
    }
  };

  const handleCall = (alert: ReadingAlertType) => {
    message.info(`正在拨打 ${alert.contactName} 的电话...`);
  };

  const handleDismissAlert = (alertId: string) => {
    setReadingAlerts((prev) => prev.filter((a) => a.id !== alertId));
  };

  const getHealthColor = (score: number) => {
    if (score >= 80) return '#52c41a';
    if (score >= 60) return '#ff9f43';
    return '#ff4d4f';
  };

  const getRiskLevel = (score: number) => {
    if (score >= 80) return 'low';
    if (score >= 60) return 'medium';
    return 'high';
  };

  return (
    <AppLayout>
      <div>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">我的客户</h1>
          <Space>
            <Button type="primary" icon={<PlusOutlined />}>
              新建客户
            </Button>
          </Space>
        </div>

        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="客户总数"
                value={clients.length}
                prefix={<StarOutlined />}
                valueStyle={{ color: '#ff6b35' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="活跃客户"
                value={clients.filter(c => c.healthScore >= 60).length}
                prefix={<CheckCircleOutlined />}
                valueStyle={{ color: '#52c41a' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="预警客户"
                value={clients.filter(c => c.healthScore < 60).length}
                prefix={<WarningOutlined />}
                valueStyle={{ color: '#ff4d4f' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="总订单额"
                value={clients.reduce((sum, c) => sum + c.totalValue, 0)}
                prefix="$"
                valueStyle={{ color: '#ff9f43' }}
              />
            </Card>
          </Col>
        </Row>

        <Row gutter={[16, 16]}>
          <Col xs={24} lg={8}>
            <Card title="客户列表" className="h-full">
              <Space className="mb-4" style={{ width: '100%' }} direction="vertical">
                <Search
                  placeholder="搜索客户"
                  prefix={<SearchOutlined />}
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                />
                <Select
                  placeholder="选择标签"
                  value={filterTag}
                  onChange={setFilterTag}
                  allowClear
                  style={{ width: '100%' }}
                >
                  <Option value="Amazon卖家">Amazon卖家</Option>
                  <Option value="直客">直客</Option>
                  <Option value="大客户">大客户</Option>
                  <Option value="FBA业务">FBA业务</Option>
                </Select>
              </Space>
              <List
                dataSource={filteredClients}
                renderItem={(client) => (
                  <List.Item
                    key={client.id}
                    className={`cursor-pointer hover:bg-orange-50 rounded-lg p-2 ${selectedClient?.id === client.id ? 'bg-orange-50' : ''}`}
                    onClick={() => handleSelectClient(client)}
                  >
                    <List.Item.Meta
                      avatar={
                        <Avatar src={client.avatar} icon={<StarOutlined />} style={{ backgroundColor: '#ff6b35' }} />
                      }
                      title={
                        <div className="flex justify-between items-center">
                          <span className="font-semibold">{client.companyName}</span>
                          <Badge count={client.healthScore} style={{ backgroundColor: getHealthColor(client.healthScore) }} />
                        </div>
                      }
                      description={
                        <div>
                          <div className="text-sm text-gray-500">{client.contactName}</div>
                          <div className="flex gap-1 mt-1">
                            {client.tags.slice(0, 2).map((tag) => (
                              <Tag key={tag} color="orange" className="text-xs">
                                {tag}
                              </Tag>
                            ))}
                          </div>
                        </div>
                      }
                    />
                  </List.Item>
                )}
              />
            </Card>
          </Col>

          <Col xs={24} lg={16}>
            {selectedClient ? (
              <>
                <ReadingAlert 
                  alerts={readingAlerts.filter(a => a.clientId === selectedClient.id)} 
                  onCall={handleCall} 
                  onDismiss={handleDismissAlert} 
                />

                <Card className="mb-4">
                  <Row gutter={[16, 16]}>
                    <Col xs={24} sm={8}>
                      <div className="text-center">
                        <Avatar size={80} src={selectedClient.avatar} icon={<StarOutlined />} style={{ backgroundColor: '#ff6b35' }} />
                        <div className="mt-2 font-bold text-lg">{selectedClient.companyName}</div>
                        <div className="text-gray-500">{selectedClient.contactName}</div>
                      </div>
                    </Col>
                    <Col xs={24} sm={16}>
                      <Space direction="vertical" className="w-full">
                        <div className="flex items-center gap-2">
                          <PhoneOutlined className="text-orange-500" />
                          <span>{selectedClient.phone}</span>
                          <Button type="link" size="small">拨打</Button>
                        </div>
                        <div className="flex items-center gap-2">
                          <MailOutlined className="text-orange-500" />
                          <span>{selectedClient.email}</span>
                          <Button type="link" size="small">发送</Button>
                        </div>
                        <div className="flex items-center gap-2">
                          <ClockCircleOutlined className="text-orange-500" />
                          <span>最后联系: {new Date(selectedClient.lastContact).toLocaleDateString()}</span>
                        </div>
                      </Space>
                    </Col>
                  </Row>
                </Card>

                <Tabs
                  items={[
                    {
                      key: 'overview',
                      label: '客户全景',
                      children: (
                        <Row gutter={[16, 16]}>
                          <Col xs={24}>
                            <HealthScoreWidget healthScore={mockHealthScore} />
                          </Col>
                          <Col xs={24}>
                            <CrossSellRecommendation
                              opportunities={mockCrossSellOpportunities}
                              onAction={(opp) => message.info(`查看 ${opp.title} 详情`)}
                            />
                          </Col>
                          <Col xs={24}>
                            <Card title="业务数据">
                              <Row gutter={[16, 16]}>
                                <Col xs={12} sm={6}>
                                  <Statistic
                                    title="总订单数"
                                    value={selectedClient.totalOrders}
                                    valueStyle={{ color: '#ff6b35' }}
                                  />
                                </Col>
                                <Col xs={12} sm={6}>
                                  <Statistic
                                    title="总订单额"
                                    value={selectedClient.totalValue}
                                    prefix="$"
                                    valueStyle={{ color: '#ff9f43' }}
                                  />
                                </Col>
                                <Col xs={12} sm={6}>
                                  <Statistic
                                    title="平均客单价"
                                    value={Math.round(selectedClient.totalValue / selectedClient.totalOrders)}
                                    prefix="$"
                                    valueStyle={{ color: '#ff6b35' }}
                                  />
                                </Col>
                                <Col xs={12} sm={6}>
                                  <Statistic
                                    title="风险等级"
                                    value={getRiskLevel(selectedClient.healthScore)}
                                    valueStyle={{ color: getHealthColor(selectedClient.healthScore) }}
                                  />
                                </Col>
                              </Row>
                            </Card>
                          </Col>
                        </Row>
                      ),
                    },
                    {
                      key: 'engagement',
                      label: '互动追踪',
                      children: (
                        <ActivityTimeline activities={mockActivities} />
                      ),
                    },
                    {
                      key: 'profile',
                      label: '客户画像',
                      children: (
                        <ClientProfileForm
                          profile={profile || undefined}
                          onSubmit={handleSubmitProfile}
                          loading={loading}
                        />
                      ),
                    },
                  ]}
                />
              </>
            ) : (
              <Card className="h-full flex items-center justify-center">
                <div className="text-center text-gray-400">
                  <StarOutlined style={{ fontSize: 48, marginBottom: 16 }} />
                  <div>请选择一个客户查看详情</div>
                </div>
              </Card>
            )}
          </Col>
        </Row>
      </div>
    </AppLayout>
  );
}
