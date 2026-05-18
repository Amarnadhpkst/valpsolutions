import React, { useState } from 'react';
import { Row, Col, Card, Form, Input, Button, message, Typography } from 'antd';
import { MailOutlined, PhoneOutlined, EnvironmentOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;
const { TextArea } = Input;

const Contact = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      message.success('Thank you for your message! We will get back to you soon.');
      form.resetFields();
    } catch (error) {
      message.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: <MailOutlined style={{ fontSize: '24px', color: '#1890ff' }} />,
      title: 'Email',
      content: 'business@valpsolutions.com',
    },
    {
      icon: <PhoneOutlined style={{ fontSize: '24px', color: '#1890ff' }} />,
      title: 'Phone',
      content: '+1 (555) 123-4567',
    },
    {
      icon: <EnvironmentOutlined style={{ fontSize: '24px', color: '#1890ff' }} />,
      title: 'Address',
      content: '123 Tech Street, Innovation City, IC 12345',
    },
  ];

  return (
    <div className="contact-container">
      <div className="hero-section">
        <Row justify="center" style={{ minHeight: '50vh', alignItems: 'center' }}>
          <Col span={24} style={{ textAlign: 'center' }}>
            <Title level={1}>Contact Us</Title>
            <Paragraph style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
              Get in touch with our team to discuss your project requirements and how we can help you achieve your goals.
            </Paragraph>
          </Col>
        </Row>
      </div>

      <Row gutter={[32, 32]} style={{ marginTop: '50px' }}>
        <Col xs={24} lg={12}>
          <Card title="Send us a Message" style={{ height: '100%' }}>
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSubmit}
            >
              <Form.Item
                name="name"
                label="Name"
                rules={[{ required: true, message: 'Please enter your name' }]}
              >
                <Input placeholder="Your Name" />
              </Form.Item>
              <Form.Item
                name="email"
                label="Email"
                rules={[
                  { required: true, message: 'Please enter your email' },
                  { type: 'email', message: 'Please enter a valid email' }
                ]}
              >
                <Input placeholder="your.email@example.com" />
              </Form.Item>
              <Form.Item
                name="subject"
                label="Subject"
                rules={[{ required: true, message: 'Please enter a subject' }]}
              >
                <Input placeholder="Subject" />
              </Form.Item>
              <Form.Item
                name="message"
                label="Message"
                rules={[{ required: true, message: 'Please enter your message' }]}
              >
                <TextArea
                  rows={6}
                  placeholder="Tell us about your project..."
                />
              </Form.Item>
              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  block
                >
                  Send Message
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="Get in Touch" style={{ height: '100%' }}>
            <div className="contact-info">
              {contactInfo.map((info, index) => (
                <div key={index} className="contact-item">
                  <div className="contact-icon">
                    {info.icon}
                  </div>
                  <div>
                    <div className="contact-title">{info.title}</div>
                    <div className="contact-content">{info.content}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="business-hours">
              <h4>Business Hours</h4>
              <p>Monday - Friday: 9:00 AM - 6:00 PM EST</p>
              <p>Saturday: 10:00 AM - 4:00 PM EST</p>
              <p>Sunday: Closed</p>
            </div>
          </Card>
        </Col>
      </Row>

      <div className="map-section" style={{ marginTop: '50px' }}>
        <Card title="Our Location">
          <div className="map-placeholder">
            <p>Map would be displayed here</p>
            <p>123 Tech Street, Innovation City, IC 12345</p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Contact;