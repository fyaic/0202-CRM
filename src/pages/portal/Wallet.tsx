import { useState, useEffect } from 'react';
import { message, Row, Col, Card, Button, Space, Statistic, Table, Tabs, Tag, List, Avatar, Modal, Select, Input } from 'antd';
import { 
  DollarOutlined, CheckOutlined, FileTextOutlined, DownloadOutlined, 
  WalletOutlined, HistoryOutlined, CloudUploadOutlined, FilePdfOutlined, 
  ReadOutlined, SearchOutlined, FilterOutlined 
} from '@ant-design/icons';
import PortalLayout from '@/components/layout/PortalLayout';
import FloatingAssistant from '@/components/portal/FloatingAssistant';
import { usePortalStore } from '@/stores/portal';

// Mock Transactional Documents (BL, Invoice, PL)
const mockDocuments = [
  { id: '1', name: 'BL-2024-001.pdf', type: '提单', date: '2024-01-15', size: '2.3MB', orderNo: 'MSKU123456' },
  { id: '2', name: 'Invoice-2024-001.pdf', type: '发票', date: '2024-01-15', size: '1.1MB', orderNo: 'MSKU123456' },
  { id: '3', name: 'PL-2024-001.pdf', type: '装箱单', date: '2024-01-15', size: '856KB', orderNo: 'MSKU123456' },
  { id: '4', name: 'BL-2024-002.pdf', type: '提单', date: '2024-01-10', size: '2.1MB', orderNo: 'MAEU789012' },
  { id: '5', name: 'Invoice-2024-002.pdf', type: '发票', date: '2024-01-10', size: '1.0MB', orderNo: 'MAEU789012' },
];

// Mock Transactions
const mockTransactions = [
  { id: '1', type: '应付', amount: 50000, date: '2024-01-15', status: 'pending', orderNo: 'MSKU123456' },
  { id: '2', type: '已付', amount: 30000, date: '2024-01-10', status: 'paid', orderNo: 'MAEU789012' },
  { id: '3', type: '应付', amount: 45000, date: '2024-01-05', status: 'pending', orderNo: 'COSCO345678' },
  { id: '4', type: '已付', amount: 25000, date: '2024-01-01', status: 'paid', orderNo: 'HMM901234' },
];

// Mock Content Library Items (Available for selection by Sales)
const mockContentLibrary = [
  { id: '1', title: '最新船期表-2024Q1', type: 'Excel', size: '1.2MB', date: '2024-01-01', description: '包含美西、欧地航线' },
  { id: '2', title: '危险品运输SOP', type: 'PDF', size: '3.5MB', date: '2023-12-15', description: '2024年最新版操作规范' },
  { id: '3', title: '关税税率查询手册', type: 'PDF', size: '5.0MB', date: '2023-11-20', description: '常用HS Code税率表' },
  { id: '4', title: '保险理赔指南', type: 'PDF', size: '1.8MB', date: '2023-10-05', description: '货物受损理赔流程' },
];

