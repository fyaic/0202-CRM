import { Form, Input, Button, Card } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/auth';
import Logo from '@/components/Logo';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const onFinish = (values: { username: string; password: string }) => {
    // Mock 登录逻辑
    const mockToken = 'mock-token-' + Date.now();
    const mockUser = {
      id: '1',
      name: values.username,
      email: `${values.username}@example.com`,
      role: 'sales' as const,
    };
    login(mockToken, mockUser);
    navigate('/internal/dashboard');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(to bottom right, #eff6ff, #dbeafe)' }}>
      <Card className="w-full max-w-md shadow-lg" style={{ maxWidth: '400px' }}>
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{ height: '80px', marginBottom: '16px', display: 'flex', justifyContent: 'center' }}>
            <Logo />
          </div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>CRM 系统登录</h1>
        </div>
        <Form
          name="login"
          onFinish={onFinish}
          layout="vertical"
          autoComplete="off"
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="用户名"
              size="large"
            />
          </Form.Item>
          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="密码"
              size="large"
            />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block size="large">
              登录
            </Button>
          </Form.Item>
        </Form>
        <div style={{ textAlign: 'center', fontSize: '14px', color: '#6b7280', marginTop: '16px' }}>
          <p>提示：任意用户名和密码即可登录（Mock 模式）</p>
        </div>
      </Card>
    </div>
  );
}

