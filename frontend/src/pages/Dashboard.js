import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Statistic, Progress, Table, Tag, Button, Typography, Space } from 'antd';
import {
  UserOutlined,
  DollarOutlined,
  CloudUploadOutlined,
  CheckCircleOutlined,
  PlusOutlined,
  FileSearchOutlined,
  BarChartOutlined,
  SettingOutlined
} from '@ant-design/icons';
import { useQuery } from 'react-query';
import projectService from '../services/projectService';

const { Title } = Typography;

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProjects: 0,
    activeProjects: 0,
    completedProjects: 0,
    revenue: 0,
  });

  const { data: projects = [], isLoading } = useQuery(
    'projects',
    projectService.getProjects
  );

  useEffect(() => {
    if (projects.length > 0) {
      setStats({
        totalProjects: projects.length,
        activeProjects: projects.filter(p => p.status === 'active').length,
        completedProjects: projects.filter(p => p.status === 'completed').length,
        revenue: projects.reduce((sum, p) => sum + (p.budget || 0), 0),
      });
    }
  }, [projects]);

  const projectColumns = [
    {
      title: 'Project Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        const statusConfig = {
          active: { color: 'green', text: 'Active' },
          completed: { color: 'blue', text: 'Completed' },
          pending: { color: 'orange', text: 'Pending' },
          cancelled: { color: 'red', text: 'Cancelled' },
        };
        return (
          <Tag color={statusConfig[status]?.color}>
            {statusConfig[status]?.text}
          </Tag>
        );
      },
    },
    {
      title: 'Progress',
      dataIndex: 'progress',
      key: 'progress',
      render: (progress) => (
        <Progress
          percent={progress || 0}
          size="small"
          status={progress === 100 ? 'success' : 'active'}
        />
      ),
    },
    {
      title: 'Budget',
      dataIndex: 'budget',
      key: 'budget',
      render: (budget) => `$${(budget || 0).toLocaleString()}`,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: () => (
        <Button type="link" size="small">
          View Details
        </Button>
      ),
    },
  ];

  return (
    <div className="dashboard-container">
      <Title level={2}>Dashboard</Title>

      <Row gutter={[24, 24]} style={{ marginBottom: '30px' }}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic title="Total Projects" value={stats.totalProjects} prefix={<UserOutlined />} />
          </Card>
        </Col>

        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Active Projects"
              value={stats.activeProjects}
              prefix={<CloudUploadOutlined />}
              valueStyle={{ color: '#3f8600' }}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Completed Projects"
              value={stats.completedProjects}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#cf1322' }}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Total Revenue"
              value={stats.revenue}
              prefix={<DollarOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
      </Row>

      <Card title="Recent Projects" style={{ marginBottom: '30px' }}>
        {isLoading ? (
          <div>Loading projects...</div>
        ) : (
          <Table
            columns={projectColumns}
            dataSource={projects}
            rowKey="_id"
            pagination={{ pageSize: 5 }}
          />
        )}
      </Card>

      <Row gutter={[24, 24]}>
        <Col xs={24} md={12}>
          <Card title="Project Status Distribution">
            <Progress percent={stats.totalProjects ? (stats.activeProjects / stats.totalProjects) * 100 : 0} />
          </Card>
        </Col>

        <Col xs={24} md={12}>
          <Card title="Quick Actions">
            <Space direction="vertical" style={{ width: '100%' }}>
              <Button type="primary" icon={<PlusOutlined />}>
                Create New Project
              </Button>
              <Button icon={<FileSearchOutlined />}>View All Projects</Button>
              <Button icon={<BarChartOutlined />}>Generate Report</Button>
              <Button icon={<SettingOutlined />}>Settings</Button>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;