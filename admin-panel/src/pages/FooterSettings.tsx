import { useEffect, useState } from 'react';
import { Card, Form, Input, Button, Spin, message } from 'antd';
import axios from 'axios';

interface FooterSettingsData {
  footerText: string;
}

export default function FooterSettingsPage() {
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
        footerText: response.data.footerText || '© 2024 GEFCO LOJİSTİK. Tüm hakları saklıdır.',
      });
    } catch (error) {
      message.error('Ayarlar yüklenemedi');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (values: FooterSettingsData) => {
    try {
      setSaving(true);
      await axios.put('http://localhost:4000/api/settings', values, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      message.success('Footer ayarları başarıyla kaydedildi');
    } catch (error) {
      message.error('Kayıt başarısız');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Spin />;

  return (
    <div style={{ padding: '24px' }}>
      <Card title="Footer Ayarları" style={{ maxWidth: 800 }}>
        <Form form={form} layout="vertical" onFinish={handleSave}>
          <Form.Item
            label="Footer Metni (Telif Hakkı ve Diğer Bilgiler)"
            name="footerText"
            rules={[{ required: true, message: 'Footer metni gerekli' }]}
          >
            <Input.TextArea
              placeholder="© 2024 GEFCO LOJİSTİK. Tüm hakları saklıdır."
              rows={3}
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
