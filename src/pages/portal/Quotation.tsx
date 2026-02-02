import { useState, useEffect } from 'react';
import { Row, Col, message, Tabs, Card, Button, Space, Statistic, Tag, Progress, Modal, Form, Input, InputNumber } from 'antd';
import { SendOutlined, PlusOutlined, DollarOutlined, ClockCircleOutlined, CheckCircleOutlined, FileTextOutlined, ThunderboltOutlined } from '@ant-design/icons';
import PortalLayout from '@/components/layout/PortalLayout';
import QuotationForm from '@/features/portal/components/QuotationForm';
import QuotationList from '@/features/portal/components/QuotationList';
import ComparisonTable from '@/features/portal/components/ComparisonTable';
import type { PortalQuotation, QuotationItem } from '@/api/modules/portal';

const { TextArea } = Input;

const generateMockQuotations = (): PortalQuotation[] => {
  return Array.from({ length: 5 }, (_, i) => ({
    id: `quote-${i + 1}`,
    route: i % 2 === 0 ? '深圳-洛杉矶' : '上海-纽约',
    containerType: '40HQ',
    quantity: i + 1,
    requestDate: new Date(Date.now() - i * 86400000).toISOString(),
    status: (['pending', 'quoted', 'accepted'] as const)[i % 3],
    quotes: i > 0 ? [
      {
        id: `quote-item-${i}-1`,
        supplier: '我司',
        price: 5000 + i * 100,
        currency: 'CNY',
        isOurCompany: true,
      },
    ] : [],
  }));
};

export default function Quotation() {
  const [quotations, setQuotations] = useState<PortalQuotation[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedQuotationId, setSelectedQuotationId] = useState<string | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    loadQuotations();
  }, []);

  const loadQuotations = async () => {
    try {
      const mockQuotations = generateMockQuotations();
      setQuotations(mockQuotations);
    } catch (error) {
      message.error('加载询价列表失败');
    }
  };

  const handleSubmitQuotation = async (data: any) => {
    try {
      const newQuotation: PortalQuotation = {
        id: `quote-${Date.now()}`,
        ...data,
        requestDate: new Date().toISOString(),
        status: 'pending',
        quotes: [],
      };
      setQuotations([newQuotation, ...quotations]);
      message.success('询价请求已发送');
    } catch (error) {
      message.error('发送询价失败');
    }
  };

  const handleAddCompetitorQuote = async (values: any) => {
    try {
      if (!selectedQuotationId) return;

      const competitorQuote: QuotationItem = {
        id: `competitor-${Date.now()}`,
        supplier: values.supplier || '',
        price: values.price || 0,
        currency: values.currency || 'CNY',
        isOurCompany: false,
        ...values,
      };
      setQuotations((prev) =>
        prev.map((q) =>
          q.id === selectedQuotationId
            ? { ...q, quotes: [...(q.quotes || []), competitorQuote] }
            : q
        )
      );
      message.success('竞对报价已添加');
      setModalOpen(false);
      form.resetFields();
      setSelectedQuotationId(null);
    } catch (error) {
      message.error('添加失败');
    }
  };

  const openAddModal = (quotationId: string) => {
    setSelectedQuotationId(quotationId);
    setModalOpen(true);
  };

  const selectedQuotation = quotations.find((q) => q.quotes && q.quotes.length > 0);
  const pendingCount = quotations.filter(q => q.status === 'pending').length;
  const quotedCount = quotations.filter(q => q.status === 'quoted').length;
  const acceptedCount = quotations.filter(q => q.status === 'accepted').length;

  return (
    <PortalLayout>
      <div>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">询价与比价</h1>
          <Button type="primary" icon={<PlusOutlined />}>
            新建询价
          </Button>
        </div>

        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} sm={8}>
            <Card>
              <Statistic
                title="待报价"
                value={pendingCount}
                prefix={<ClockCircleOutlined />}
                valueStyle={{ color: '#ff9f43' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={8}>
            <Card>
              <Statistic
                title="已报价"
                value={quotedCount}
                prefix={<DollarOutlined />}
                valueStyle={{ color: '#ff6b35' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={8}>
            <Card>
              <Statistic
                title="已成交"
                value={acceptedCount}
                prefix={<CheckCircleOutlined />}
                valueStyle={{ color: '#52c41a' }}
              />
            </Card>
          </Col>
        </Row>

        <Card className="mb-6" style={{ backgroundColor: '#fff5f0', borderColor: '#ff6b35' }}>
          <div className="flex items-start gap-3">
            <ThunderboltOutlined className="text-2xl text-orange-500" />
            <div>
              <div className="font-semibold text-orange-700 mb-1">影子账本功能</div>
              <div className="text-sm text-orange-600">
                录入其他供应商的报价，系统自动生成比价表，方便您向上级汇报。同时帮助我们了解市场真实底价。
              </div>
            </div>
          </div>
        </Card>

        <Tabs
          items={[
            {
              key: 'request',
              label: '一键询价',
              children: (
                <Row gutter={[16, 16]}>
                  <Col xs={24} lg={8}>
                    <QuotationForm onSubmit={handleSubmitQuotation} />
                  </Col>
                  <Col xs={24} lg={16}>
                    <QuotationList
                      quotations={quotations}
                      onAddCompetitorQuoteClick={(id) => openAddModal(id)}
                    />
                  </Col>
                </Row>
              ),
            },
            {
              key: 'comparison',
              label: '比价表',
              children: selectedQuotation ? (
                <ComparisonTable
                  quotations={selectedQuotation.quotes || []}
                  route={selectedQuotation.route}
                  containerType={selectedQuotation.containerType}
                  onAddCompetitor={() => openAddModal(selectedQuotation.id)}
                />
              ) : (
                <Card className="text-center py-12">
                  <FileTextOutlined className="text-6xl text-gray-300 mb-4" />
                  <p className="text-gray-400">暂无比价数据</p>
                  <p className="text-sm text-gray-500 mt-2">请先添加询价和竞对报价</p>
                </Card>
              ),
            },
          ]}
        />
      </div>

      <Modal
        title="添加竞对报价（影子账本）"
        open={modalOpen}
        onOk={() => form.submit()}
        onCancel={() => {
          setModalOpen(false);
          form.resetFields();
          setSelectedQuotationId(null);
        }}
      >
        <Form form={form} layout="vertical" onFinish={handleAddCompetitorQuote}>
          <Form.Item name="supplier" label="供应商名称" rules={[{ required: true }]}>
            <Input placeholder="例如：马士基直客" />
          </Form.Item>
          <Form.Item name="price" label="报价" rules={[{ required: true }]}>
            <InputNumber prefix="¥" style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="currency" label="币种">
            <Input defaultValue="CNY" />
          </Form.Item>
          <Form.Item name="validUntil" label="有效期">
            <Input type="date" />
          </Form.Item>
          <Form.Item name="notes" label="备注">
            <TextArea rows={3} />
          </Form.Item>
        </Form>
      </Modal>
    </PortalLayout>
  );
}
