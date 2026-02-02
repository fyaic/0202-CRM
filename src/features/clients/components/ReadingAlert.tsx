import { Alert, Button, Space } from 'antd';
import { PhoneOutlined, CloseOutlined } from '@ant-design/icons';
import { useState } from 'react';

export interface ReadingAlert {
  id: string;
  clientName: string;
  contactName: string;
  documentName: string;
  readingDuration: number; // 秒
  timestamp: string;
  clientId: string;
}

interface ReadingAlertProps {
  alerts: ReadingAlert[];
  onCall: (alert: ReadingAlert) => void;
  onDismiss: (alertId: string) => void;
}

export default function ReadingAlert({ alerts, onCall, onDismiss }: ReadingAlertProps) {
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set());

  const formatDuration = (seconds: number) => {
    if (seconds < 60) return `${seconds}秒`;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}分${remainingSeconds}秒`;
  };

  const visibleAlerts = alerts.filter((alert) => !dismissedIds.has(alert.id));

  if (visibleAlerts.length === 0) {
    return null;
  }

  return (
    <div className="space-y-2 mb-4">
      {visibleAlerts.map((alert) => (
        <Alert
          key={alert.id}
          message={
            <div className="flex items-center justify-between">
              <div>
                <strong>{alert.contactName}</strong> 正在看你的{' '}
                <strong>{alert.documentName}</strong>，已阅读{' '}
                <strong className="text-red-500">{formatDuration(alert.readingDuration)}</strong>
                ，快打电话！
              </div>
              <Space>
                <Button
                  type="primary"
                  size="small"
                  icon={<PhoneOutlined />}
                  onClick={() => onCall(alert)}
                >
                  立即致电
                </Button>
                <Button
                  type="text"
                  size="small"
                  icon={<CloseOutlined />}
                  onClick={() => {
                    setDismissedIds((prev) => new Set([...prev, alert.id]));
                    onDismiss(alert.id);
                  }}
                />
              </Space>
            </div>
          }
          type="warning"
          showIcon
          closable={false}
          className="animate-pulse"
        />
      ))}
    </div>
  );
}

