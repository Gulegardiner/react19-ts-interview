import { useMemo } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Avatar, Layout, Menu, Segmented, Space, Typography } from 'antd';
import {
  BookOutlined,
  DashboardOutlined,
  ExperimentOutlined,
  ReadOutlined,
  UserOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import type { UserRole } from '@/types/domain';
import { useDevice } from '@/hooks/useDevice';
import { useSessionStore } from '@/stores/sessionStore';
import './BasicLayout.scss';

const { Header, Content, Sider } = Layout;

const menuItems: MenuProps['items'] = [
  { key: '/', icon: <DashboardOutlined />, label: '首页总览' },
  { key: '/collection/list', icon: <BookOutlined />, label: '教参资源' },
  { key: '/course/list', icon: <ReadOutlined />, label: '课程浏览' },
  { key: '/myInfo/myCollection', icon: <UserOutlined />, label: '个人中心' },
  { key: '/react-interview-lab', icon: <ExperimentOutlined />, label: 'md文件' },
];

export function BasicLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const device = useDevice();
  const user = useSessionStore((state) => state.user);
  const role = useSessionStore((state) => state.role);
  const setRole = useSessionStore((state) => state.setRole);
  const systemInfo = useSessionStore((state) => state.systemInfo);

  const selectedKeys = useMemo(() => {
    const matched = menuItems.find((item) => {
      if (!item || !('key' in item)) return false;
      return location.pathname === item.key || location.pathname.startsWith(`${item.key}/`);
    });
    return [String(matched?.key || '/')];
  }, [location.pathname]);

  return (
    <Layout className="basic-layout">
      <Header className="basic-layout__header">
        <Space size={12}>
          <img src="/assets/tenant-logo.png" alt="平台标识" />
          <Typography.Title level={4}>{systemInfo.systemTitle}</Typography.Title>
        </Space>
        <Space size={16}>
          <Segmented<UserRole>
            size="small"
            value={role}
            options={[
              { label: '教师', value: 'teacher' },
              { label: '研究生', value: 'master' },
              { label: '本科生', value: 'undergraduate' },
            ]}
            onChange={setRole}
          />
          <Avatar icon={<UserOutlined />} />
          {device !== 'mobile' ? <span>{user.nickname}</span> : null}
        </Space>
      </Header>
      <Layout>
        {device !== 'mobile' ? (
          <Sider width={220} theme="light" className="basic-layout__sider">
            <Menu
              mode="inline"
              selectedKeys={selectedKeys}
              items={menuItems}
              onClick={(event) => navigate(event.key)}
            />
          </Sider>
        ) : null}
        <Content className="basic-layout__content">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
