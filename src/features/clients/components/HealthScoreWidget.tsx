import { Card, Progress, Tag, Statistic } from 'antd';
import { HeartOutlined, WarningOutlined } from '@ant-design/icons';
import type { HealthScore } from '@/types/business';

interface HealthScoreWidgetProps {
  healthScore: HealthScore;
}

export default function HealthScoreWidget({ healthScore }: HealthScoreWidgetProps) {
  const getRiskColor = (riskLevel: HealthScore['riskLevel']) => {
    const colorMap = {
      low: '#52c41a',
      medium: '#faad14',
      high: '#ff4d4f',
    };
    return colorMap[riskLevel];
  };

  const getRiskText = (riskLevel: HealthScore['riskLevel']) => {
    const textMap = {
      low: '低风险',
      medium: '中风险',
      high: '高风险',
    };
    return textMap[riskLevel];
  };

  return (
    <Card title="客户健康度评分" extra={<HeartOutlined />} className="h-full">
      <div className="flex flex-col items-center">
        <div className="text-center mb-6">
          <Progress
            type="circle"
            percent={healthScore.score}
            strokeColor={getRiskColor(healthScore.riskLevel)}
            format={(percent) => `${percent}分`}
            size={120}
          />
          <div className="mt-2">
            <Tag color={getRiskColor(healthScore.riskLevel)}>
              {getRiskText(healthScore.riskLevel)}
            </Tag>
          </div>
        </div>
        
        {healthScore.rfmScore && (
          <div className="w-full grid grid-cols-3 gap-2 text-center border-t pt-4">
            <Statistic
              title="最近购买 (R)"
              value={healthScore.rfmScore.recency}
              suffix="天前"
              valueStyle={{ fontSize: 16 }}
            />
            <Statistic
              title="购买频率 (F)"
              value={healthScore.rfmScore.frequency}
              suffix="次"
              valueStyle={{ fontSize: 16 }}
            />
            <Statistic
              title="购买金额 (M)"
              value={healthScore.rfmScore.monetary}
              prefix="¥"
              valueStyle={{ fontSize: 16 }}
            />
          </div>
        )}
      </div>
    </Card>
  );
}

