import { useEffect } from 'react'
import { useAppStore } from '../store/useAppStore'

export function ThemeBridge() {
  const theme = useAppStore((state) => state.theme)

  useEffect(() => {
    const root = document.documentElement
    const modePalette = theme.mode === 'dark'
      ? {
          ground: '#08111f',
          card: '#111c2d',
          strong: '#0d1726',
          sidebar: '#050b14',
          sidebarText: '#d8e4f2',
          navbar: '#0d1726',
          text: '#e8f1fb',
          muted: '#99aac1',
          border: '#26384f',
          glow: 'rgba(96, 165, 250, 0.22)',
        }
      : theme.mode === 'dim'
        ? {
            ground: '#111827',
            card: '#1f2937',
            strong: '#172033',
            sidebar: '#0f172a',
            sidebarText: '#dbeafe',
            navbar: '#172033',
            text: '#edf2f7',
            muted: '#a7b4c6',
            border: '#334155',
            glow: 'rgba(45, 212, 191, 0.18)',
          }
      : {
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
        }
    const fallback = {
      primary: '#0f5ea8',
      accent: '#0f766e',
      warning: '#b7791f',
      danger: '#b42318',
      success: '#047857',
      ground: theme.ground || modePalette.ground,
      card: theme.card || modePalette.card,
      strong: theme.strong || modePalette.strong,
      sidebar: theme.sidebar || modePalette.sidebar,
      sidebarText: theme.sidebarText || modePalette.sidebarText,
      navbar: theme.navbar || modePalette.navbar,
      text: theme.text || modePalette.text,
      muted: theme.muted || modePalette.muted,
      border: theme.border || modePalette.border,
      glow: theme.glow || modePalette.glow,
    }
    root.classList.toggle('dark', theme.mode === 'dark' || theme.mode === 'dim')
    root.classList.toggle('compact', theme.compact)
    root.classList.toggle('high-contrast', theme.highContrast)
    root.classList.toggle('shape-motion', theme.shapeAnimation !== false)
    root.classList.toggle('fast-mode', theme.fastMode === true)
    root.dataset.theme = theme.preset || 'harbor'
    root.dataset.layout = theme.layout || 'vertical'
    root.dataset.formStyle = theme.formStyle || 'outlined'
    root.dataset.loader = theme.loaderStyle || 'orbit'
    root.dir = theme.rtl ? 'rtl' : 'ltr'
    root.style.setProperty('--app-font-family', theme.fontFamily)
    root.style.setProperty('--app-font-size', `${theme.fontSize}px`)
    root.style.setProperty('--app-radius', `${theme.radius}px`)
    root.style.setProperty('--ui-radius', `${Math.min(theme.radius || 8, 8)}px`)
    root.style.setProperty('--primary-color', theme.primary || fallback.primary)
    root.style.setProperty('--accent-color', theme.accent || fallback.accent)
    root.style.setProperty('--warning-color', theme.warning || fallback.warning)
    root.style.setProperty('--danger-color', theme.danger || fallback.danger)
    root.style.setProperty('--success-color', theme.success || fallback.success)
    root.style.setProperty('--surface-ground', fallback.ground)
    root.style.setProperty('--surface-card', fallback.card)
    root.style.setProperty('--surface-strong', fallback.strong)
    root.style.setProperty('--sidebar-bg', fallback.sidebar)
    root.style.setProperty('--sidebar-text', fallback.sidebarText)
    root.style.setProperty('--navbar-bg', fallback.navbar)
    root.style.setProperty('--text-color', fallback.text)
    root.style.setProperty('--text-muted', fallback.muted)
    root.style.setProperty('--border-color', fallback.border)
    root.style.setProperty('--theme-glow', fallback.glow)
  }, [theme])

  return null
}
