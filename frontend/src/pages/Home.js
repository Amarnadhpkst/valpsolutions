import React from 'react';
import { Row, Col, Card, Button, Typography, Space } from 'antd';
import { ArrowRightOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const Home = () => {
  const services = [
    {
      title: 'Web Development',
      description: 'Custom web applications using modern frameworks and technologies',
      icon: '🌐',
    },
    {
      title: 'API Development',
      description: 'RESTful and GraphQL APIs with comprehensive documentation',
      icon: '🔌',
    },
    {
      title: 'Cloud Solutions',
      description: 'AWS, Azure, and Google Cloud deployment and management',
      icon: '☁️',
    },
    {
      title: 'DevOps & CI/CD',
      description: 'Automated deployment pipelines and infrastructure as code',
      icon: '⚙️',
    },
    {
      title: 'AI & ML',
      description: 'Integration of AI capabilities into business applications',
      icon: '🤖',
    },
    {
      title: 'Mobile Apps',
      description: 'Cross-platform mobile applications using React Native',
      icon: '📱',
    },
  ];

  const features = [
    {
      title: 'Scalable Architecture',
      description: 'Built with microservices for scalability and maintainability',
    },
    {
      title: 'Modern Tech Stack',
      description: 'Using latest technologies like React, Node.js, and Docker',
    },
    {
      title: 'Cloud-Native',
      description: 'Designed for cloud deployment with containerization',
    },
    {
      title: 'Security First',
      description: 'Enterprise-grade security practices and protocols',
    },
  ];

  return (
    <div className="home-container">
      <div className="hero-section">
        <Row justify="center" align="middle" style={{ minHeight: '80vh' }}>
          <Col span={24} style={{ textAlign: 'center' }}>
            <Title level={1} style={{ color: '#1890ff' }}>
              Welcome to Valp Solutions
            </Title>
            <Paragraph style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
              We create innovative web-based software solutions that help businesses grow and succeed in the digital age.
            </Paragraph>
            <Space size="large" style={{ marginTop: '30px' }}>
              <Button type="primary" size="large" href="/services">
                Our Services <ArrowRightOutlined />
              </Button>
              <Button size="large" href="/contact">
                Contact Us
              </Button>
            </Space>
          </Col>
        </Row>
      </div>

      <div className="services-section">
        <Title level={2} style={{ textAlign: 'center', marginBottom: '50px' }}>
          Our Services
        </Title>
        <Row gutter={[24, 24]} justify="center">
          {services.map((service, index) => (
            <Col xs={24} sm={12} md={8} lg={6} key={index}>
              <Card
                className="service-card"
                style={{ textAlign: 'center', height: '100%' }}
              >
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>
                  {service.icon}
                </div>
                <Title level={4}>{service.title}</Title>
                <Paragraph>{service.description}</Paragraph>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      <div className="features-section" style={{ background: '#f0f2f5', padding: '60px 0' }}>
        <Title level={2} style={{ textAlign: 'center', marginBottom: '50px' }}>
          Why Choose Us
        </Title>
        <Row gutter={[24, 24]} justify="center">
          {features.map((feature, index) => (
            <Col xs={24} sm={12} md={6} key={index}>
              <Card style={{ height: '100%' }}>
                <Title level={4} style={{ color: '#1890ff' }}>{feature.title}</Title>
                <Paragraph>{feature.description}</Paragraph>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
};

export default Home;