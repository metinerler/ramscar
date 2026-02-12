import React, { useEffect, useState } from 'react';
import { Card, Form, Input, Button, Table, Space, Modal, message, Spin, Switch } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import axios from 'axios';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  order: number;
  published: boolean;
}

export default function FaqPage() {
  const [form] = Form.useForm();
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    fetchFaqs();
  }, []);

  const fetchFaqs = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:4000/api/faq/admin/all', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      setFaqs(response.data);
    } catch (error) {
      message.error('SSS yüklenemedi');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    form.resetFields();
    setEditingId(null);
    setModalVisible(true);
  };

  const handleEdit = (record: FaqItem) => {
    form.setFieldsValue(record);
    setEditingId(record.id);
    setModalVisible(true);
  };

  const handleDelete = async (id: string) => {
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
          fetchFaqs();
        } catch (error) {
          message.error('SSS silinemedi');
        }
      },
    });
  };

  const handleSave = async (values: any) => {
    try {
      if (editingId) {
        await axios.put(`http://localhost:4000/api/faq/${editingId}`, values, {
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
      setModalVisible(false);
      fetchFaqs();
    } catch (error) {
      message.error('İşlem başarısız');
    }
  };

  const columns = [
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
          <Button type="primary" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)} />
          <Button danger size="small" icon={<DeleteOutlined />} onClick={() => handleDelete(record.id)} />
        </Space>
      ),
    },
  ];

  if (loading) return <Spin />;

  return (
    <div style={{ padding: '24px' }}>
      <Card title="Sık Sorulan Sorular (SSS)" extra={<Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>Yeni SSS</Button>}>
        <Table
          columns={columns}
          dataSource={faqs}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        title={editingId ? 'SSS Düzenle' : 'Yeni SSS'}
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleSave}>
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
            <Button onClick={() => setModalVisible(false)}>
              İptal
            </Button>
          </Space>
        </Form>
      </Modal>
    </div>
  );
}
