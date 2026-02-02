import { Layout, Menu } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  DashboardOutlined,
  UserOutlined,
  TeamOutlined,
  FundProjectionScreenOutlined,
  ShoppingOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { useAppStore } from '@/stores/app';
import { INTERNAL_ROUTES } from '@/lib/constants';
import { cn } from '@/lib/utils';
import Logo from '@/components/Logo';

const { Sider } = Layout;

const menuItems = [
  {
    key: INTERNAL_ROUTES.dashboard,
    icon: <DashboardOutlined />,
    label: '销售工作台',
  },
  {
    key: INTERNAL_ROUTES.leads,
    icon: <UserOutlined />,
    label: '线索公海',
  },
  {
    key: INTERNAL_ROUTES.clients,
    icon: <TeamOutlined />,
    label: '我的客户',
  },
  {
    key: INTERNAL_ROUTES.opportunities,
    icon: <FundProjectionScreenOutlined />,
    label: '商机漏斗',
  },
  {
    key: INTERNAL_ROUTES.orders,
    icon: <ShoppingOutlined />,
    label: '订单服务',
  },
  {
    key: INTERNAL_ROUTES.portalConfig,
    icon: <SettingOutlined />,
    label: '门户配置',
  },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { sidebarCollapsed } = useAppStore();

  return (
    <Sider
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        height: '100vh',
        zIndex: 50,
        borderRight: '1px solid #e8e8e8',
        background: '#ffffff',
      }}
      width={256}
      collapsed={sidebarCollapsed}
      collapsedWidth={64}
      theme="light"
    >
      <div style={{
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderBottom: '1px solid #e8e8e8',
        overflow: 'hidden'
      }}>
        <Logo collapsed={sidebarCollapsed} className="h-10" />
      </div>
      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}
        items={menuItems}
        onClick={({ key }) => navigate(key)}
        style={{ borderRight: 0 }}
      />
    </Sider>
  );
}

