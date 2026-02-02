import { Card, List, Tag, Button, Space } from 'antd';
import { BulbOutlined, RightOutlined } from '@ant-design/icons';
import type { CrossSellOpportunity } from '@/types/business';

interface CrossSellRecommendationProps {
  opportunities: CrossSellOpportunity[];
  onAction: (opportunity: CrossSellOpportunity) => void;
}

export default function CrossSellRecommendation({ opportunities, onAction }: CrossSellRecommendationProps) {
  const getPriorityColor = (priority: CrossSellOpportunity['priority']) => {
    const colorMap = {
      low: 'default',
      medium: 'orange',
      high: 'red',
    };
    return colorMap[priority];
  };

  return (
    <Card title="交叉销售推荐" extra={<BulbOutlined />}>
      <List
        dataSource={opportunities}
        renderItem={(item) => (
          <List.Item
            actions={[
              <Button type="link" onClick={() => onAction(item)}>
                查看详情 <RightOutlined />
              </Button>,
            ]}
          >
            <List.Item.Meta
              title={
                <Space>
                  {item.title}
                  <Tag color={getPriorityColor(item.priority)}>{item.priority}</Tag>
                </Space>
              }
              description={
                <div>
                  <p className="mb-1">{item.description}</p>
                  <p className="text-sm text-gray-500">
                    <strong>推荐服务：</strong>
                    {item.recommendedService}
                  </p>
                  <p className="text-sm text-gray-400 mt-1">
                    <strong>原因：</strong>
                    {item.reason}
                  </p>
                </div>
              }
            />
          </List.Item>
        )}
      />
    </Card>
  );
}

