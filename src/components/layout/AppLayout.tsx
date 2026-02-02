import { ReactNode } from 'react';
import { Layout } from 'antd';
import Sidebar from './Sidebar';
import Header from './Header';
import { useAppStore } from '@/stores/app';

const { Content } = Layout;

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const { sidebarCollapsed } = useAppStore();

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sidebar />
      <Layout style={{ marginLeft: sidebarCollapsed ? '64px' : '256px', transition: 'margin-left 0.2s' }}>
        <Header />
        <Content style={{ padding: '24px', background: '#f5f7fa', minHeight: '100vh' }}>
          {children}
        </Content>
      </Layout>
    </Layout>
  );
}

