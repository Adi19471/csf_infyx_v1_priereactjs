import { useEffect } from 'react'
import { Outlet, useLocation, useNavigation } from 'react-router-dom'
import { useIdleTimer } from 'react-idle-timer'
import { AppSidebar } from '../components/AppSidebar'
import { AppNavbar } from '../components/AppNavbar'
import { BottomNav } from '../components/BottomNav'
import { ThemeCustomizer } from '../components/ThemeCustomizer'
import { SearchOverlay } from '../components/SearchOverlay'
import { CommandPalette } from '../components/CommandPalette'
import { AiAssistant } from '../components/AiAssistant'
import { LoadingBar } from '../components/ui/LoadingBar'
import { useAppStore } from '../store/useAppStore'

export function AppLayout() {
  const location = useLocation()
  const navigation = useNavigation()
  const logout = useAppStore((state) => state.logout)
  const notify = useAppStore((state) => state.notify)
  const theme = useAppStore((state) => state.theme)
  const sidebarCollapsed = useAppStore((state) => state.sidebarCollapsed)

  useIdleTimer({
    timeout: 1000 * 60 * 30,
    onIdle: () => {
      notify('Session timed out for security.')
      logout()
    },
  })

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        useAppStore.getState().setCommandOpen(true)
      }
      if (event.key === '/') {
        event.preventDefault()
        useAppStore.getState().setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className={`app-shell layout-${theme.layout} width-${theme.width} ${sidebarCollapsed ? 'is-sidebar-collapsed' : ''}`}>
      <LoadingBar watchKey={location.pathname} active={navigation.state !== 'idle'} />
      <div className="app-shapes" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <AppSidebar />
      <div className="app-main">
        <AppNavbar />
        <main className="page-shell">
          <Outlet />
        </main>
      </div>
      <BottomNav />
      <ThemeCustomizer />
      <SearchOverlay />
      <CommandPalette />
      <AiAssistant />
    </div>
  )
}
