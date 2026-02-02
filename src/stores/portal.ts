import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ClientPortalConfig {
  clientId: string;
  showQuotation: boolean;
  showTracking: boolean;
  showWallet: boolean;
  allowedContentIds: string[]; // 允许查看的内容ID列表
}

interface PortalStore {
  // 存储所有客户的配置，key 为 clientId
  clientConfigs: Record<string, ClientPortalConfig>;
  // 当前预览/操作的客户ID（用于预览模式）
  previewClientId: string | null;
  
  // 更新特定客户的配置
  updateClientConfig: (clientId: string, config: Partial<ClientPortalConfig>) => void;
  // 设置预览客户
  setPreviewClientId: (id: string | null) => void;
  // 获取指定客户的配置（如果没有则返回默认值）
  getClientConfig: (clientId: string) => ClientPortalConfig;
}

const DEFAULT_CONFIG: Omit<ClientPortalConfig, 'clientId'> = {
  showQuotation: true,
  showTracking: true,
  showWallet: true,
  allowedContentIds: [],
};

export const usePortalStore = create<PortalStore>()(
  persist(
    (set, get) => ({
      clientConfigs: {},
      previewClientId: null,

      updateClientConfig: (clientId, newConfig) =>
        set((state) => {
          const currentConfig = state.clientConfigs[clientId] || { ...DEFAULT_CONFIG, clientId };
          return {
            clientConfigs: {
              ...state.clientConfigs,
              [clientId]: { ...currentConfig, ...newConfig },
            },
          };
        }),

      setPreviewClientId: (id) => set({ previewClientId: id }),

      getClientConfig: (clientId) => {
        const state = get();
        const stored = state.clientConfigs[clientId];
        // 这里的合并确保了如果 store 中缺少某些新字段（如 showWallet），会使用 DEFAULT_CONFIG 中的默认值
        return stored ? { ...DEFAULT_CONFIG, ...stored } : { ...DEFAULT_CONFIG, clientId };
      },
    }),
    {
      name: 'portal-client-storage',
      version: 1, // 升级版本号以触发迁移
      migrate: (persistedState: any, version) => {
        if (version === 0) {
          // 版本 0 -> 1 迁移：确保所有现有配置开启 showWallet
          const newClientConfigs = { ...persistedState.clientConfigs };
          Object.keys(newClientConfigs).forEach(key => {
            newClientConfigs[key] = {
              ...DEFAULT_CONFIG,
              ...newClientConfigs[key],
              showWallet: true, // 强制开启
            };
          });
          return {
            ...persistedState,
            clientConfigs: newClientConfigs,
          };
        }
        return persistedState;
      },
    }
  )
);
