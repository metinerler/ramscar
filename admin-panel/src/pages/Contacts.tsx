import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, message, Space, Tag, Select, Spin } from 'antd';
import { CheckOutlined, DeleteOutlined, EyeOutlined, PlusOutlined } from '@ant-design/icons';
import { contactsAPI } from '../api/client';

interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  updatedAt?: string;
}

const SERVICES = ['İthalat İşlemleri', 'İhracat İşlemleri', 'Transit İşlemler', 'Antrepo Hizmetleri', 'Danışmanlık', 'Diğer'];

const ContactsPage: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedContact, setSelectedContact] = useState<any>(null);
  const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
  const [isFormModalVisible, setIsFormModalVisible] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    setLoading(true);
    try {
      const response = await contactsAPI.getAll();
      setContacts(response.data);
    } catch (error) {
      message.warning('Backend\'den yüklenemedi');
      setContacts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (id: string) => {
    try {
      await contactsAPI.markAsRead(id);
      message.success('Okundu işaretlendi!');
      fetchContacts();
    } catch (error) {
      message.error('İşlem başarısız');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await contactsAPI.delete(id);
      message.success('Mesaj silindi!');
      fetchContacts();
    } catch (error) {
      message.error('Silme hatası');
    }
  };

  const handleViewDetails = (record: any) => {
    setSelectedContact(record);
    setIsDetailModalVisible(true);
  };

  const handleAddContact = () => {
    form.resetFields();
    setIsFormModalVisible(true);
  };

  const handleFormSubmit = async () => {
    try {
      await form.validateFields();
      message.info('Bu veriler frontend iletişim formundan otomatik olarak kaydedilir');
      setIsFormModalVisible(false);
      form.resetFields();
    } catch (error) {
      console.log('Form validation failed');
    }
  };

  const getServiceTag = (service: string) => {
    const colors: any = {
      'İthalat İşlemleri': 'blue',
      'İhracat İşlemleri': 'green',
      'Transit İşlemler': 'orange',
      'Antrepo Hizmetleri': 'purple',
      'Danışmanlık': 'cyan',
      'Diğer': 'default'
    };
    return <Tag color={colors[service] || 'default'}>{service}</Tag>;
  };

  const columns = [
    { 
      title: 'Ad', 
      dataIndex: 'name', 
      key: 'name',
      width: 150
    },
    { 
      title: 'Firma', 
      dataIndex: 'company', 
      key: 'company',
      width: 150
    },
    { 
      title: 'Email', 
      dataIndex: 'email', 
      key: 'email',
      width: 150
    },
    { 
      title: 'Hizmet', 
      dataIndex: 'service', 
      key: 'service',
      render: (text: string) => getServiceTag(text)
    },
    {
      title: 'Durum',
      dataIndex: 'isRead',
      key: 'isRead',
      render: (text: boolean) => <Tag color={text ? 'green' : 'orange'}>{text ? 'Okundu' : 'Okunmadı'}</Tag>,
    },
    {
      title: 'İşlemler',
      key: 'actions',
      render: (_: any, record: any) => (
        <Space>
          <Button icon={<EyeOutlined />} onClick={() => handleViewDetails(record)} size="small" />
          {!record.isRead && <Button icon={<CheckOutlined />} onClick={() => handleMarkAsRead(record.id)} size="small" />}
          <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(record.id)} size="small" />
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ marginBottom: 16 }}>
        <h2>Teklifler</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAddContact}>
          Yeni İletişim Kaydı Ekle
        </Button>
      </div>

      <Spin spinning={loading}>
        <Table
          columns={columns}
          dataSource={contacts}
          loading={loading}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Spin>

      {/* Detay Modal */}
      <Modal
        title="İletişim Detayı"
        open={isDetailModalVisible}
        onCancel={() => setIsDetailModalVisible(false)}
        footer={null}
        width={700}
      >
        {selectedContact && (
          <div>
            <p>
              <strong>Ad:</strong> {selectedContact.name}
            </p>
            <p>
              <strong>Firma:</strong> {selectedContact.company}
            </p>
            <p>
              <strong>Email:</strong> {selectedContact.email}
            </p>
            <p>
              <strong>Telefon:</strong> {selectedContact.phone}
            </p>
            <p>
              <strong>Hizmet Türü:</strong> {getServiceTag(selectedContact.service)}
            </p>
            <p>
              <strong>Mesaj:</strong>
            </p>
            <p style={{ whiteSpace: 'pre-wrap', backgroundColor: '#f5f5f5', padding: '10px', borderRadius: '4px' }}>
              {selectedContact.message}
            </p>
            <p>
              <strong>Tarih:</strong> {new Date(selectedContact.createdAt).toLocaleString('tr-TR')}
            </p>
          </div>
        )}
      </Modal>

      {/* Form Modal */}
      <Modal
        title="Yeni İletişim Kaydı Ekle"
        open={isFormModalVisible}
        onOk={handleFormSubmit}
        onCancel={() => setIsFormModalVisible(false)}
        width={700}
        okText="Kaydet"
        cancelText="İptal"
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="Ad Soyad" rules={[{ required: true, message: 'Ad gerekli' }]}>
            <Input placeholder="Ad Soyad" />
          </Form.Item>

          <Form.Item name="company" label="Firma Adı" rules={[{ required: true, message: 'Firma adı gerekli' }]}>
            <Input placeholder="Firma Adı" />
          </Form.Item>

          <Form.Item name="email" label="E-posta" rules={[{ required: true, type: 'email', message: 'Geçerli email gerekli' }]}>
            <Input placeholder="E-posta" />
          </Form.Item>

          <Form.Item name="phone" label="Telefon" rules={[{ required: true, message: 'Telefon gerekli' }]}>
            <Input placeholder="Telefon" />
          </Form.Item>

          <Form.Item name="service" label="Hizmet Türü" rules={[{ required: true, message: 'Hizmet seçin' }]}>
            <Select placeholder="Hizmet Türü seçin">
              {SERVICES.map(svc => (
                <Select.Option key={svc} value={svc}>{svc}</Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="message" label="Mesaj" rules={[{ required: true, message: 'Mesaj gerekli' }]}>
            <Input.TextArea placeholder="Mesajınız" rows={5} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ContactsPage;
