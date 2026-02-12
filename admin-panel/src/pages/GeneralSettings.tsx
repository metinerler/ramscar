import { useEffect, useState } from 'react';
import { Card, Form, Input, Button, Spin, message, Tabs, Space, Row, Col, Divider } from 'antd';
import axios from 'axios';

export default function SiteSettingsPage() {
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
      form.setFieldsValue(response.data);
    } catch (error) {
      message.error('Ayarlar yüklenemedi');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (values: any) => {
    try {
      setSaving(true);
      await axios.put('http://localhost:4000/api/settings', values, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      message.success('Ayarlar başarıyla kaydedildi');
      fetchSettings();
    } catch (error) {
      message.error('Kayıt başarısız');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Spin />;

  const tabItems = [
    {
      key: 'header',
      label: 'Header Ayarları',
      children: (
        <Form form={form} layout="vertical" onFinish={handleSave}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Logo URL"
                name="headerLogo"
              >
                <Input placeholder="https://example.com/logo.png" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Header Metni (Logo Yanında)"
                name="headerText"
              >
                <Input placeholder="GEFCO LOJİSTİK" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Header Background Rengi"
                name="headerBgColor"
              >
                <Input type="color" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Header Text Rengi"
                name="headerTextColor"
              >
                <Input type="color" />
              </Form.Item>
            </Col>
          </Row>

          <Divider />
          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit" loading={saving}>
                Kaydet
              </Button>
              <Button onClick={fetchSettings}>İptal</Button>
            </Space>
          </Form.Item>
        </Form>
      ),
    },
    {
      key: 'footer',
      label: 'Footer Ayarları',
      children: (
        <Form form={form} layout="vertical" onFinish={handleSave}>
          <Form.Item
            label="Footer Açıklaması"
            name="footerDescription"
          >
            <Input.TextArea rows={2} placeholder="Şirket hakkında kısa açıklama" />
          </Form.Item>

          <Form.Item
            label="Footer Telif Hakkı Metni"
            name="footerText"
          >
            <Input.TextArea rows={2} placeholder="© 2024 GEFCO LOJİSTİK. Tüm hakları saklıdır." />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Footer Background Rengi"
                name="footerBgColor"
              >
                <Input type="color" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Footer Text Rengi"
                name="footerTextColor"
              >
                <Input type="color" />
              </Form.Item>
            </Col>
          </Row>

          <Divider />
          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit" loading={saving}>
                Kaydet
              </Button>
              <Button onClick={fetchSettings}>İptal</Button>
            </Space>
          </Form.Item>
        </Form>
      ),
    },
    {
      key: 'buttons',
      label: 'Buton Ayarları',
      children: (
        <Form form={form} layout="vertical" onFinish={handleSave}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Primary Buton Rengi"
                name="primaryButtonColor"
              >
                <Input type="color" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Primary Buton Hover Rengi"
                name="primaryButtonHoverColor"
              >
                <Input type="color" />
              </Form.Item>
            </Col>
          </Row>

          <Divider />
          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit" loading={saving}>
                Kaydet
              </Button>
              <Button onClick={fetchSettings}>İptal</Button>
            </Space>
          </Form.Item>
        </Form>
      ),
    },
    {
      key: 'contact',
      label: 'İletişim Bilgileri',
      children: (
        <Form form={form} layout="vertical" onFinish={handleSave}>
          <Form.Item
            label="Adres"
            name="address"
          >
            <Input.TextArea rows={3} placeholder="Şirket adresini girin" />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Telefon 1"
                name="phone1"
              >
                <Input placeholder="+90 (212) 555 0000" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Telefon 2"
                name="phone2"
              >
                <Input placeholder="+90 (555) 123 4567" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="E-posta 1"
                name="email1"
              >
                <Input type="email" placeholder="info@gefco.com" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="E-posta 2"
                name="email2"
              >
                <Input type="email" placeholder="destek@gefco.com" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Çalışma Saatleri (Hafta İçi)"
                name="workingHoursWeekday"
              >
                <Input placeholder="09:00 - 18:00" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Acil Durum Saatleri"
                name="workingHoursEmergency"
              >
                <Input placeholder="7/24 Hizmet" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            label="Google Maps Embed URL"
            name="mapEmbedUrl"
          >
            <Input.TextArea rows={4} placeholder="Google Maps embed URL'sini girin" />
          </Form.Item>

          <Divider />
          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit" loading={saving}>
                Kaydet
              </Button>
              <Button onClick={fetchSettings}>İptal</Button>
            </Space>
          </Form.Item>
        </Form>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px' }}>
      <Card title="Site Ayarları">
        <Tabs items={tabItems} />
      </Card>
    </div>
  );
}
