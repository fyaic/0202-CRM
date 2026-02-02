// 通用类型定义

export type Status = 'active' | 'inactive' | 'pending' | 'completed' | 'cancelled';

export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export interface SelectOption {
  label: string;
  value: string | number;
  disabled?: boolean;
}

