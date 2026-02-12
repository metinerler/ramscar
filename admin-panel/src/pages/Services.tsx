import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, message, Space, Card, Select, Checkbox } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { servicesAPI } from '../api/client';

// Bootstrap Icons listesi
const BOOTSTRAP_ICONS = [
  { label: 'Box Arrow In Right', value: 'bi-box-arrow-in-right' },
  { label: 'Box Arrow Right', value: 'bi-box-arrow-right' },
  { label: 'Rocket', value: 'bi-rocket' },
  { label: 'Graph Up', value: 'bi-graph-up' },
  { label: 'Shield Check', value: 'bi-shield-check' },
  { label: 'Check Circle', value: 'bi-check-circle' },
  { label: 'Clipboard', value: 'bi-clipboard' },
  { label: 'File Text', value: 'bi-file-text' },
  { label: 'Briefcase', value: 'bi-briefcase' },
  { label: 'Box', value: 'bi-box' },
  { label: 'Airplane', value: 'bi-airplane' },
  { label: 'Globe', value: 'bi-globe' },
  { label: 'Telephone', value: 'bi-telephone' },
  { label: 'Chat Dots', value: 'bi-chat-dots' },
  { label: 'Lock', value: 'bi-lock' },
  { label: 'Gear', value: 'bi-gear' },
  { label: 'People', value: 'bi-people' },
  { label: 'Pin Map', value: 'bi-pin-map' },
  { label: 'Hourglass Split', value: 'bi-hourglass-split' },
  { label: 'Cash Coin', value: 'bi-cash-coin' },
];

interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  slug?: string;
  link?: string;
  featured?: boolean;
}

const ServicesPage: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    setLoading(true);
    try {
      const response = await servicesAPI.getAll();
      setServices(response.data);
    } catch (error) {
      message.warning('Backend\'den yüklenemedi, demo veriler gösteriliyor');
      // Demo veriler
      setServices([
        {
          id: '1',
          icon: 'bi-box-arrow-in-right',
          title: 'İthalat İşlemleri',
          description: 'Tüm ithalat süreçlerinizi baştan sona profesyonel şekilde yönetiyoruz.',
          slug: 'ithalat-islemleri',
          featured: true
        },
        {
          id: '2',
          icon: 'bi-box-arrow-right',
          title: 'İhracat İşlemleri',
          description: 'İhracat gümrük işlemlerinizi hızlı ve güvenli şekilde gerçekleştiriyoruz.',
          slug: 'ihracat-islemleri',
          featured: true
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingId(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (record: Service) => {
    setEditingId(record.id);
    form.setFieldsValue(record);
    setIsModalVisible(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await servicesAPI.delete(id);
      setServices(services.filter(s => s.id !== id));
      message.success('Hizmet silindi!');
    } catch (error) {
      message.error('Silme hatası');
    }
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      
      if (editingId) {
        await servicesAPI.update(editingId, values);
        setServices(services.map(s => s.id === editingId ? { ...s, ...values } : s));
        message.success('Hizmet güncellendi!');
      } else {
        const response = await servicesAPI.create(values);
        const newService = response.data;
        setServices([...services, newService]);
        message.success('Hizmet oluşturuldu!');
      }
      setIsModalVisible(false);
      fetchServices();
    } catch (error) {
      console.error('İşlem hatası:', error);
      message.error('İşlem başarısız');
    }
  };

  const columns = [
    {
      title: 'İkon',
      dataIndex: 'icon',
      key: 'icon',
      width: 80,
      render: (icon: string) => (
        <div style={{ fontSize: '24px', color: '#000' }}>
          <i className={`bi ${icon}`}></i>
        </div>
      ),
    },
    {
      title: 'Başlık',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'İşlemler',
      key: 'actions',
      width: 150,
      render: (_: any, record: Service) => (
        <Space>
          <Button type="primary" icon={<EditOutlined />} onClick={() => handleEdit(record)} size="small" />
          <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(record.id)} size="small" />
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h2>Hizmetler Yönetimi</h2>

      <div style={{ marginBottom: 16 }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          Yeni Hizmet Ekle
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={services}
        rowKey="id"
        loading={loading}
        pagination={{ pageSize: 10 }}
        expandable={{
          expandedRowRender: (record) => (
            <Card>
              <p><strong>Açıklama:</strong> {record.description}</p>
            </Card>
          ),
        }}
      />

      <Modal
        title={editingId ? 'Hizmet Düzenle' : 'Yeni Hizmet Ekle'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        width={700}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="icon" label="İkon" rules={[{ required: true, message: 'İkon seçiniz' }]}>
            <Select 
              placeholder="İkon seçiniz..."
              options={BOOTSTRAP_ICONS.map(icon => ({
                value: icon.value,
                label: (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <i className={`bi ${icon.value}`} style={{ fontSize: '18px', color: '#000' }}></i>
                    <span>{icon.label}</span>
                  </div>
                )
              }))}
              filterOption={(input, option) =>
                (option?.label?.props?.children?.[1]?.props?.children ?? '').toLowerCase().includes(input.toLowerCase())
              }
            />
          </Form.Item>
          <Form.Item name="title" label="Başlık" rules={[{ required: true }]}>
            <Input placeholder="İthalat İşlemleri" />
          </Form.Item>
          <Form.Item name="description" label="Açıklama" rules={[{ required: true }]}>
            <Input.TextArea placeholder="Tüm ithalat süreçlerinizi baştan sona profesyonel şekilde yönetiyoruz." />
          </Form.Item>
          <Form.Item name="slug" label="Slug (Otomatik)">
            <Input placeholder="ithalat-islemleri" />
          </Form.Item>
          <Form.Item name="link" label="Link (İsteğe Bağlı)">
            <Input placeholder="https://example.com/hizmetler/ithalat" />
          </Form.Item>
          <Form.Item name="featured" valuePropName="checked">
            <Checkbox>Anasayfada göster (Öncelik)</Checkbox>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ServicesPage;
