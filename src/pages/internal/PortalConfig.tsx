import { Card, Form, Select, Switch, Button, Row, Col, message, Divider, Table, Tag, Space, Alert } from 'antd';
import { SaveOutlined, EyeOutlined, FileTextOutlined, UserOutlined } from '@ant-design/icons';
import AppLayout from '@/components/layout/AppLayout';
import { usePortalStore } from '@/stores/portal';
import { useState, useEffect } from 'react';
import type { ColumnsType } from 'antd/es/table';

// Mock Data
const MOCK_CLIENTS = [
  { label: '深圳市跨境贸易有限公司', value: 'client-1' },
  { label: '上海电子进出口公司', value: 'client-2' },
  { label: '广州服装出口有限公司', value: 'client-3' },
  { label: '宁波机械制造厂', value: 'client-4' },
];

const MOCK_CONTENT_MATERIALS = [
  { id: 'material-1', title: '清关避坑指南', type: 'guide', description: '详细说明常见清关问题和解决方案' },
  { id: 'material-2', title: '成功案例集', type: 'case', description: '展示我司服务的成功案例和客户评价' },
  { id: 'material-3', title: '公司介绍宣传册', type: 'brochure', description: '公司实力、服务范围、优势介绍' },
  { id: 'material-4', title: 'FBA物流解决方案', type: 'solution', description: '针对亚马逊卖家的专属物流方案' },
  { id: 'material-5', title: '2025年度海运价格趋势报告', type: 'guide', description: '专业分析未来一年海运价格走势' },
];

