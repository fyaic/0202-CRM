import { Card, List, Button, Tag, Space, Upload, message } from 'antd';
import { FileTextOutlined, DownloadOutlined, SendOutlined, UploadOutlined } from '@ant-design/icons';
import type { UploadProps } from 'antd';

export interface ContentMaterial {
  id: string;
  title: string;
  type: 'guide' | 'case' | 'brochure' | 'video' | 'solution'; // Added 'solution' based on mock data usage
  description: string;
  fileUrl?: string;
  sendCount?: number;
}

interface ContentLibraryProps {
  materials: ContentMaterial[];
  onSend: (material: ContentMaterial) => void;
}

export default function ContentLibrary({ materials, onSend }: ContentLibraryProps) {
  const getTypeTag = (type: ContentMaterial['type']) => {
    const tagMap = {
      guide: { color: 'blue', text: '指南' },
      case: { color: 'green', text: '案例' },
      brochure: { color: 'purple', text: '宣传册' },
      video: { color: 'orange', text: '视频' },
      solution: { color: 'cyan', text: '解决方案' },
    };
    const config = tagMap[type] || { color: 'default', text: '其他' };
    return <Tag color={config.color}>{config.text}</Tag>;
  };

  const uploadProps: UploadProps = {
    name: 'file',
    action: '/api/upload', // Mock upload URL
    headers: {
      authorization: 'authorization-text',
    },
    onChange(info) {
      if (info.file.status !== 'uploading') {
        console.log(info.file, info.fileList);
      }
      if (info.file.status === 'done') {
        message.success(`${info.file.name} 上传成功`);
      } else if (info.file.status === 'error') {
        message.error(`${info.file.name} 上传失败`);
      }
    },
    showUploadList: false,
  };

  return (
    <Card 
      title="内容军火库" 
      extra={
        <Upload {...uploadProps}>
          <Button icon={<UploadOutlined />}>上传新素材</Button>
        </Upload>
      }
    >
      <List
        dataSource={materials}
        renderItem={(material) => (
          <List.Item
            actions={[
              <Button
                key="download"
                type="text"
                icon={<DownloadOutlined />}
                onClick={() => {
                    message.success(`开始下载: ${material.title}`);
                    // window.open(material.fileUrl); // Mock download
                }}
              >
                下载
              </Button>,
              <Button
                key="send"
                type="link"
                icon={<SendOutlined />}
                onClick={() => onSend(material)}
              >
                发送给客户
              </Button>,
            ]}
          >
            <List.Item.Meta
              avatar={
                <div className="bg-gray-100 p-3 rounded-lg">
                    <FileTextOutlined style={{ fontSize: 24, color: '#1890ff' }} />
                </div>
              }
              title={
                <Space>
                  <span className="font-medium text-base">{material.title}</span>
                  {getTypeTag(material.type)}
                </Space>
              }
              description={
                <div className="mt-1">
                  <p className="text-gray-500 mb-2">{material.description}</p>
                  <Space size="small" className="text-xs text-gray-400">
                    <span>文件大小: 2.5MB</span>
                    <span>•</span>
                    <span>更新时间: 2023-10-25</span>
                    <span>•</span>
                    <span>已发送 {material.sendCount || 0} 次</span>
                  </Space>
                </div>
              }
            />
          </List.Item>
        )}
      />
    </Card>
  );
}

