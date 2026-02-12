import React, { useState } from 'react';
import { Layout, Menu, Avatar, Dropdown, Space, message } from 'antd';
import { LogoutOutlined, UnorderedListOutlined, FileTextOutlined, InfoCircleOutlined, MailOutlined, FileOutlined, SettingOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import BlogPage from './Blog';
import ServicesPage from './Services';
import AboutPage from './About';
import ContactsPage from './Contacts';
import PagesPage from './Pages';
import SettingsPage from './Settings';
import GeneralSettingsPage from './GeneralSettings';
import '../styles/dashboard.css';

const { Header, Sider, Content } = Layout;

export const Dashboard: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState('blog');
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const menuItems = [
    { key: 'blog', icon: <FileTextOutlined />, label: 'Blog Yazıları' },
    { key: 'services', icon: <UnorderedListOutlined />, label: 'Hizmetler' },
    { key: 'about', icon: <InfoCircleOutlined />, label: 'Hakkımızda' },
    { key: 'pages', icon: <FileOutlined />, label: 'Sayfa Yönetimi' },
    { key: 'contacts', icon: <MailOutlined />, label: 'Teklifler' },
    { key: 'settings', icon: <SettingOutlined />, label: 'İletişim Ayarları' },
    { key: 'general-settings', icon: <SettingOutlined />, label: 'Site Ayarları' },
  ];

  const handleLogout = () => {
    logout();
    message.success('Çıkış yapıldı');
    navigate('/');
  };

  const userMenu = [
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Çıkış Yap',
      onClick: handleLogout,
    },
  ];

  const renderContent = () => {
    switch (activeMenu) {
      case 'blog':
        return <BlogPage />;
      case 'services':
        return <ServicesPage />;
      case 'about':
        return <AboutPage />;
      case 'pages':
        return <PagesPage />;
      case 'contacts':
        return <ContactsPage />;
      case 'settings':
        return <SettingsPage />;
      case 'general-settings':
        return <GeneralSettingsPage />;
      default:
        return <BlogPage />;
    }
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider width={250} theme="dark" className="sidebar">
        <div className="logo">
          <h2>GEFCO Admin</h2>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[activeMenu]}
          items={menuItems}
          onClick={(e) => setActiveMenu(e.key)}
        />
      </Sider>

      <Layout>
        <Header className="header">
          <Space style={{ marginLeft: 'auto' }}>
            <span>{user?.name} ({user?.role})</span>
            <Dropdown menu={{ items: userMenu }} placement="bottomRight">
              <Avatar style={{ backgroundColor: '#1890ff', cursor: 'pointer' }}>
                {user?.name?.charAt(0).toUpperCase()}
              </Avatar>
            </Dropdown>
          </Space>
        </Header>

        <Content className="content">{renderContent()}</Content>
      </Layout>
    </Layout>
  );
};
