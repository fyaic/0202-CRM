import { Form, Input, Select, InputNumber, Button, Card, message } from 'antd';
import { SendOutlined } from '@ant-design/icons';
import { useState } from 'react';

const { Option } = Select;

interface QuotationFormProps {
  onSubmit: (data: any) => void;
}

export default function QuotationForm({ onSubmit }: QuotationFormProps) {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: any) => {
    setLoading(true);
    try {
      await onSubmit(values);
      form.resetFields();
      message.success('询价已发送');
    } catch (error) {
      message.error('发送失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card title="一键询价" extra={<SendOutlined />}>
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item name="route" label="航线" rules={[{ required: true, message: '请选择航线' }]}>
          <Select placeholder="选择航线">
            <Option value="深圳-洛杉矶">深圳-洛杉矶</Option>
            <Option value="上海-纽约">上海-纽约</Option>
            <Option value="广州-汉堡">广州-汉堡</Option>
          </Select>
        </Form.Item>
        <Form.Item name="containerType" label="箱型" rules={[{ required: true, message: '请选择箱型' }]}>
          <Select placeholder="选择箱型">
            <Option value="20GP">20GP</Option>
            <Option value="40GP">40GP</Option>
            <Option value="40HQ">40HQ</Option>
          </Select>
        </Form.Item>
        <Form.Item name="quantity" label="数量">
          <InputNumber min={1} style={{ width: '100%' }} placeholder="请输入数量" />
        </Form.Item>
        <Form.Item name="remarks" label="备注">
          <Input.TextArea rows={4} placeholder="请输入特殊要求或备注信息" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" block size="large" loading={loading}>
            发送询价
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
}

