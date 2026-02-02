import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ConfigProvider, Spin } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { useEffect, useState } from 'react';
import { useAuthStore } from './stores/auth';
import Login from './pages/Login';
import Dashboard from './pages/internal/Dashboard';
import Leads from './pages/internal/Leads';
import Clients from './pages/internal/Clients';
import Opportunities from './pages/internal/Opportunities';
import Orders from './pages/internal/Orders';
import PortalConfig from './pages/internal/PortalConfig';
import Quotation from './pages/portal/Quotation';
import Tracking from './pages/portal/Tracking';
import Wallet from './pages/portal/Wallet';

// 深海蓝主题配置
const theme = {
  token: {
    colorPrimary: '#ff6b35',
    colorSuccess: '#52c41a',
    colorWarning: '#faad14',
    colorError: '#ff4d4f',
    colorBgBase: '#ffffff',
    colorBgContainer: '#ffffff',
    colorBgLayout: '#f5f7fa',
    colorBorder: '#e8e8e8',
    borderRadius: 6,
    fontSize: 14,
  },
  components: {
    Layout: {
      headerBg: '#ffffff',
      siderBg: '#ffffff',
      bodyBg: '#f5f7fa',
    },
    Menu: {
      itemBg: 'transparent',
      itemSelectedBg: '#fff5f0',
      itemSelectedColor: '#ff6b35',
      itemHoverBg: '#fff5f0',
    },
    Card: {
      colorBgContainer: '#ffffff',
    },
  },
};

// 路由守卫组件
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 等待 zustand persist 初始化完成
    const timer = setTimeout(() => {
      setLoading(false);
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Spin fullscreen tip="加载中..." size="large" />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

function AppRoutes() {
  const location = useLocation();
  const { isAuthenticated } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <Spin fullscreen tip="初始化中..." size="large" />;
  }

  return (
    <Routes>
      {/* 登录页 */}
      <Route path="/login" element={<Login />} />
      
      {/* 内部运营视口 */}
      <Route
        path="/internal"
        element={
          <ProtectedRoute>
            <Navigate to="/internal/dashboard" replace />
          </ProtectedRoute>
        }
      />
      <Route
        path="/internal/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/internal/leads"
        element={
          <ProtectedRoute>
            <Leads />
          </ProtectedRoute>
        }
      />
      <Route
        path="/internal/clients"
        element={
          <ProtectedRoute>
            <Clients />
          </ProtectedRoute>
        }
      />
      <Route
        path="/internal/opportunities"
        element={
          <ProtectedRoute>
            <Opportunities />
          </ProtectedRoute>
        }
      />
      <Route
        path="/internal/orders"
        element={
          <ProtectedRoute>
            <Orders />
          </ProtectedRoute>
        }
      />
      <Route
        path="/internal/portal-config"
        element={
          <ProtectedRoute>
            <PortalConfig />
          </ProtectedRoute>
        }
      />

      {/* 客户门户 */}
      <Route path="/portal" element={<Navigate to="/portal/quotation" replace />} />
      <Route path="/portal/quotation" element={<Quotation />} />
      <Route path="/portal/tracking" element={<Tracking />} />
      <Route path="/portal/wallet" element={<Wallet />} />

      {/* 默认重定向 */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <ConfigProvider theme={theme} locale={zhCN}>
      <Router>
        <AppRoutes />
      </Router>
    </ConfigProvider>
  );
}
