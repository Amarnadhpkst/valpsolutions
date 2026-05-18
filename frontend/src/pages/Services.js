import React from 'react';
import { Row, Col, Card, Typography, Button, List, Tag } from 'antd';
import { CheckCircleOutlined, BulbOutlined, RocketOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const Services = () => {
  const services = [
    {
      title: 'Web Application Development',
      description: 'Custom web applications tailored to your business needs',
      features: [
        'Responsive Design',
        'Modern UI/UX',
        'Performance Optimization',
        'Cross-browser Compatibility',
        'SEO Friendly'
      ],
      icon: '🌐',
      price: '$2,500 - $15,000'
    },
    {
      title: 'API Development',
      description: 'Robust and scalable RESTful and GraphQL APIs',
      features: [
        'RESTful API Design',
        'GraphQL Implementation',
        'API Documentation',
        'Rate Limiting',
        'Authentication & Authorization'
      ],
      icon: '🔌',
      price: '$1,500 - $10,000'
    },
    {
      title: 'Cloud Solutions',
      description: 'Cloud-native deployment and management',
      features: [
        'AWS/Azure/GCP Deployment',
        'Containerization with Docker',
        'Kubernetes Orchestration',
        'CI/CD Pipeline',
        'Infrastructure as Code'
      ],
      icon: '☁️',
      price: '$3,000 - $20,000'
    }
  ];

  const processSteps = [
    {
      title: 'Discovery',
      description: 'Understanding your business requirements and goals',
      icon: <BulbOutlined style={{ fontSize: 24, color: '#1890ff' }} />
    },
    {
      title: 'Planning',
      description: 'Creating a detailed roadmap',
      icon: <CheckCircleOutlined style={{ fontSize: 24, color: '#52c41a' }} />
    },
    {
      title: 'Development',
      description: 'Building with modern technologies',
      icon: <RocketOutlined style={{ fontSize: 24, color: '#722ed1' }} />
    },
    {
      title: 'Deployment',
      description: 'Launching to production',
      icon: <CheckCircleOutlined style={{ fontSize: 24, color: '#52c41a' }} />
    }
  ];

  return (
    <div className="services-container">

      {/* HERO */}
      <Row justify="center" align="middle" style={{ minHeight: '40vh', textAlign: 'center' }}>
        <Col span={24}>
          <Title>Our Services</Title>
          <Paragraph style={{ maxWidth: 600, margin: '0 auto' }}>
            We build scalable, modern, and high-performance applications.
          </Paragraph>
        </Col>
      </Row>

      {/* SERVICES */}
      <Title level={2} style={{ textAlign: 'center', marginBottom: 40 }}>
        What We Offer
      </Title>

      <Row gutter={[24, 24]}>
        {services.map((service, index) => (
          <Col xs={24} md={12} lg={8} key={index}>
            <Card hoverable>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 40 }}>{service.icon}</div>
                <Title level={4}>{service.title}</Title>
                <Paragraph>{service.description}</Paragraph>
                <Tag color="blue">{service.price}</Tag>
              </div>

              <List
                dataSource={service.features}
                renderItem={(feature, i) => (
                  <List.Item key={i}>
                    <CheckCircleOutlined style={{ color: 'green', marginRight: 8 }} />
                    {feature}
                  </List.Item>
                )}
              />

              <Button type="primary" block>
                Get Started
              </Button>
            </Card>
          </Col>
        ))}
      </Row>

      {/* PROCESS */}
      <div style={{ background: '#f5f5f5', padding: 50, marginTop: 60 }}>
        <Title level={2} style={{ textAlign: 'center' }}>
          Our Process
        </Title>

        <Row gutter={[24, 24]} justify="center">
          {processSteps.map((step, index) => (
            <Col xs={24} sm={12} md={6} key={index}>
              <Card style={{ textAlign: 'center' }}>
                {step.icon}
                <Title level={4}>{step.title}</Title>
                <Paragraph>{step.description}</Paragraph>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

    </div>
  );
};

export default Services;