export default function PortalConfig() {
  const { getClientConfig, updateClientConfig, setPreviewClientId } = usePortalStore();
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [form] = Form.useForm();
  
  // 选中的内容ID列表
  const [selectedContentIds, setSelectedContentIds] = useState<React.Key[]>([]);

  // 当选择客户变化时，加载该客户的配置
  useEffect(() => {
    if (selectedClientId) {
      const config = getClientConfig(selectedClientId);
      form.setFieldsValue({
        showQuotation: config.showQuotation,
        showTracking: config.showTracking,
        showWallet: config.showWallet,
      });
      setSelectedContentIds(config.allowedContentIds || []);
    } else {
      form.resetFields();
      setSelectedContentIds([]);
    }
  }, [selectedClientId, getClientConfig, form]);

  const handleSave = async (values: any) => {
    if (!selectedClientId) {
      message.error('请先选择客户');
      return;
    }

    updateClientConfig(selectedClientId, {
      ...values,
      allowedContentIds: selectedContentIds as string[],
    });
    message.success('配置已保存');
  };

  const handlePreview = () => {
    if (!selectedClientId) {
      message.warning('请先选择要预览的客户');
      return;
    }
    setPreviewClientId(selectedClientId);
    window.open('/portal/quotation', '_blank');
  };

  const getTypeTag = (type: string) => {
    const tagMap: Record<string, { color: string; text: string }> = {
      guide: { color: 'blue', text: '指南' },
      case: { color: 'green', text: '案例' },
      brochure: { color: 'purple', text: '宣传册' },
      video: { color: 'orange', text: '视频' },
      solution: { color: 'cyan', text: '解决方案' },
    };
    const config = tagMap[type] || { color: 'default', text: '其他' };
    return <Tag color={config.color}>{config.text}</Tag>;
  };

  const contentColumns: ColumnsType<any> = [
    {
      title: '素材标题',
      dataIndex: 'title',
      key: 'title',
      render: (text, record) => (
        <Space>
          <FileTextOutlined className="text-gray-400" />
          <span className="font-medium">{text}</span>
          {getTypeTag(record.type)}
        </Space>
      ),
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
      className: 'text-gray-500',
    },
  ];

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">客户门户配置</h1>
          <Button 
            type="default" 
            icon={<EyeOutlined />} 
            onClick={handlePreview}
            disabled={!selectedClientId}
          >
            预览客户门户
          </Button>
        </div>
        
        <Row gutter={24}>
          <Col xs={24} lg={16}>
            <Card title="配置面板" bordered={false} className="mb-6">
              <div className="mb-8">
                <label className="block text-gray-700 font-medium mb-2">选择配置对象（客户）</label>
                <Select
                  showSearch
                  placeholder="请选择要配置的客户"
                  optionFilterProp="label"
                  options={MOCK_CLIENTS}
                  style={{ width: '100%' }}
                  size="large"
                  onChange={setSelectedClientId}
                  value={selectedClientId}
                />
              </div>

              {selectedClientId ? (
                <Form
                  form={form}
                  layout="vertical"
                  onFinish={handleSave}
                >
                  <Divider titlePlacement="left">功能模块开关</Divider>
                  <div className="bg-gray-50 p-4 rounded-lg mb-6">
                    <Row gutter={[24, 24]}>
                      <Col span={8}>
                        <Form.Item name="showQuotation" label="询价与比价" valuePropName="checked" className="mb-0">
                          <Switch />
                        </Form.Item>
                        <div className="text-gray-400 text-xs mt-1">
                          允许发起询价、查看报价
                        </div>
                      </Col>
                      <Col span={8}>
                        <Form.Item name="showTracking" label="订单指挥中心" valuePropName="checked" className="mb-0">
                          <Switch />
                        </Form.Item>
                        <div className="text-gray-400 text-xs mt-1">
                          允许追踪订单物流轨迹
                        </div>
                      </Col>
                      <Col span={8}>
                        <Form.Item name="showWallet" label="资金与文档" valuePropName="checked" className="mb-0">
                          <Switch />
                        </Form.Item>
                        <div className="text-gray-400 text-xs mt-1">
                          允许查看账单、合同
                        </div>
                      </Col>
                    </Row>
                  </div>

                  <Divider titlePlacement="left" plain={true}>内容军火库权限</Divider>
                  <div className="mb-6">
                    <div className="mb-2 text-gray-500 text-sm">
                      勾选的文件将展示在该客户门户的“资料下载”区域
                    </div>
                    <Table
                      rowSelection={{
                        type: 'checkbox',
                        selectedRowKeys: selectedContentIds,
                        onChange: (selectedRowKeys) => setSelectedContentIds(selectedRowKeys),
                      }}
                      columns={contentColumns}
                      dataSource={MOCK_CONTENT_MATERIALS}
                      rowKey="id"
                      pagination={false}
                      size="small"
                      bordered
                    />
                  </div>

                  <Form.Item className="mt-8 text-right">
                    <Button type="primary" htmlType="submit" icon={<SaveOutlined />} size="large">
                      保存该客户配置
                    </Button>
                  </Form.Item>
                </Form>
              ) : (
                <div className="text-center py-12 text-gray-400 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                  <UserOutlined style={{ fontSize: 48, marginBottom: 16 }} />
                  <p>请先在上方选择一个客户开始配置</p>
                </div>
              )}
            </Card>
          </Col>
          
          <Col xs={24} lg={8}>
            <Card title="配置说明" bordered={false} className="mb-6">
              <div className="space-y-4 text-gray-600">
                <Alert
                  message="个性化配置"
                  description="不同客户可能处于不同合作阶段，您可以为他们定制可见的功能和资料。"
                  type="info"
                  showIcon
                />
                <p>
                  <span className="font-semibold text-gray-800">1. 功能开关</span>
                  <br />
                  针对新客户，建议仅开启“询价”功能；针对老客户，可以开启“订单追踪”和“资金文档”。
                </p>
                <p>
                  <span className="font-semibold text-gray-800">2. 内容投喂</span>
                  <br />
                  在【内容军火库】中，精准勾选对该客户有价值的资料（如行业案例、避坑指南）。这些资料将直接出现在客户门户中，提升客户粘性。
                </p>
                <p>
                  <span className="font-semibold text-gray-800">3. 预览确认</span>
                  <br />
                  配置完成后，建议点击“预览客户门户”按钮，以该客户的视角检查最终效果。
                </p>
              </div>
            </Card>
          </Col>
        </Row>
      </div>
    </AppLayout>
  );
}
