import { useEffect, useState } from 'react';
import { Card, Form, Input, Button, Spin, message } from 'antd';
import axios from 'axios';

interface HeaderSettingsData {
  headerText: string;
}

export default function HeaderSettingsPage() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:4000/api/settings');
      form.setFieldsValue({
        headerText: response.data.headerText || 'GEFCO LOJİSTİK',
      });
    } catch (error) {
      message.error('Ayarlar yüklenemedi');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (values: HeaderSettingsData) => {
    try {
      setSaving(true);
      await axios.put('http://localhost:4000/api/settings', values, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      message.success('Header ayarları başarıyla kaydedildi');
    } catch (error) {
      message.error('Kayıt başarısız');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Spin />;

  return (
    <div style={{ padding: '24px' }}>
      <Card title="Header Ayarları" style={{ maxWidth: 800 }}>
        <Form form={form} layout="vertical" onFinish={handleSave}>
          <Form.Item
            label="Header Metni (Logo Yanında Gösterilecek)"
            name="headerText"
            rules={[{ required: true, message: 'Header metni gerekli' }]}
          >
            <Input
              placeholder="GEFCO LOJİSTİK"
              size="large"
            />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={saving} size="large">
              Kaydet
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