export default function Wallet() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSoaModalOpen, setIsSoaModalOpen] = useState(false);
  const [docFilter, setDocFilter] = useState('all');
  const [searchText, setSearchText] = useState('');
  
  const { previewClientId, getClientConfig } = usePortalStore();
  const clientId = previewClientId || 'client-001'; // Default to mock client
  const config = getClientConfig(clientId);

  // Filter resources based on config
  const allowedResources = mockContentLibrary.filter(item => 
    config.allowedContentIds?.includes(item.id)
  );

  const handleReconcile = () => {
    setIsSoaModalOpen(true);
  };

  const handleConfirmSoa = () => {
    message.success('对账单已确认！我们会尽快安排开票。');
    setIsSoaModalOpen(false);
  };

  const handleDownload = (doc: any) => {
    message.success(`正在下载 ${doc.name || doc.title}`);
  };

  const handleUpload = () => {
    message.success('文件上传功能开发中');
  };

  const filteredDocuments = mockDocuments.filter(doc => {
    const matchesType = docFilter === 'all' || doc.type === docFilter;
    const matchesSearch = doc.name.toLowerCase().includes(searchText.toLowerCase()) || 
                          doc.orderNo.toLowerCase().includes(searchText.toLowerCase());
    return matchesType && matchesSearch;
  });

  const documentColumns = [
    {
      title: '文件名',
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: any) => (
        <div className="flex items-center gap-3">
          <Avatar 
            shape="square" 
            icon={<FilePdfOutlined />} 
            className={record.type === '提单' ? 'bg-blue-500' : record.type === '发票' ? 'bg-green-500' : 'bg-orange-500'} 
          />
          <div>
            <div className="font-semibold">{text}</div>
            <div className="text-xs text-gray-500">订单号: {record.orderNo}</div>
          </div>
        </div>
      ),
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => {
        const colorMap: Record<string, string> = {
          '提单': 'blue',
          '发票': 'green',
          '装箱单': 'orange',
        };
        return <Tag color={colorMap[type]}>{type}</Tag>;
      },
    },
    {
      title: '大小',
      dataIndex: 'size',
      key: 'size',
    },
    {
      title: '日期',
      dataIndex: 'date',
      key: 'date',
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: any) => (
        <Button type="link" icon={<DownloadOutlined />} onClick={() => handleDownload(record)}>
          下载
        </Button>
      ),
    },
  ];

  const transactionColumns = [
    {
      title: '订单号',
      dataIndex: 'orderNo',
      key: 'orderNo',
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => {
        const colorMap: Record<string, string> = {
          '应付': 'red',
          '已付': 'green',
        };
        return <Tag color={colorMap[type]}>{type}</Tag>;
      },
    },
    {
      title: '金额',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount: number) => <span className={amount > 0 ? 'text-red-500 font-medium' : 'text-green-500'}>¥{amount.toLocaleString()}</span>,
    },
    {
      title: '日期',
      dataIndex: 'date',
      key: 'date',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusMap: Record<string, { text: string; color: string }> = {
          'pending': { text: '待支付', color: 'orange' },
          'paid': { text: '已支付', color: 'green' },
        };
        const { text, color } = statusMap[status] || { text: status, color: 'default' };
        return <Tag color={color}>{text}</Tag>;
      },
    },
  ];

  const totalPayable = mockTransactions.filter(t => t.type === '应付').reduce((sum, t) => sum + t.amount, 0);
  const totalPaid = mockTransactions.filter(t => t.type === '已付').reduce((sum, t) => sum + t.amount, 0);
  const unpaidAmount = mockTransactions.filter(t => t.status === 'pending').reduce((sum, t) => sum + t.amount, 0);

  const getTypeTag = (type: string) => {
     const color = type === 'PDF' ? 'red' : type === 'Excel' ? 'green' : 'blue';
     return <Tag color={color}>{type}</Tag>;
  };

  return (
    <PortalLayout>
      <div className="relative">
        <h1 className="text-2xl font-bold mb-6">资金与文档</h1>

        {/* Financial Stats Cards */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} sm={8}>
            <Card hoverable className="border-t-4 border-t-orange-500">
              <Statistic
                title="本月应付"
                value={totalPayable}
                prefix={<DollarOutlined />}
                suffix="元"
                valueStyle={{ color: '#ff6b35', fontWeight: 'bold' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={8}>
            <Card hoverable className="border-t-4 border-t-green-500">
              <Statistic
                title="已付金额"
                value={totalPaid}
                prefix={<CheckOutlined />}
                suffix="元"
                valueStyle={{ color: '#52c41a', fontWeight: 'bold' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={8}>
            <Card hoverable className="border-t-4 border-t-red-500">
              <Statistic
                title="未销账金额"
                value={unpaidAmount}
                prefix={<WalletOutlined />}
                suffix="元"
                valueStyle={{ color: '#ff4d4f', fontWeight: 'bold' }}
              />
            </Card>
          </Col>
        </Row>

        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          type="card"
          items={[
            {
              key: 'dashboard',
              label: '对账与总览',
              children: (
                <>
                  <Card className="mb-6 bg-gradient-to-r from-orange-50 to-white border-orange-100" title="一键对账" extra={<FileTextOutlined className="text-orange-500" />}>
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                      <div className="flex-1">
                        <h3 className="text-lg font-medium text-gray-800 mb-2">2024年1月 对账单 (SOA)</h3>
                        <p className="text-gray-500 mb-4">
                          系统已自动汇总本月所有未销账订单。请点击下方按钮生成并确认对账单，确认后系统将自动发送发票至您的邮箱。
                        </p>
                        <Space>
                          <Button type="primary" size="large" icon={<FileTextOutlined />} onClick={handleReconcile} className="bg-orange-500 hover:bg-orange-600 border-none shadow-md">
                            生成对账单
                          </Button>
                          <Button size="large" icon={<HistoryOutlined />}>
                            历史对账记录
                          </Button>
                        </Space>
                      </div>
                      <div className="bg-white p-6 rounded-xl shadow-sm border border-orange-100 text-center min-w-[200px]">
                        <div className="text-sm text-gray-500 mb-1">本月待确认金额</div>
                        <div className="text-3xl font-bold text-orange-600">¥{unpaidAmount.toLocaleString()}</div>
                        <Tag color="orange" className="mt-2">待对账</Tag>
                      </div>
                    </div>
                  </Card>

                  <Card title="近期交易记录">
                    <Table
                      columns={transactionColumns}
                      dataSource={mockTransactions}
                      rowKey="id"
                      pagination={{ pageSize: 5 }}
                    />
                  </Card>
                </>
              ),
            },
            {
              key: 'documents',
              label: '文档云盘',
              children: (
                <Card 
                  title={
                    <div className="flex justify-between items-center">
                      <span>单据归档</span>
                      <Space>
                        <Input 
                          prefix={<SearchOutlined />} 
                          placeholder="搜索订单号/文件名" 
                          value={searchText}
                          onChange={e => setSearchText(e.target.value)}
                          style={{ width: 200 }} 
                        />
                        <Select 
                          defaultValue="all" 
                          value={docFilter}
                          onChange={setDocFilter}
                          style={{ width: 120 }}
                          options={[
                            { value: 'all', label: '全部类型' },
                            { value: '提单', label: '提单 (BL)' },
                            { value: '发票', label: '发票 (Inv)' },
                            { value: '装箱单', label: '装箱单 (PL)' },
                          ]} 
                        />
                      </Space>
                    </div>
                  }
                >
                  <Table
                    columns={documentColumns}
                    dataSource={filteredDocuments}
                    rowKey="id"
                    pagination={{ pageSize: 10 }}
                  />
                </Card>
              ),
            },
            {
              key: 'resources',
              label: '专属资料',
              children: (
                <Card title="为您精选的行业资料">
                  {allowedResources.length > 0 ? (
                    <List
                      itemLayout="horizontal"
                      dataSource={allowedResources}
                      renderItem={(item) => (
                        <List.Item
                          actions={[
                            <Button type="link" icon={<DownloadOutlined />} onClick={() => handleDownload(item)}>
                              下载
                            </Button>
                          ]}
                        >
                          <List.Item.Meta
                            avatar={<Avatar icon={<FilePdfOutlined />} style={{ backgroundColor: '#ff6b35' }} />}
                            title={
                              <Space>
                                <span>{item.title}</span>
                                {getTypeTag(item.type)}
                              </Space>
                            }
                            description={
                              <div>
                                <div className="mb-1">{item.description}</div>
                                <div className="text-xs text-gray-400">
                                  {item.date} • {item.size}
                                </div>
                              </div>
                            }
                          />
                        </List.Item>
                      )}
                    />
                  ) : (
                    <div className="text-center py-12 text-gray-400">
                      <ReadOutlined style={{ fontSize: 48, marginBottom: 16 }} />
                      <p>暂无专属资料，请联系您的客户经理配置</p>
                    </div>
                  )}
                </Card>
              ),
            },
          ]}
        />
        
        {/* Floating AI Assistant */}
        <FloatingAssistant />

        {/* SOA Confirmation Modal */}
        <Modal
          title="确认月度对账单 (SOA)"
          open={isSoaModalOpen}
          onOk={handleConfirmSoa}
          onCancel={() => setIsSoaModalOpen(false)}
          okText="确认无误"
          cancelText="有疑问，联系客服"
          width={700}
        >
          <div className="py-4">
            <div className="flex justify-between items-center mb-6 bg-gray-50 p-4 rounded-lg">
              <div>
                <div className="text-gray-500">对账周期</div>
                <div className="font-semibold">2024.01.01 - 2024.01.31</div>
              </div>
              <div className="text-right">
                <div className="text-gray-500">应付总额</div>
                <div className="text-2xl font-bold text-orange-600">¥{unpaidAmount.toLocaleString()}</div>
              </div>
            </div>

            <Table 
              size="small"
              dataSource={mockTransactions.filter(t => t.status === 'pending')}
              rowKey="id"
              pagination={false}
              columns={[
                { title: '订单号', dataIndex: 'orderNo' },
                { title: '费用日期', dataIndex: 'date' },
                { title: '金额', dataIndex: 'amount', render: (val) => `¥${val.toLocaleString()}` },
              ]}
            />
            
            <div className="mt-6 p-3 bg-blue-50 text-blue-700 rounded text-sm flex items-center gap-2">
              <CheckOutlined />
              <span>确认后，系统将自动生成正式发票并发送至您的注册邮箱：finance@client.com</span>
            </div>
          </div>
        </Modal>
      </div>
    </PortalLayout>
  );
}
