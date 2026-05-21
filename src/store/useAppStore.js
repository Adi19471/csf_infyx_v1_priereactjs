import { createRef } from 'react'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { currentUser, notifications } from '../data/mockData'

const defaultTheme = {
  mode: 'light',
  preset: 'harbor',
  fontFamily: 'Poppins, Inter, system-ui, sans-serif',
  fontSize: 14,
  radius: 8,
  formStyle: 'outlined',
  loaderStyle: 'orbit',
  shapeAnimation: false,
  fastMode: true,
  primary: '#0f5ea8',
  accent: '#0f766e',
  warning: '#b7791f',
  danger: '#b42318',
  success: '#047857',
  ground: '#eef3f8',
  card: '#ffffff',
  strong: '#f8fbff',
  sidebar: '#132238',
  sidebarText: '#d8e4f2',
  navbar: '#ffffff',
  text: '#172033',
  muted: '#64748b',
  border: '#cfd8e5',
  glow: 'rgba(15, 94, 168, 0.18)',
  sidebarStyle: 'solid',
  navbarStyle: 'elevated',
  layout: 'static',
  width: 'fluid',
  compact: false,
  rtl: false,
  animations: false,
  highContrast: false,
}

export const useAppStore = create(
  persist(
    (set, get) => ({
      toastRef: createRef(),
      auth: {
        user: currentUser,
        token: 'mock.jwt.access.token',
        refreshToken: 'mock.jwt.refresh.token',
        expiresAt: Date.now() + 1000 * 60 * 45,
      },
      theme: defaultTheme,
      sidebarCollapsed: false,
      mobileSidebar: false,
      searchOpen: false,
      commandOpen: false,
      notifications,
      dashboardWidgets: ['kpis', 'revenue', 'transactions', 'timeline', 'analytics', 'files'],
      setTheme: (patch) => set((state) => ({ theme: { ...state.theme, ...patch } })),
      resetTheme: () => set({ theme: defaultTheme }),
      toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      setSidebarCollapsed: (value) => set({ sidebarCollapsed: value }),
      setMobileSidebar: (value) => set({ mobileSidebar: value }),
      setSearchOpen: (value) => set({ searchOpen: value }),
      setCommandOpen: (value) => set({ commandOpen: value }),
      setWidgets: (dashboardWidgets) => set({ dashboardWidgets }),
      markNotificationRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((item) => (item.id === id ? { ...item, read: true } : item)),
        })),
      notify: (message) => {
        const ref = get().toastRef
        ref.current?.show({ life: 3500, severity: 'success', summary: 'Octopus CFS', detail: message })
      },
      login: (payload) => set({ auth: payload }),
      logout: () => set({ auth: { user: null, token: null, refreshToken: null, expiresAt: null } }),
    }),
    {
      name: 'erp-flow-state',
      partialize: (state) => ({
        auth: state.auth,
        theme: state.theme,
        sidebarCollapsed: state.sidebarCollapsed,
        dashboardWidgets: state.dashboardWidgets,
        notifications: state.notifications,
      }),
    },
  ),
)
