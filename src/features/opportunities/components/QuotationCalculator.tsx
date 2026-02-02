import { Card, Form, Input, Select, InputNumber, Button, Space, Tag, Statistic, Row, Col } from 'antd';
import { CalculatorOutlined } from '@ant-design/icons';
import { useState } from 'react';

const { Option } = Select;

interface QuotationCalculatorProps {
  onSubmit: (data: QuotationData) => void;
}

interface QuotationData {
  route: string;
  containerType: string;
  quantity: number;
  strategy: 'aggressive' | 'profit';
  basePrice: number;
  finalPrice: number;
  gpRate: number;
}

export default function QuotationCalculator({ onSubmit }: QuotationCalculatorProps) {
  const [form] = Form.useForm();
  const [calculated, setCalculated] = useState<QuotationData | null>(null);

  const handleCalculate = () => {
    const values = form.getFieldsValue();
    const { route, containerType, quantity, strategy, basePrice } = values;

    // Mock 计算逻辑
    let finalPrice = basePrice;
    let gpRate = 0;

    if (strategy === 'aggressive') {
      // 激进价：降低 10%，GP 率约 5-10%
      finalPrice = basePrice * 0.9;
      gpRate = 5 + Math.random() * 5;
    } else {
      // 利润价：保持原价，GP 率约 15-25%
      finalPrice = basePrice;
      gpRate = 15 + Math.random() * 10;
    }

    const result: QuotationData = {
      route,
      containerType,
      quantity,
      strategy,
      basePrice,
      finalPrice,
      gpRate: Math.round(gpRate * 10) / 10,
    };

    setCalculated(result);
  };

  const handleSubmit = () => {
    if (calculated) {
      onSubmit(calculated);
    }
  };

  return (
    <Card title="报价策略器" extra={<CalculatorOutlined />}>
      <Form form={form} layout="vertical" onFinish={handleCalculate}>
        <Form.Item name="route" label="航线" rules={[{ required: true }]}>
          <Select placeholder="选择航线">
            <Option value="深圳-洛杉矶">深圳-洛杉矶</Option>
            <Option value="上海-纽约">上海-纽约</Option>
            <Option value="广州-汉堡">广州-汉堡</Option>
          </Select>
        </Form.Item>
        <Form.Item name="containerType" label="箱型" rules={[{ required: true }]}>
          <Select placeholder="选择箱型">
            <Option value="20GP">20GP</Option>
            <Option value="40GP">40GP</Option>
            <Option value="40HQ">40HQ</Option>
          </Select>
        </Form.Item>
        <Form.Item name="quantity" label="数量" rules={[{ required: true }]}>
          <InputNumber min={1} style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item name="strategy" label="报价策略" rules={[{ required: true }]}>
          <Select placeholder="选择策略">
            <Option value="aggressive">
              <Tag color="orange">激进价</Tag> 冲量
            </Option>
            <Option value="profit">
              <Tag color="green">利润价</Tag> 保利润
            </Option>
          </Select>
        </Form.Item>
        <Form.Item name="basePrice" label="基础价格" rules={[{ required: true }]}>
          <InputNumber prefix="¥" style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            计算报价
          </Button>
        </Form.Item>
      </Form>

      {calculated && (
        <div className="mt-6 pt-6 border-t">
          <Row gutter={16}>
            <Col span={12}>
              <Statistic title="最终报价" value={calculated.finalPrice} prefix="¥" />
            </Col>
            <Col span={12}>
              <Statistic
                title="GP 率"
                value={calculated.gpRate}
                suffix="%"
                valueStyle={{ color: calculated.gpRate > 15 ? '#3f8600' : '#cf1322' }}
              />
            </Col>
          </Row>
          <div className="mt-4">
            <Button type="primary" block onClick={handleSubmit}>
              生成报价单
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}

