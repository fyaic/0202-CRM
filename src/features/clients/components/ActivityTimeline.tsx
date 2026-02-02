import { Timeline, Card, Tag, Avatar } from 'antd';
import { FileTextOutlined, MailOutlined, PhoneOutlined, EyeOutlined } from '@ant-design/icons';

export interface Activity {
  id: string;
  type: 'email' | 'call' | 'document' | 'view';
  title: string;
  description?: string;
  timestamp: string;
  duration?: number; // 阅读时长（秒）
  status: 'sent' | 'read' | 'clicked' | 'completed';
}

interface ActivityTimelineProps {
  activities: Activity[];
}

export default function ActivityTimeline({ activities }: ActivityTimelineProps) {
  const getIcon = (type: Activity['type']) => {
    const iconMap = {
      email: <MailOutlined />,
      call: <PhoneOutlined />,
      document: <FileTextOutlined />,
      view: <EyeOutlined />,
    };
    return iconMap[type];
  };

  const getStatusTag = (status: Activity['status']) => {
    const statusMap = {
      sent: { color: 'default', text: '已发送' },
      read: { color: 'blue', text: '已阅读' },
      clicked: { color: 'green', text: '已点击' },
      completed: { color: 'success', text: '已完成' },
    };
    const config = statusMap[status];
    return <Tag color={config.color}>{config.text}</Tag>;
  };

  const formatDuration = (seconds?: number) => {
    if (!seconds) return '';
    if (seconds < 60) return `${seconds}秒`;
    const minutes = Math.floor(seconds / 60);
    return `${minutes}分钟`;
  };

  return (
    <Card title="客户互动时间轴">
      <Timeline
        items={activities.map((activity) => ({
          dot: <Avatar icon={getIcon(activity.type)} size="small" />,
          children: (
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold">{activity.title}</span>
                {getStatusTag(activity.status)}
              </div>
              {activity.description && (
                <p className="text-gray-600 text-sm mb-1">{activity.description}</p>
              )}
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <span>{new Date(activity.timestamp).toLocaleString()}</span>
                {activity.duration && (
                  <span>阅读时长: {formatDuration(activity.duration)}</span>
                )}
              </div>
            </div>
          ),
        }))}
      />
    </Card>
  );
}

