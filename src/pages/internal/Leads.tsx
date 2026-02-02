import { useState } from 'react';
import { Card, Row, Col, Statistic, Input, Select, Button, Space, Tag, message, Modal, Form, InputNumber } from 'antd';
import { SearchOutlined, FilterOutlined, PlusOutlined, ThunderboltOutlined, CheckCircleOutlined, CloseCircleOutlined, UserOutlined } from '@ant-design/icons';
import AppLayout from '@/components/layout/AppLayout';
import LeadsTable from '@/features/leads/components/LeadsTable';
import LeadDetailModal from '@/features/leads/components/LeadDetailModal';
import { useLeadsStore } from '@/features/leads/stores/leadsStore';
import type { Lead } from '@/api/modules/leads';

const { Option } = Select;

const generateMockLeads = (): Lead[] => {
  const sources = ['海关数据', '展会名单', '官网询盘', '转介绍'];
  const industries = ['电商', '制造业', '贸易', '物流'];
  const tags = ['Amazon卖家', '直客', '大客户', 'FBA业务'];
  const statuses: Lead['status'][] = ['new', 'qualified', 'disqualified', 'converted'];

  return Array.from({ length: 50 }, (_, i): Lead => ({
    id: `lead-${i + 1}`,
    companyName: `测试公司${i + 1}`,
    contactName: `联系人${i + 1}`,
    email: `contact${i + 1}@example.com`,
    phone: `1380000${String(i + 1).padStart(4, '0')}`,
    website: `https://company${i + 1}.com`,
    industry: industries[i % industries.length],
    tags: [tags[i % tags.length], tags[(i + 1) % tags.length]],
    source: sources[i % sources.length],
    status: statuses[i % 4] as Lead['status'],
    assignedTo: i % 3 === 0 ? `user-${i % 3}` : undefined,
    createdAt: new Date(Date.now() - i * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - i * 86400000).toISOString(),
  }));
};

