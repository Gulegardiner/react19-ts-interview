import { create } from 'zustand';
import type { SystemInfo, UserProfile, UserRole } from '@/types/domain';
import { mockSystemInfo, mockUser } from '@/utils/mockData';

interface SessionState {
  user: UserProfile;
  systemInfo: SystemInfo;
  role: UserRole;
  setRole: (role: UserRole) => void;
  patchSystemInfo: (systemInfo: Partial<SystemInfo>) => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  user: mockUser,
  systemInfo: mockSystemInfo,
  role: mockUser.role,
  // 面试点：Zustand 只维护客户端状态；服务端列表数据交给 React Query，避免 Vuex 时代“大仓库”混放。
  setRole: (role) =>
    set((state) => ({
      role,
      user: { ...state.user, role },
    })),
  patchSystemInfo: (systemInfo) =>
    set((state) => ({
      systemInfo: { ...state.systemInfo, ...systemInfo },
    })),
}));
