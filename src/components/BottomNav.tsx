import { NavLink } from 'react-router-dom'
import { Bell, Home, Search, Settings } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'

export function BottomNav() {
  const setSearchOpen = useAppStore((state) => state.setSearchOpen)
  return (
    <nav className="bottom-nav" aria-label="Mobile navigation">
      <NavLink to="/dashboard"><Home size={19} /><span>Home</span></NavLink>
      <button type="button" onClick={() => setSearchOpen(true)}><Search size={19} /><span>Search</span></button>
      <NavLink to="/notifications"><Bell size={19} /><span>Alerts</span></NavLink>
      <NavLink to="/settings"><Settings size={19} /><span>Settings</span></NavLink>
    </nav>
  )
}
