import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, message, Space, Tag, Spin } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import axios from 'axios';

interface Page {
  id: string;
  slug: string;
  title: string;
  description?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  heroImage?: string;
  published: boolean;
  createdAt: string;
}

const API_URL = 'http://localhost:4000/api';

const PagesPage: React.FC = () => {
  const [pages, setPages] = useState<Page[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchPages();
  }, []);

  const fetchPages = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/pages`);
      setPages(response.data);
    } catch (error) {
      message.warning('Sayfalar yüklenemedi');
      // Demo sayfalar
      setPages([
        {
          id: '1',
          slug: 'iletisim',
          title: 'İletişim',
          description: 'Bizimle iletişime geçin',
          heroTitle: 'İletişim',
          heroSubtitle: 'Gümrük işlemleriniz için bize ulaşın',
          published: true,
          createdAt: new Date().toISOString()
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

  const handleEdit = (record: Page) => {
    setEditingId(record.id);
    form.setFieldsValue(record);
    setIsModalVisible(true);
  };

  const handleDelete = async (id: string) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API_URL}/pages/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPages(pages.filter(p => p.id !== id));
      message.success('Sayfa silindi!');
    } catch (error) {
      message.error('Silme hatası');
    }
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      const token = localStorage.getItem('token');
      
      if (editingId) {
        await axios.put(`${API_URL}/pages/${editingId}`, values, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setPages(pages.map(p => p.id === editingId ? { ...p, ...values } : p));
        message.success('Sayfa güncellendi!');
      } else {
        const response = await axios.post(`${API_URL}/pages`, values, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setPages([...pages, response.data]);
        message.success('Sayfa oluşturuldu!');
      }
      
      setIsModalVisible(false);
      fetchPages();
    } catch (error) {
      message.error('İşlem başarısız');
    }
  };

  const columns = [
    {
      title: 'Başlık',
      dataIndex: 'title',
      key: 'title',
      width: 200,
    },
    {
      title: 'Slug',
      dataIndex: 'slug',
      key: 'slug',
      width: 150,
    },
    {
      title: 'Durum',
      dataIndex: 'published',
      key: 'published',
      render: (text: boolean) => <Tag color={text ? 'green' : 'orange'}>{text ? 'Yayında' : 'Taslak'}</Tag>,
    },
    {
      title: 'İşlemler',
      key: 'actions',
      render: (_: any, record: Page) => (
        <Space>
          <Button type="primary" icon={<EditOutlined />} onClick={() => handleEdit(record)} size="small" />
          <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(record.id)} size="small" />
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ marginBottom: 16 }}>
        <h2>Sayfa Yönetimi</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          Yeni Sayfa Ekle
        </Button>
      </div>

      <Spin spinning={loading}>
        <Table
          columns={columns}
          dataSource={pages}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Spin>

      <Modal
        title={editingId ? 'Sayfa Düzenle' : 'Yeni Sayfa Ekle'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        width={800}
        okText="Kaydet"
        cancelText="İptal"
      >
        <Form form={form} layout="vertical">
          <Form.Item name="title" label="Başlık" rules={[{ required: true, message: 'Başlık gerekli' }]}>
            <Input placeholder="Sayfa başlığı" />
          </Form.Item>

          <Form.Item name="slug" label="Slug" rules={[{ required: true, message: 'Slug gerekli' }]}>
            <Input placeholder="iletisim" />
          </Form.Item>

          <Form.Item name="description" label="Açıklama">
            <Input.TextArea placeholder="Sayfa açıklaması" rows={2} />
          </Form.Item>

          <Form.Item name="heroTitle" label="Hero Başlığı">
            <Input placeholder="Hero bölümü başlığı" />
          </Form.Item>

          <Form.Item name="heroSubtitle" label="Hero Açıklaması">
            <Input.TextArea placeholder="Hero bölümü açıklaması" rows={2} />
          </Form.Item>

          <Form.Item name="heroImage" label="Hero Görseli URL">
            <Input placeholder="https://images.unsplash.com/..." />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default PagesPage;
