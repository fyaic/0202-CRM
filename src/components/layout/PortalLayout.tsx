import { ReactNode } from 'react';
import { Layout, Menu, ConfigProvider } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import { FileTextOutlined, GlobalOutlined, WalletOutlined } from '@ant-design/icons';
import { PORTAL_ROUTES } from '@/lib/constants';
import { usePortalStore } from '@/stores/portal';
import logoSrc from '@/assets/ddd-logo-en.png';

const { Header, Content } = Layout;

interface PortalLayoutProps {
  children: ReactNode;
}

export default function PortalLayout({ children }: PortalLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { previewClientId, getClientConfig } = usePortalStore();

  // 获取当前预览客户的配置，如果没有预览客户则使用默认配置
  const config = previewClientId ? getClientConfig(previewClientId) : {
    showQuotation: true,
    showTracking: true,
    showWallet: true,
  };

  const menuItems = [
    config.showQuotation && {
      key: PORTAL_ROUTES.quotation,
      icon: <FileTextOutlined />,
      label: '询价与比价',
    },
    config.showTracking && {
      key: PORTAL_ROUTES.tracking,
      icon: <GlobalOutlined />,
      label: '订单指挥中心',
    },
    config.showWallet && {
      key: PORTAL_ROUTES.wallet,
      icon: <WalletOutlined />,
      label: '资金与文档',
    },
  ].filter(Boolean);

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#ff6b35', // 橘红色主题
        },
      }}
    >
      <Layout style={{ minHeight: '100vh' }}>
        <Header style={{
          background: '#ffffff',
          borderBottom: '1px solid #e8e8e8',
          padding: '0 24px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
              <img src={logoSrc} alt="Logo" style={{ height: '40px', objectFit: 'contain' }} />
              {previewClientId && <span className="text-xs ml-2 px-2 py-1 bg-orange-100 text-orange-600 rounded font-normal">预览模式</span>}
            </div>
            <Menu
              mode="horizontal"
              selectedKeys={[location.pathname]}
              items={menuItems}
              onClick={({ key }) => navigate(key)}
              style={{ borderBottom: 0, minWidth: '400px', justifyContent: 'flex-end' }}
            />
          </div>
        </Header>
        <Content style={{ padding: '24px', background: '#f5f7fa', minHeight: '100vh' }}>
          {children}
        </Content>
      </Layout>
    </ConfigProvider>
  );
}

