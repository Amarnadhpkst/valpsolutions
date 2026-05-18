import React from 'react';
import { Row, Col, Card, Typography, Timeline, Avatar } from 'antd';
import {
  TeamOutlined,
  TrophyOutlined,
  BulbOutlined,
  HeartOutlined
} from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const About = () => {
  const values = [
    {
      title: 'Innovation',
      description: 'We constantly explore new technologies and methodologies to deliver cutting-edge solutions.',
      icon: <BulbOutlined style={{ fontSize: '24px', color: '#1890ff' }} />
    },
    {
      title: 'Quality',
      description: 'We maintain high standards in code quality, testing, and deployment processes.',
      icon: <TrophyOutlined style={{ fontSize: '24px', color: '#faad14' }} />
    },
    {
      title: 'Customer Focus',
      description: 'We prioritize our clients\' needs and deliver solutions that drive business value.',
      icon: <HeartOutlined style={{ fontSize: '24px', color: '#f5222d' }} />
    },
    {
      title: 'Teamwork',
      description: 'We collaborate effectively to achieve common goals and deliver exceptional results.',
      icon: <TeamOutlined style={{ fontSize: '24px', color: '#52c41a' }} />
    }
  ];

  const teamMembers = [
    {
      name: 'John Doe',
      role: 'CEO & Founder',
      bio: 'Experienced entrepreneur with 10+ years in tech industry',
      avatar: 'JD'
    },
    {
      name: 'Jane Smith',
      role: 'CTO',
      bio: 'Full-stack developer with expertise in cloud architecture',
      avatar: 'JS'
    },
    {
      name: 'Mike Johnson',
      role: 'Lead Developer',
      bio: 'Specialist in modern web technologies and DevOps',
      avatar: 'MJ'
    },
    {
      name: 'Sarah Wilson',
      role: 'UI/UX Designer',
      bio: 'Creative designer focused on user experience',
      avatar: 'SW'
    }
  ];

  const milestones = [
    { year: '2020', title: 'Company Founded', description: 'Started with a vision to create innovative web solutions' },
    { year: '2021', title: 'First Major Project', description: 'Completed enterprise web application for Fortune 500 company' },
    { year: '2022', title: 'Team Expansion', description: 'Grew to 10 team members and expanded service offerings' },
    { year: '2023', title: 'Cloud Expertise', description: 'Became AWS certified and specialized in cloud solutions' },
    { year: '2024', title: 'AI Integration', description: 'Launched AI-powered features for client applications' },
    { year: '2025', title: 'Global Reach', description: 'Serving clients across 3 continents' }
  ];

  return (
    <div className="about-container">
      <div className="hero-section">
        <Row justify="center" style={{ minHeight: '50vh', alignItems: 'center' }}>
          <Col span={24} style={{ textAlign: 'center' }}>
            <Title level={1}>About Valp Solutions</Title>
            <Paragraph style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
              We are a team of passionate developers, designers, and problem-solvers dedicated to creating exceptional web experiences.
            </Paragraph>
          </Col>
        </Row>
      </div>

      <div className="values-section">
        <Title level={2} style={{ textAlign: 'center', marginBottom: '50px' }}>
          Our Values
        </Title>
        <Row gutter={[24, 24]} justify="center">
          {values.map((value, index) => (
            <Col xs={24} sm={12} md={6} key={index}>
              <Card style={{ height: '100%', textAlign: 'center' }}>
                <div style={{ marginBottom: '20px' }}>
                  {value.icon}
                </div>
                <Title level={4}>{value.title}</Title>
                <Paragraph>{value.description}</Paragraph>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      <div className="team-section" style={{ background: '#f0f2f5', padding: '60px 0' }}>
        <Title level={2} style={{ textAlign: 'center', marginBottom: '50px' }}>
          Our Team
        </Title>
        <Row gutter={[24, 24]} justify="center">
          {teamMembers.map((member, index) => (
            <Col xs={24} sm={12} lg={6} key={index}>
              <Card style={{ textAlign: 'center' }}>
                <Avatar size={80} style={{ margin: '0 auto 16px', backgroundColor: '#1890ff' }}>
                  {member.avatar}
                </Avatar>
                <Title level={4}>{member.name}</Title>
                <Paragraph style={{ color: '#1890ff', marginBottom: '8px' }}>
                  {member.role}
                </Paragraph>
                <Paragraph>{member.bio}</Paragraph>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      <div className="milestones-section">
        <Title level={2} style={{ textAlign: 'center', marginBottom: '50px' }}>
          Our Journey
        </Title>
        <Row justify="center">
          <Col xs={24} lg={16}>
            <Card>
              <Timeline>
                {milestones.map((milestone, index) => (
                  <Timeline.Item key={index}>
                    <Title level={4}>{milestone.year}: {milestone.title}</Title>
                    <Paragraph>{milestone.description}</Paragraph>
                  </Timeline.Item>
                ))}
              </Timeline>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default About;