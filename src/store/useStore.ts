import { create } from 'zustand';
import { Alert, alerts as initialAlerts } from '@/data/mockData';

interface AppState {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
  alerts: Alert[];
  acknowledgeAlert: (id: string) => void;
  sensorSort: { key: string; asc: boolean };
  setSensorSort: (key: string) => void;
  sensorPage: number;
  setSensorPage: (page: number) => void;
}

export const useStore = create<AppState>((set, get) => ({
  sidebarOpen: true,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  isAuthenticated: false,
  login: () => set({ isAuthenticated: true }),
  logout: () => set({ isAuthenticated: false }),
  alerts: initialAlerts,
  acknowledgeAlert: (id) =>
    set((s) => ({
      alerts: s.alerts.map((a) =>
        a.id === id ? { ...a, status: 'acknowledged' } : a
      ),
    })),
  sensorSort: { key: 'timestamp', asc: false },
  setSensorSort: (key) =>
    set((s) => ({
      sensorSort: {
        key,
        asc: s.sensorSort.key === key ? !s.sensorSort.asc : true,
      },
    })),
  sensorPage: 1,
  setSensorPage: (page) => set({ sensorPage: page }),
}));
