import { Card, Table, Button, Tag, Space, Alert } from 'antd';
import { DownloadOutlined, PlusOutlined, TrophyOutlined, ArrowUpOutlined, ArrowDownOutlined, CheckCircleOutlined } from '@ant-design/icons';
import type { QuotationItem } from '@/api/modules/portal';

interface ComparisonTableProps {
  quotations: QuotationItem[];
  route: string;
  containerType: string;
  onAddCompetitor?: () => void;
}

export default function ComparisonTable({ quotations, route, containerType, onAddCompetitor }: ComparisonTableProps) {
  const columns = [
    {
      title: '供应商',
      dataIndex: 'supplier',
      key: 'supplier',
      render: (supplier: string, record: QuotationItem) => (
        <div className="flex items-center">
          <span className="font-medium">{supplier}</span>
          {record.isOurCompany && (
            <Tag color="blue" className="ml-2">
              我司
            </Tag>
          )}
          {record.price === lowestPrice && (
            <Tag color="gold" className="ml-2" icon={<TrophyOutlined />}>
              最低价
            </Tag>
          )}
        </div>
      ),
    },
    {
      title: '报价',
      dataIndex: 'price',
      key: 'price',
      render: (price: number, record: QuotationItem) => (
        <span className={`font-bold ${record.price === lowestPrice ? 'text-green-600' : ''}`}>
          {record.currency} {price.toLocaleString()}
        </span>
      ),
      sorter: (a: QuotationItem, b: QuotationItem) => a.price - b.price,
    },
    {
      title: '差价分析',
      key: 'diff',
      render: (_: any, record: QuotationItem) => {
        if (!ourCompanyQuote) return '-';
        if (record.isOurCompany) return <Tag>基准</Tag>;
        
        const diff = record.price - ourCompanyQuote.price;
        const isCheaper = diff < 0;
        
        return (
          <span className={isCheaper ? 'text-green-600' : 'text-red-500'}>
            {isCheaper ? <ArrowDownOutlined /> : <ArrowUpOutlined />} 
            {Math.abs(diff).toLocaleString()}
          </span>
        );
      }
    },
    {
      title: '有效期',
      dataIndex: 'validUntil',
      key: 'validUntil',
      render: (date: string) => (date ? new Date(date).toLocaleDateString() : '-'),
    },
    {
      title: '备注',
      dataIndex: 'notes',
      key: 'notes',
      render: (notes: string) => <span className="text-gray-500 text-sm">{notes || '-'}</span>,
    },
  ];

  const sortedQuotations = [...quotations].sort((a, b) => a.price - b.price);
  const lowestPrice = sortedQuotations[0]?.price;
  const ourCompanyQuote = quotations.find((q) => q.isOurCompany);

  return (
    <Card
      title={
        <div className="flex items-center gap-2">
           <TrophyOutlined className="text-yellow-500" />
           <span>报价对比分析</span>
        </div>
      }
      extra={
        <Space>
          <Button type="primary" ghost icon={<PlusOutlined />} onClick={onAddCompetitor}>
            录入竞对报价
          </Button>
          <Button icon={<DownloadOutlined />} onClick={() => alert('导出比价表功能待实现')}>
            导出
          </Button>
        </Space>
      }
      className="shadow-sm"
    >
      <div className="mb-6 bg-orange-50 p-4 rounded-lg border border-orange-100 flex flex-wrap justify-between items-center gap-4">
        <div className="flex gap-6 text-sm">
          <div>
            <span className="text-gray-500">航线：</span>
            <span className="font-semibold text-gray-800">{route}</span>
          </div>
          <div>
            <span className="text-gray-500">箱型：</span>
            <span className="font-semibold text-gray-800">{containerType}</span>
          </div>
        </div>
        
        {ourCompanyQuote && lowestPrice && (
           <div className="text-sm">
             {ourCompanyQuote.price === lowestPrice ? (
               <span className="text-green-600 font-medium flex items-center gap-1">
                 <CheckCircleOutlined /> 我司报价目前最具优势
               </span>
             ) : (
               <span className="text-red-500 font-medium">
                 比最低价高出 {ourCompanyQuote.currency} {(ourCompanyQuote.price - lowestPrice).toLocaleString()}
               </span>
             )}
           </div>
        )}
      </div>

      <Table
        columns={columns}
        dataSource={sortedQuotations}
        rowKey="id"
        pagination={false}
        rowClassName={(record) => {
          if (record.isOurCompany) return 'bg-blue-50/50';
          if (record.price === lowestPrice && !record.isOurCompany) return 'bg-green-50/30';
          return '';
        }}
      />
      
      {!ourCompanyQuote && (
        <Alert
          message="尚未录入我司报价"
          description="请联系您的销售经理获取最新报价，以便生成对比分析。"
          type="warning"
          showIcon
          className="mt-4"
        />
      )}
    </Card>
  );
}


