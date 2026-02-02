import { Card, List, Tag, Button, Space, Badge } from 'antd';
import { ClockCircleOutlined, CheckCircleOutlined, PhoneOutlined, FileTextOutlined, UserOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import type { Task } from '@/types/business';

interface TodayTasksProps {
  tasks: Task[];
  onComplete: (taskId: string) => void;
}

export default function TodayTasks({ tasks, onComplete }: TodayTasksProps) {
  const navigate = useNavigate();

  const getTaskIcon = (type: Task['type']) => {
    const iconMap = {
      follow_up: <PhoneOutlined />,
      quotation: <FileTextOutlined />,
      lead_qualification: <UserOutlined />,
      other: <ClockCircleOutlined />,
    };
    return iconMap[type];
  };

  const getTaskTypeText = (type: Task['type']) => {
    const textMap = {
      follow_up: '需回访客户',
      quotation: '需跟进报价',
      lead_qualification: '线索清洗任务',
      other: '其他任务',
    };
    return textMap[type];
  };

  const getPriorityColor = (priority: Task['priority']) => {
    const colorMap = {
      urgent: 'red',
      high: 'orange',
      medium: 'blue',
      low: 'default',
    };
    return colorMap[priority];
  };

  const handleTaskClick = (task: Task) => {
    if (task.relatedType === 'client' && task.relatedId) {
      navigate(`/internal/clients`);
    } else if (task.relatedType === 'opportunity' && task.relatedId) {
      navigate(`/internal/opportunities`);
    } else if (task.relatedType === 'lead' && task.relatedId) {
      navigate(`/internal/leads`);
    }
  };

  const urgentTasks = tasks.filter((t) => !t.completed && t.priority === 'urgent');
  const todayTasks = tasks.filter((t) => !t.completed);

  return (
    <Card
      title={
        <Space>
          <span>今日任务</span>
          {urgentTasks.length > 0 && (
            <Badge count={urgentTasks.length} size="small" style={{ backgroundColor: '#ff4d4f' }} />
          )}
        </Space>
      }
      className="h-full"
    >
      {todayTasks.length === 0 ? (
        <div className="text-center text-gray-400 py-8">
          <CheckCircleOutlined style={{ fontSize: 48, color: '#52c41a' }} />
          <p className="mt-4">今日暂无待办任务</p>
        </div>
      ) : (
        <List
          dataSource={todayTasks}
          renderItem={(task) => (
            <List.Item
              className="cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => handleTaskClick(task)}
              actions={[
                <Button
                  type="link"
                  size="small"
                  onClick={(e) => {
                    e.stopPropagation();
                    onComplete(task.id);
                  }}
                >
                  完成
                </Button>,
              ]}
            >
              <List.Item.Meta
                avatar={
                  <div className="text-lg" style={{ color: getPriorityColor(task.priority) }}>
                    {getTaskIcon(task.type)}
                  </div>
                }
                title={
                  <Space>
                    <span>{task.title}</span>
                    <Tag color={getPriorityColor(task.priority)}>{task.priority}</Tag>
                    <Tag>{getTaskTypeText(task.type)}</Tag>
                  </Space>
                }
                description={
                  <div className="text-sm text-gray-500">
                    {task.dueDate && (
                      <span>
                        <ClockCircleOutlined className="mr-1" />
                        截止: {new Date(task.dueDate).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                }
              />
            </List.Item>
          )}
        />
      )}
    </Card>
  );
}

