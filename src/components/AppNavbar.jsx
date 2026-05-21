import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Bell, ChevronDown, LogOut, Menu, Moon, Search, Settings, Sun, UserRound } from 'lucide-react'
import { Badge } from 'primereact/badge'
import { Menu as PrimeMenu } from 'primereact/menu'
import { Button } from 'primereact/button'
import { useRef } from 'react'
import { useAppStore } from '../store/useAppStore'

const modePalettes = {
  light: {
    mode: 'light',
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
  },
  dim: {
    mode: 'dim',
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
  },
  dark: {
    mode: 'dark',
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
  },
}
const modeCycle = { light: 'dim', dim: 'dark', dark: 'light' }

export function AppNavbar() {
  const menuRef = useRef(null)
  const navigate = useNavigate()
  const location = useLocation()
  const { auth, theme, setTheme, toggleSidebar, setMobileSidebar, setSearchOpen, logout, notifications } = useAppStore()
  const unread = notifications.filter((item) => !item.read).length
  const crumb = location.pathname.split('/').filter(Boolean).join(' / ') || 'dashboard'

  const items = [
    { label: 'Profile', icon: 'pi pi-user', command: () => navigate('/profile') },
    { label: 'Settings', icon: 'pi pi-cog', command: () => navigate('/settings') },
    { separator: true },
    { label: 'Logout', icon: 'pi pi-sign-out', command: () => logout() },
  ]

  return (
    <header className={`topbar style-${theme.navbarStyle}`}>
      <div className="topbar-left">
        <Button icon={<Menu size={18} />} rounded text aria-label="Toggle navigation" onClick={() => (innerWidth < 960 ? setMobileSidebar(true) : toggleSidebar())} />
        <div>
          <span className="breadcrumb">{crumb}</span>
          <h2>Octopus CFS</h2>
        </div>
      </div>
      <div className="topbar-actions">
        <button className="search-trigger" type="button" onClick={() => setSearchOpen(true)}>
          <Search size={16} />
          <span>Search modules, reports, users</span>
        </button>
        <Button icon={theme.mode === 'dark' ? <Sun size={17} /> : <Moon size={17} />} rounded text aria-label="Toggle color mode" onClick={() => setTheme(modePalettes[modeCycle[theme.mode] || 'dark'])} />
        <Link to="/notifications" className="icon-btn" aria-label="Notifications">
          <Bell size={18} />
          {unread > 0 && <Badge value={unread} severity="danger" />}
        </Link>
        <button type="button" className="profile-chip" onClick={(event) => menuRef.current.toggle(event)}>
          <span>{auth.user?.avatar || 'U'}</span>
          <strong>{auth.user?.name}</strong>
          <ChevronDown size={15} />
        </button>
        <PrimeMenu model={items} popup ref={menuRef} />
        <Button icon={<Settings size={17} />} rounded severity="secondary" aria-label="Open settings" onClick={() => window.dispatchEvent(new Event('open-theme-customizer'))} />
        <Button icon={<LogOut size={17} />} rounded text severity="danger" aria-label="Logout" onClick={logout} />
        <UserRound className="sr-only" />
      </div>
    </header>
  )
}
