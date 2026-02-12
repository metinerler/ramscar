import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, message, Space, Tag, Select, DatePicker, Upload, Spin } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, UploadOutlined } from '@ant-design/icons';
import { blogAPI } from '../api/client';
import dayjs from 'dayjs';

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image: string;
  date: string;
  readTime: number;
  published: boolean;
  createdAt?: string;
  updatedAt?: string;
}

const CATEGORIES = ['Mevzuat', 'Güncel', 'Rehber', 'Haber', 'Duyuru'];

const BlogPage: React.FC = () => {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const response = await blogAPI.getAll();
      setBlogs(response.data);
    } catch (error) {
      message.warning('Backend\'den yüklenemedi');
      setBlogs([]);
    } finally {
      setLoading(false);
    }
  };

  const calculateReadTime = (content: string): number => {
    const wordCount = content.split(/\s+/).length;
    return Math.max(1, Math.ceil(wordCount / 200)); // 200 kelime/dakika
  };

  const formatDate = (date: any): string => {
    if (!date) return '';
    if (typeof date === 'string') return date;
    return dayjs(date).format('DD MMMM YYYY');
  };

  const handleAdd = () => {
    setEditingId(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (record: BlogPost) => {
    setEditingId(record.id);
    form.setFieldsValue({
      title: record.title,
      slug: record.slug,
      content: record.content,
      excerpt: record.excerpt,
      category: record.category,
      date: record.date ? dayjs(record.date) : undefined,
      image: record.image,
    });
    setIsModalVisible(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await blogAPI.delete(id);
      setBlogs(blogs.filter(b => b.id !== id));
      message.success('Blog yazısı silindi!');
    } catch (error) {
      message.error('Silme hatası');
    }
  };

  const handleImageUpload = async (file: File) => {
    setUploadingImage(true);
    try {
      // Basit base64 encode - gerçekte CloudStorage kullanılabilir
      const reader = new FileReader();
      reader.onload = () => {
        form.setFieldValue('image', reader.result as string);
        message.success('Görsel yüklendi!');
        setUploadingImage(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      message.error('Görsel yükleme hatası');
      setUploadingImage(false);
    }
    return false;
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      
      // Slug oluştur (başlıktan)
      const slug = values.title
        .toLowerCase()
        .replace(/[ç]/g, 'c')
        .replace(/[ğ]/g, 'g')
        .replace(/[ı]/g, 'i')
        .replace(/[ö]/g, 'o')
        .replace(/[ş]/g, 's')
        .replace(/[ü]/g, 'u')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

      // Okuma süresini otomatik hesapla
      const readTime = calculateReadTime(values.content);

      // Tarih formatını belirle
      const dateStr = values.date ? formatDate(values.date) : formatDate(new Date());

      const blogData = {
        ...values,
        slug,
        readTime,
        date: dateStr,
        published: true,
      };

      if (editingId) {
        await blogAPI.update(editingId, blogData);
        setBlogs(blogs.map(b => b.id === editingId ? { ...b, ...blogData } : b));
        message.success('Blog güncellendi!');
      } else {
        const response = await blogAPI.create(blogData);
        setBlogs([...blogs, response.data]);
        message.success('Blog oluşturuldu!');
      }
      
      setIsModalVisible(false);
      fetchBlogs();
    } catch (error: any) {
      message.error(error.message || 'İşlem başarısız');
    }
  };

  const columns = [
    {
      title: 'Başlık',
      dataIndex: 'title',
      key: 'title',
      width: 300,
    },
    {
      title: 'Kategori',
      dataIndex: 'category',
      key: 'category',
      render: (text: string) => <Tag color="blue">{text}</Tag>,
    },
    {
      title: 'Okuma Süresi',
      dataIndex: 'readTime',
      key: 'readTime',
      render: (text: number) => `${text} dk`,
    },
    {
      title: 'Tarih',
      dataIndex: 'date',
      key: 'date',
      width: 150,
      render: (text: string) => text || '-',
    },
    {
      title: 'İşlemler',
      key: 'actions',
      render: (_: any, record: BlogPost) => (
        <Space>
          <Button type="primary" icon={<EditOutlined />} onClick={() => handleEdit(record)} size="small" />
          <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(record.id)} size="small" />
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h2>Blog Yazıları Yönetimi</h2>
      <div style={{ marginBottom: 16 }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          Yeni Blog Yazısı Ekle
        </Button>
      </div>

      <Spin spinning={loading}>
        <Table
          columns={columns}
          dataSource={blogs}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Spin>

      <Modal
        title={editingId ? 'Blog Yazısı Düzenle' : 'Yeni Blog Yazısı Ekle'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        width={800}
        okText="Kaydet"
        cancelText="İptal"
      >
        <Form form={form} layout="vertical">
          <Form.Item name="title" label="Başlık" rules={[{ required: true, message: 'Başlık gerekli' }]}>
            <Input placeholder="Blog başlığı" />
          </Form.Item>

          <Form.Item name="category" label="Kategori" rules={[{ required: true }]}>
            <Select placeholder="Kategori seçin">
              {CATEGORIES.map(cat => (
                <Select.Option key={cat} value={cat}>{cat}</Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="content" label="İçerik" rules={[{ required: true, message: 'İçerik gerekli' }]}>
            <Input.TextArea 
              placeholder="Blog yazısının tam içeriği" 
              rows={6}
              maxLength={10000}
              showCount
            />
          </Form.Item>

          <Form.Item name="excerpt" label="Özet" rules={[{ required: true }]}>
            <Input.TextArea 
              placeholder="Blog yazısının kısa özeti" 
              rows={2}
              maxLength={500}
              showCount
            />
          </Form.Item>

          <Form.Item name="date" label="Yayın Tarihi" rules={[{ required: true }]}>
            <DatePicker 
              placeholder="Tarih seçin"
              style={{ width: '100%' }}
            />
          </Form.Item>

          <Form.Item name="image" label="Görsel URL">
            <Input 
              placeholder="https://images.unsplash.com/..."
              addonAfter={
                <Upload
                  beforeUpload={handleImageUpload}
                  showUploadList={false}
                  accept="image/*"
                >
                  <Button 
                    type="text" 
                    icon={<UploadOutlined />}
                    loading={uploadingImage}
                    size="small"
                  >
                    Yükle
                  </Button>
                </Upload>
              }
            />
          </Form.Item>

          <div style={{ 
            padding: '10px', 
            backgroundColor: '#f0f2f5', 
            borderRadius: '4px',
            marginTop: '10px'
          }}>
            <small>
              <strong>Not:</strong> Slug otomatik oluşturulur. Okuma süresi içerik uzunluğundan hesaplanır.
              Tarih seçilmezse bugün kaydedilir.
            </small>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default BlogPage;
