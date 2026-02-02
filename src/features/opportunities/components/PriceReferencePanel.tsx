import { Card, Statistic, Tag, Divider } from 'antd';
import { DollarOutlined, RiseOutlined, FallOutlined } from '@ant-design/icons';

interface PriceReferencePanelProps {
  route: string;
  containerType: string;
}

export default function PriceReferencePanel({ route, containerType }: PriceReferencePanelProps) {
  // Mock 数据 - 实际应该从 API 获取
  const historicalData = {
    minPrice: 4500,
    maxPrice: 5800,
    avgPrice: 5200,
    recentPrice: 5100,
    trend: 'up' as 'up' | 'down' | 'stable',
  };

  const marketData = {
    currentMarketPrice: 5300,
    competitorLow: 4800,
    competitorHigh: 5500,
  };

  return (
    <Card title="价格参考" size="small">
      <div className="space-y-4">
        <div>
          <div className="text-sm text-gray-500 mb-2">历史成交价区间</div>
          <div className="flex items-center gap-2">
            <Statistic
              value={historicalData.minPrice}
              prefix={<DollarOutlined />}
              valueStyle={{ fontSize: 16, color: '#52c41a' }}
            />
            <span className="text-gray-400">-</span>
            <Statistic
              value={historicalData.maxPrice}
              prefix={<DollarOutlined />}
              valueStyle={{ fontSize: 16, color: '#ff4d4f' }}
            />
          </div>
          <div className="mt-2">
            <span className="text-sm text-gray-600">平均价格: </span>
            <Tag color="blue">¥{historicalData.avgPrice}</Tag>
          </div>
          <div className="mt-1">
            <span className="text-sm text-gray-600">最近成交: </span>
            <Tag color={historicalData.trend === 'up' ? 'red' : 'green'}>
              ¥{historicalData.recentPrice}
              {historicalData.trend === 'up' ? (
                <RiseOutlined className="ml-1" />
              ) : (
                <FallOutlined className="ml-1" />
              )}
            </Tag>
          </div>
        </div>

        <Divider className="my-3" />

        <div>
          <div className="text-sm text-gray-500 mb-2">当前市场参考价</div>
          <Statistic
            title="市场价"
            value={marketData.currentMarketPrice}
            prefix={<DollarOutlined />}
            valueStyle={{ fontSize: 20, color: '#1890ff' }}
          />
          <div className="mt-2 text-xs text-gray-500">
            竞对报价区间: ¥{marketData.competitorLow} - ¥{marketData.competitorHigh}
          </div>
        </div>

        <div className="mt-4 p-2 bg-blue-50 rounded text-xs text-gray-600">
          <strong>提示：</strong>建议报价在 ¥{historicalData.minPrice} - ¥{historicalData.maxPrice}{' '}
          区间内，以确保竞争力
        </div>
      </div>
    </Card>
  );
}

