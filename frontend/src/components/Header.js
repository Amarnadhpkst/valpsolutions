import React from 'react';
import { Layout, Menu, Button, Dropdown } from 'antd';
import { Link, useLocation } from 'react-router-dom';
import { UserOutlined, LogoutOutlined } from '@ant-design/icons';
import { useAuth } from '../hooks/useAuth';

const { Header } = Layout;

const HeaderNav = () => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const menuItems = [
    {
      key: '/',
      label: <Link to="/">Home</Link>,
    },
    {
      key: '/services',
      label: <Link to="/services">Services</Link>,
    },
    {
      key: '/about',
      label: <Link to="/about">About</Link>,
    },
    {
      key: '/contact',
      label: <Link to="/contact">Contact</Link>,
    },
  ];

  const userMenu = [
    {
      key: 'profile',
      label: 'Profile',
      icon: <UserOutlined />,
    },
    {
      key: 'logout',
      label: 'Logout',
      icon: <LogoutOutlined />,
      onClick: logout,
    },
  ];

  return (
    <Header>
      <div className="logo">
        <Link to="/">
          <h2>Valp Solutions</h2>
        </Link>
      </div>
      <Menu
        theme="light"
        mode="horizontal"
        selectedKeys={[location.pathname]}
        items={menuItems}
        style={{ lineHeight: '64px' }}
      />
      <div className="header-actions">
        {user ? (
          <Dropdown menu={{ items: userMenu }} placement="bottomRight">
            <Button type="text" icon={<UserOutlined />}>
              {user.name}
            </Button>
          </Dropdown>
        ) : (
          <>
            <Button type="text">
              <Link to="/login">Login</Link>
            </Button>
            <Button type="primary">
              <Link to="/register">Sign Up</Link>
            </Button>
          </>
        )}
      </div>
    </Header>
  );
};

export default HeaderNav;