import { Table, Tag, Button, Space, Input, Select } from 'antd';
import { SearchOutlined, EyeOutlined, CheckOutlined, CloseOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { useState } from 'react';
import type { Lead } from '@/api/modules/leads';

const { Search } = Input;
const { Option } = Select;

interface LeadsTableProps {
  leads: Lead[];
  loading?: boolean;
  onView: (lead: Lead) => void;
  onQualify: (lead: Lead, isValid: boolean) => void;
  onClaim: (lead: Lead) => void;
}

export default function LeadsTable({ leads, loading, onView, onQualify, onClaim }: LeadsTableProps) {
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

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

  const columns: ColumnsType<Lead> = [
    {
      title: '公司名称',
      dataIndex: 'companyName',
      key: 'companyName',
      width: 200,
    },
    {
      title: '联系人',
      dataIndex: 'contactName',
      key: 'contactName',
      width: 120,
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      key: 'email',
      width: 180,
    },
    {
      title: '电话',
      dataIndex: 'phone',
      key: 'phone',
      width: 120,
    },
    {
      title: '来源',
      dataIndex: 'source',
      key: 'source',
      width: 120,
      render: (source) => <Tag>{source || '未知'}</Tag>,
    },
    {
      title: '标签',
      dataIndex: 'tags',
      key: 'tags',
      width: 200,
      render: (tags: string[]) => (
        <Space>
          {tags?.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </Space>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status) => getStatusTag(status),
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      fixed: 'right' as const,
      render: (_, record) => (
        <Space>
          <Button type="link" icon={<EyeOutlined />} onClick={() => onView(record)}>
            查看
          </Button>
          {record.status === 'new' && (
            <>
              <Button
                type="link"
                icon={<CheckOutlined />}
                onClick={() => onQualify(record, true)}
              >
                有效
              </Button>
              <Button
                type="link"
                danger
                icon={<CloseOutlined />}
                onClick={() => onQualify(record, false)}
              >
                无效
              </Button>
              {!record.assignedTo && (
                <Button type="link" onClick={() => onClaim(record)}>
                  领取
                </Button>
              )}
            </>
          )}
        </Space>
      ),
    },
  ];

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      !searchText ||
      lead.companyName.toLowerCase().includes(searchText.toLowerCase()) ||
      lead.contactName?.toLowerCase().includes(searchText.toLowerCase()) ||
      lead.email?.toLowerCase().includes(searchText.toLowerCase());
    const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      <div className="mb-4 flex gap-4">
        <Search
          placeholder="搜索公司名称、联系人、邮箱"
          allowClear
          style={{ width: 300 }}
          onSearch={setSearchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <Select
          value={statusFilter}
          onChange={setStatusFilter}
          style={{ width: 150 }}
        >
          <Option value="all">全部状态</Option>
          <Option value="new">新线索</Option>
          <Option value="qualified">已清洗</Option>
          <Option value="disqualified">无效</Option>
          <Option value="converted">已转化</Option>
        </Select>
      </div>
      <Table
        columns={columns}
        dataSource={filteredLeads}
        loading={loading}
        rowKey="id"
        scroll={{ x: 1200 }}
        pagination={{
          pageSize: 20,
          showSizeChanger: true,
          showTotal: (total) => `共 ${total} 条`,
        }}
      />
    </div>
  );
}