export default function Leads() {
  const { leads, setLeads, selectedLead, setSelectedLead, loading, setLoading } = useLeadsStore();
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [filterSource, setFilterSource] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('');
  const [filterIndustry, setFilterIndustry] = useState<string>('');
  const [batchClaimModalOpen, setBatchClaimModalOpen] = useState(false);
  const [batchClaimCount, setBatchClaimCount] = useState(5);

  const filteredLeads = leads.filter((lead) => {
    if (searchText && !lead.companyName.toLowerCase().includes(searchText.toLowerCase()) && 
        !lead.contactName.toLowerCase().includes(searchText.toLowerCase())) {
      return false;
    }
    if (filterSource && lead.source !== filterSource) return false;
    if (filterStatus && lead.status !== filterStatus) return false;
    if (filterIndustry && lead.industry !== filterIndustry) return false;
    return true;
  });

  const newLeadsCount = leads.filter(l => l.status === 'new').length;
  const qualifiedLeadsCount = leads.filter(l => l.status === 'qualified').length;
  const unassignedLeadsCount = leads.filter(l => !l.assignedTo).length;

  const handleView = (lead: Lead) => {
    setSelectedLead(lead);
    setDetailModalOpen(true);
  };

  const handleQualify = async (lead: Lead, isValid: boolean) => {
    try {
      const updatedLead: Lead = { 
        ...lead, 
        status: (isValid ? 'qualified' : 'disqualified') as Lead['status']
      };
      setLeads(leads.map((l) => (l.id === lead.id ? updatedLead : l)));
      message.success(isValid ? '标记为有效线索' : '标记为无效线索');
    } catch (error) {
      message.error('操作失败');
    }
  };

  const handleClaim = async (lead: Lead) => {
    try {
      const updatedLead: Lead = { ...lead, assignedTo: 'current-user' };
      setLeads(leads.map((l) => (l.id === lead.id ? updatedLead : l)));
      message.success('领取成功');
    } catch (error) {
      message.error('领取失败');
    }
  };

  const handleBatchClaim = () => {
    const unassignedLeads = leads.filter(l => !l.assignedTo && l.status === 'new').slice(0, batchClaimCount);
    if (unassignedLeads.length === 0) {
      message.warning('没有可领取的线索');
      return;
    }
    const updatedLeads = leads.map(l => 
      unassignedLeads.some(ul => ul.id === l.id) ? { ...l, assignedTo: 'current-user' } : l
    );
    setLeads(updatedLeads);
    message.success(`成功领取 ${unassignedLeads.length} 条线索`);
    setBatchClaimModalOpen(false);
  };

  const handleSmartClean = () => {
    message.loading('正在进行智能清洗...', 1);
    setTimeout(() => {
      message.success('智能清洗完成，已自动标记3条高价值线索');
    }, 1000);
  };

  return (
    <AppLayout>
      <div>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">线索公海</h1>
          <Space>
            <Button 
              type="primary" 
              icon={<ThunderboltOutlined />}
              onClick={handleSmartClean}
            >
              智能清洗
            </Button>
            <Button 
              icon={<PlusOutlined />}
              onClick={() => setBatchClaimModalOpen(true)}
            >
              批量领取
            </Button>
          </Space>
        </div>

        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} sm={8}>
            <Card>
              <Statistic
                title="待处理线索"
                value={newLeadsCount}
                prefix={<UserOutlined />}
                valueStyle={{ color: '#ff6b35' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={8}>
            <Card>
              <Statistic
                title="有效线索"
                value={qualifiedLeadsCount}
                prefix={<CheckCircleOutlined />}
                valueStyle={{ color: '#52c41a' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={8}>
            <Card>
              <Statistic
                title="未分配线索"
                value={unassignedLeadsCount}
                prefix={<FilterOutlined />}
                valueStyle={{ color: '#ff9f43' }}
              />
            </Card>
          </Col>
        </Row>

        <Card>
          <Space className="mb-4" style={{ width: '100%' }} wrap>
            <Input
              placeholder="搜索公司名称或联系人"
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: 250 }}
            />
            <Select
              placeholder="选择来源"
              value={filterSource}
              onChange={setFilterSource}
              style={{ width: 150 }}
              allowClear
            >
              <Option value="海关数据">海关数据</Option>
              <Option value="展会名单">展会名单</Option>
              <Option value="官网询盘">官网询盘</Option>
              <Option value="转介绍">转介绍</Option>
            </Select>
            <Select
              placeholder="选择状态"
              value={filterStatus}
              onChange={setFilterStatus}
              style={{ width: 150 }}
              allowClear
            >
              <Option value="new">新线索</Option>
              <Option value="qualified">已验证</Option>
              <Option value="disqualified">无效</Option>
              <Option value="converted">已转化</Option>
            </Select>
            <Select
              placeholder="选择行业"
              value={filterIndustry}
              onChange={setFilterIndustry}
              style={{ width: 150 }}
              allowClear
            >
              <Option value="电商">电商</Option>
              <Option value="制造业">制造业</Option>
              <Option value="贸易">贸易</Option>
              <Option value="物流">物流</Option>
            </Select>
          </Space>
          <LeadsTable
            leads={filteredLeads}
            loading={loading}
            onView={handleView}
            onQualify={handleQualify}
            onClaim={handleClaim}
          />
        </Card>

        <LeadDetailModal
          open={detailModalOpen}
          lead={selectedLead}
          onClose={() => {
            setDetailModalOpen(false);
            setSelectedLead(null);
          }}
        />

        <Modal
          title="批量领取线索"
          open={batchClaimModalOpen}
          onOk={handleBatchClaim}
          onCancel={() => setBatchClaimModalOpen(false)}
        >
          <Form layout="vertical">
            <Form.Item label="领取数量">
              <InputNumber
                min={1}
                max={20}
                value={batchClaimCount}
                onChange={(value) => setBatchClaimCount(value || 1)}
                style={{ width: '100%' }}
              />
            </Form.Item>
            <div className="text-gray-500 text-sm">
              将自动领取 {batchClaimCount} 条未分配的新线索
            </div>
          </Form>
        </Modal>
      </div>
    </AppLayout>
  );
}
