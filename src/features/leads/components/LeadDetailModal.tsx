import { Modal, Descriptions, Tag, Space, Card } from 'antd';
import type { Lead } from '@/api/modules/leads';

interface LeadDetailModalProps {
  open: boolean;
  lead: Lead | null;
  onClose: () => void;
}

export default function LeadDetailModal({ open, lead, onClose }: LeadDetailModalProps) {
  if (!lead) return null;

  const getStatusTag = (status: Lead['status']) => {
    const statusMap = {
      new: { color: 'blue', text: '新线索' },
      qualified: { color: 'green', text: '已清洗' },
      disqualified: { color: 'red', text: '无效' },
      converted: { color: 'purple', text: '已转化' },
    };
    const config = statusMap[status];
    return <Tag color={config.color}>{config.text}</Tag>;
  };

  return (
    <Modal
      title="线索详情"
      open={open}
      onCancel={onClose}
      footer={null}
      width={800}
    >
      <Descriptions column={2} bordered>
        <Descriptions.Item label="公司名称">{lead.companyName}</Descriptions.Item>
        <Descriptions.Item label="状态">{getStatusTag(lead.status)}</Descriptions.Item>
        <Descriptions.Item label="联系人">{lead.contactName || '-'}</Descriptions.Item>
        <Descriptions.Item label="邮箱">{lead.email || '-'}</Descriptions.Item>
        <Descriptions.Item label="电话">{lead.phone || '-'}</Descriptions.Item>
        <Descriptions.Item label="网站">{lead.website || '-'}</Descriptions.Item>
        <Descriptions.Item label="行业">{lead.industry || '-'}</Descriptions.Item>
        <Descriptions.Item label="来源">{lead.source || '-'}</Descriptions.Item>
        <Descriptions.Item label="标签" span={2}>
          <Space>
            {lead.tags?.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            )) || '-'}
          </Space>
        </Descriptions.Item>
        <Descriptions.Item label="创建时间">{lead.createdAt}</Descriptions.Item>
        <Descriptions.Item label="更新时间">{lead.updatedAt}</Descriptions.Item>
      </Descriptions>

      <Card title="企业画像" className="mt-4">
        <p className="text-gray-500">待实现：智能清洗后的企业画像信息</p>
        <p className="text-sm text-gray-400 mt-2">
          系统将自动扫描企业邮箱、官网关键词，生成企业画像标签
        </p>
      </Card>
    </Modal>
  );
}

