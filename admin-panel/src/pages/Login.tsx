import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, message, Card, Space } from 'antd';
import { authAPI } from '../api/client';
import { useAuthStore } from '../store/authStore';
import '../styles/auth.css';

export const LoginPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const onFinish = async (values: { email: string; password: string }) => {
    setLoading(true);
    try {
      const response = await authAPI.login(values.email, values.password);
      login(response.data.user, response.data.access_token);
      message.success('Giriş başarılı!');
      navigate('/dashboard');
    } catch (error) {
      message.error('Giriş başarısız. Email veya şifreyi kontrol edin.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <Card className="auth-card">
        <div className="auth-header">
          <h1>GEFCO LOJİSTİK Admin</h1>
          <p>Yönetim Paneli</p>
        </div>

        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item label="Email" name="email" rules={[{ required: true, message: 'Email girin' }]}>
            <Input type="email" placeholder="admin@gefco.com" />
          </Form.Item>

          <Form.Item label="Şifre" name="password" rules={[{ required: true, message: 'Şifre girin' }]}>
            <Input.Password placeholder="Şifrenizi girin" />
          </Form.Item>

          <Button type="primary" htmlType="submit" block loading={loading} size="large">
            Giriş Yap
          </Button>
        </Form>

        <div className="auth-footer">
          <p>Admin: admin@gefco.com / admin123</p>
        </div>
      </Card>
    </div>
  );
};
