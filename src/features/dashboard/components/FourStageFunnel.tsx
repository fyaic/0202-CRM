import React from 'react';
import { Card, Statistic, Tag, Tooltip } from 'antd';
import { ArrowDownOutlined, WarningOutlined } from '@ant-design/icons';
import type { FunnelStage } from '@/types/business';

interface FunnelStageData {
  stage: FunnelStage;
  name: string;
  count: number;
  target: number;
  conversionRate: number;
  color: string;
  icon: React.ReactNode;
  description: string;
}

interface FourStageFunnelProps {
  data: FunnelStageData[];
}

export default function FourStageFunnel({ data }: FourStageFunnelProps) {
  const totalConversion = data[data.length - 1].count / data[0].count * 100;

  return (
    <Card title="四段突破作战地图" className="h-full">
      <div className="flex flex-col h-full">
        <div className="text-center mb-8">
          <Statistic
            title="整体转化率"
            value={totalConversion}
            precision={1}
            suffix="%"
            valueStyle={{ color: '#ff6b35', fontSize: '2rem' }}
          />
        </div>

        <div className="flex-1 flex flex-col items-center space-y-2">
          {data.map((stage, index) => (
            <React.Fragment key={stage.stage}>
              <div 
                className="w-full relative p-4 rounded-lg border transition-all hover:shadow-md"
                style={{ 
                  borderColor: stage.color,
                  backgroundColor: `${stage.color}10`, // 10% opacity
                  width: `${100 - (index * 15)}%`, // 简单的漏斗宽度递减效果
                  minWidth: '200px'
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white"
                      style={{ backgroundColor: stage.color }}
                    >
                      {stage.icon}
                    </div>
                    <div>
                      <div className="font-bold text-gray-800">{stage.name}</div>
                      <div className="text-xs text-gray-500">{stage.description.split('：')[0]}</div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <Tooltip title={`目标: ${stage.target}`}>
                      <div className="text-xl font-bold" style={{ color: stage.color }}>
                        {stage.count}
                      </div>
                    </Tooltip>
                    <div className="text-xs text-gray-500">
                      转化率 {stage.conversionRate.toFixed(1)}%
                    </div>
                  </div>
                </div>
              </div>

              {index < data.length - 1 && (
                <div className="text-gray-300 py-1">
                  <ArrowDownOutlined style={{ fontSize: '16px' }} />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="mt-8 p-4 bg-orange-50 rounded-lg border border-orange-200">
          <div className="flex items-start gap-2">
            <WarningOutlined className="text-orange-500 mt-1" />
            <div>
              <div className="font-semibold text-orange-700 mb-1">作战建议</div>
              <div className="text-sm text-orange-600">
                当前"兴趣"阶段转化率偏低，建议加强内容军火库使用，发送更多行业案例和清关避坑指南。
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
