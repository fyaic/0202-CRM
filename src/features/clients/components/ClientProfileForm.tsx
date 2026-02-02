import { Form, Input, Select, Button, Card, Space } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import type { ClientProfile, DecisionMaker } from '@/api/modules/clients';

const { TextArea } = Input;
const { Option } = Select;

interface ClientProfileFormProps {
  profile?: ClientProfile;
  onSubmit: (values: Partial<ClientProfile>) => void;
  loading?: boolean;
}

export default function ClientProfileForm({ profile, onSubmit, loading }: ClientProfileFormProps) {
  const [form] = Form.useForm();

  const handleSubmit = (values: any) => {
    onSubmit(values);
  };

  return (
    <Card title="客户画像表">
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={profile}
      >
        <Form.Item
          label="主营航线"
          name="mainRoutes"
          rules={[{ required: true, message: '请填写主营航线' }]}
        >
          <Select
            mode="tags"
            placeholder="输入航线后按回车添加"
            style={{ width: '100%' }}
          >
            <Option value="深圳-洛杉矶">深圳-洛杉矶</Option>
            <Option value="上海-纽约">上海-纽约</Option>
            <Option value="广州-汉堡">广州-汉堡</Option>
          </Select>
        </Form.Item>

        <Form.Item
          label="痛点"
          name="painPoints"
          rules={[{ required: true, message: '请填写痛点' }]}
        >
          <Select
            mode="tags"
            placeholder="输入痛点后按回车添加"
            style={{ width: '100%' }}
          >
            <Option value="清关延误">清关延误</Option>
            <Option value="价格不透明">价格不透明</Option>
            <Option value="时效不稳定">时效不稳定</Option>
            <Option value="服务不专业">服务不专业</Option>
          </Select>
        </Form.Item>

        <Form.Item
          label="决策链"
          name="decisionChain"
        >
          <Form.List name="decisionChain">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }) => (
                  <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                    <Form.Item
                      {...restField}
                      name={[name, 'name']}
                      rules={[{ required: true, message: '请输入姓名' }]}
                    >
                      <Input placeholder="姓名" />
                    </Form.Item>
                    <Form.Item
                      {...restField}
                      name={[name, 'role']}
                      rules={[{ required: true, message: '请输入角色' }]}
                    >
                      <Input placeholder="角色" />
                    </Form.Item>
                    <Form.Item
                      {...restField}
                      name={[name, 'type']}
                      rules={[{ required: true, message: '请选择类型' }]}
                    >
                      <Select placeholder="类型" style={{ width: 150 }}>
                        <Option value="decision_maker">决策者</Option>
                        <Option value="influencer">影响者</Option>
                        <Option value="gatekeeper">守门人</Option>
                      </Select>
                    </Form.Item>
                    <Form.Item
                      {...restField}
                      name={[name, 'status']}
                    >
                      <Select placeholder="状态" style={{ width: 120 }}>
                        <Option value="not_contacted">未接触</Option>
                        <Option value="contacted">已接触</Option>
                        <Option value="positive">积极</Option>
                        <Option value="negative">消极</Option>
                      </Select>
                    </Form.Item>
                    <Button type="link" danger onClick={() => remove(name)}>
                      删除
                    </Button>
                  </Space>
                ))}
                <Form.Item>
                  <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                    添加决策人
                  </Button>
                </Form.Item>
              </>
            )}
          </Form.List>
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading}>
            保存画像
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
}

