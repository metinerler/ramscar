import { useEffect, useState } from 'react';
import { Card, Form, Input, Button, Spin, message, Space, Tabs, Table, Modal, Switch } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import axios from 'axios';

interface SettingsData {
  id: string;
  address: string;
  phone1: string;
  phone2: string;
  email1: string;
  email2: string;
  workingHoursWeekday: string;
  workingHoursEmergency: string;
  mapEmbedUrl: string;
}

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  order: number;
  published: boolean;
}

export default function SettingsPage() {
  const [settingsForm] = Form.useForm();
  const [faqForm] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [faqModalVisible, setFaqModalVisible] = useState(false);
  const [editingFaqId, setEditingFaqId] = useState<string | null>(null);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      setLoading(true);
      const [settingsRes, faqRes] = await Promise.all([
        axios.get('http://localhost:4000/api/settings'),
        axios.get('http://localhost:4000/api/faq/admin/all', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }),
      ]);
      settingsForm.setFieldsValue(settingsRes.data);
      setFaqs(faqRes.data);
    } catch (error) {
      message.error('Veriler yüklenemedi');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSettings = async (values: any) => {
    try {
      setSaving(true);
      await axios.put('http://localhost:4000/api/settings', values, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      message.success('Ayarlar başarıyla kaydedildi');
      fetchAll();
    } catch (error) {
      message.error('Ayarlar kaydedilemedi');
    } finally {
      setSaving(false);
    }
  };

  const handleAddFaq = () => {
    faqForm.resetFields();
    setEditingFaqId(null);
    setFaqModalVisible(true);
  };

  const handleEditFaq = (record: FaqItem) => {
    faqForm.setFieldsValue(record);
    setEditingFaqId(record.id);
    setFaqModalVisible(true);
  };

  const handleDeleteFaq = async (id: string) => {
    Modal.confirm({
      title: 'Silme İşlemi',
      content: `Bu SSS'i silmek istediğinizden emin misiniz?`,
      okText: 'Evet',
      cancelText: 'Hayır',
      onOk: async () => {
        try {
          await axios.delete(`http://localhost:4000/api/faq/${id}`, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
          });
          message.success('SSS başarıyla silindi');
          fetchAll();
        } catch (error) {
          message.error('SSS silinemedi');
        }
      },
    });
  };

  const handleSaveFaq = async (values: any) => {
    try {
      if (editingFaqId) {
        await axios.put(`http://localhost:4000/api/faq/${editingFaqId}`, values, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        message.success('SSS başarıyla güncellendi');
      } else {
        await axios.post('http://localhost:4000/api/faq', values, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        message.success('SSS başarıyla eklendi');
      }
      setFaqModalVisible(false);
      fetchAll();
    } catch (error) {
      message.error('İşlem başarısız');
    }
  };

  const faqColumns = [
    {
      title: 'Soru',
      dataIndex: 'question',
      key: 'question',
      width: '40%',
    },
    {
      title: 'Cevap',
      dataIndex: 'answer',
      key: 'answer',
      width: '35%',
      render: (text: string) => text.substring(0, 50) + '...',
    },
    {
      title: 'Sıra',
      dataIndex: 'order',
      key: 'order',
      width: '10%',
    },
    {
      title: 'Yayınlı',
      dataIndex: 'published',
      key: 'published',
      width: '10%',
      render: (published: boolean) => published ? 'Evet' : 'Hayır',
    },
    {
      title: 'İşlemler',
      key: 'actions',
      width: '15%',
      render: (_: any, record: FaqItem) => (
        <Space>
          <Button type="primary" size="small" icon={<EditOutlined />} onClick={() => handleEditFaq(record)} />
          <Button danger size="small" icon={<DeleteOutlined />} onClick={() => handleDeleteFaq(record.id)} />
        </Space>
      ),
    },
  ];

  if (loading) return <Spin />;

  return (
    <div style={{ padding: '24px' }}>
      <Tabs
        items={[
          {
            key: 'settings',
            label: 'İletişim Bilgileri',
            children: (
              <Card title="Site İletişim Ayarları">
                <Form
                  form={settingsForm}
                  layout="vertical"
                  onFinish={handleSaveSettings}
                >
                  <Form.Item
                    label="Adres"
                    name="address"
                    rules={[{ required: true, message: 'Adres gerekli' }]}
                  >
                    <Input.TextArea rows={3} placeholder="Şirket adresini girin" />
                  </Form.Item>

                  <Form.Item
                    label="Telefon 1"
                    name="phone1"
                    rules={[{ required: true, message: 'Telefon 1 gerekli' }]}
                  >
                    <Input placeholder="+90 (212) 555 0000" />
                  </Form.Item>

                  <Form.Item
                    label="Telefon 2"
                    name="phone2"
                  >
                    <Input placeholder="+90 (555) 123 4567" />
                  </Form.Item>

                  <Form.Item
                    label="E-posta 1"
                    name="email1"
                    rules={[{ required: true, message: 'E-posta 1 gerekli' }]}
                  >
                    <Input type="email" placeholder="info@gefco.com" />
                  </Form.Item>

                  <Form.Item
                    label="E-posta 2"
                    name="email2"
                  >
                    <Input type="email" placeholder="destek@gefco.com" />
                  </Form.Item>

                  <Form.Item
                    label="Çalışma Saatleri (Hafta İçi)"
                    name="workingHoursWeekday"
                    rules={[{ required: true, message: 'Çalışma saatleri gerekli' }]}
                  >
                    <Input placeholder="09:00 - 18:00" />
                  </Form.Item>

                  <Form.Item
                    label="Acil Durum Saatleri"
                    name="workingHoursEmergency"
                    rules={[{ required: true, message: 'Acil durum saatleri gerekli' }]}
                  >
                    <Input placeholder="7/24 Hizmet" />
                  </Form.Item>

                  <Form.Item
                    label="Google Maps Embed URL"
                    name="mapEmbedUrl"
                  >
                    <Input.TextArea rows={4} placeholder="Google Maps embed URL'sini girin" />
                  </Form.Item>

                  <Space>
                    <Button type="primary" htmlType="submit" loading={saving}>
                      Kaydet
                    </Button>
                  </Space>
                </Form>
              </Card>
            ),
          },
          {
            key: 'faq',
            label: 'SSS Yönetimi',
            children: (
              <Card title="Sık Sorulan Sorular" extra={<Button type="primary" icon={<PlusOutlined />} onClick={handleAddFaq}>Yeni SSS</Button>}>
                <Table
                  columns={faqColumns}
                  dataSource={faqs}
                  rowKey="id"
                  pagination={{ pageSize: 10 }}
                />
              </Card>
            ),
          },
        ]}
      />

      <Modal
        title={editingFaqId ? 'SSS Düzenle' : 'Yeni SSS'}
        open={faqModalVisible}
        onCancel={() => setFaqModalVisible(false)}
        footer={null}
      >
        <Form form={faqForm} layout="vertical" onFinish={handleSaveFaq}>
          <Form.Item
            label="Soru"
            name="question"
            rules={[{ required: true, message: 'Soru gerekli' }]}
          >
            <Input.TextArea rows={3} placeholder="Soruyu girin" />
          </Form.Item>

          <Form.Item
            label="Cevap"
            name="answer"
            rules={[{ required: true, message: 'Cevap gerekli' }]}
          >
            <Input.TextArea rows={5} placeholder="Cevabı girin" />
          </Form.Item>

          <Form.Item
            label="Sıra"
            name="order"
            initialValue={0}
          >
            <Input type="number" />
          </Form.Item>

          <Form.Item
            label="Yayınla"
            name="published"
            initialValue={true}
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>

          <Space>
            <Button type="primary" htmlType="submit">
              Kaydet
            </Button>
            <Button onClick={() => setFaqModalVisible(false)}>
              İptal
            </Button>
          </Space>
        </Form>
      </Modal>
    </div>
  );
}
