import { NavLink } from 'react-router-dom'
import { useMemo, useState } from 'react'
import {
  BarChart3,
  Boxes,
  ChevronDown,
  Container,
  FileText,
  History,
  LayoutDashboard,
  LogIn,
  LogOut,
  MapPinned,
  MonitorCog,
  Package,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Truck,
  Users,
  Activity,
  CircleDot,
} from 'lucide-react'
import { useAppStore } from '../store/useAppStore'

const menu = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  {
    label: 'Gate In',
    path: '/gate-in',
    icon: LogIn,
    children: [
      { label: 'Token Entry', path: '/gate-in/token-entry' },
      { label: 'Vehicle Check', path: '/gate-in/vehicle-check' },
      { label: 'Weigh Bridge', path: '/gate-in/weigh-bridge' },
    ],
  },
  {
    label: 'Gate Out',
    path: '/gate-out',
    icon: LogOut,
    children: [
      { label: 'Release Approval', path: '/gate-out/release-approval' },
      { label: 'Security Pass', path: '/gate-out/security-pass' },
      { label: 'Exit Register', path: '/gate-out/exit-register' },
    ],
  },
  {
    label: 'Containers',
    path: '/containers',
    icon: Container,
    children: [
      { label: 'Container Register', path: '/containers/register' },
      { label: 'Hold Management', path: '/containers/holds' },
      { label: 'Document Status', path: '/containers/documents' },
    ],
  },
  {
    label: 'Yard',
    path: '/yard',
    icon: MapPinned,
    children: [
      { label: 'Slot Planner', path: '/yard/slot-planner' },
      { label: 'Dwell Monitor', path: '/yard/dwell-monitor' },
      { label: 'Equipment Moves', path: '/yard/equipment-moves' },
    ],
  },
  {
    label: 'Vehicles',
    path: '/vehicles',
    icon: Truck,
    children: [
      { label: 'Trip Planner', path: '/vehicles/trip-planner' },
      { label: 'Driver Desk', path: '/vehicles/driver-desk' },
      { label: 'Parking Lanes', path: '/vehicles/parking-lanes' },
    ],
  },
  {
    label: 'Admin Console',
    path: '/admin-console',
    icon: MonitorCog,
    children: [
      { label: 'Screen Registry', path: '/admin-console/screen-registry' },
      { label: 'Security Policy', path: '/admin-console/security-policy' },
      { label: 'Integrations', path: '/admin-console/integrations' },
    ],
  },
  {
    label: 'Users',
    path: '/users',
    icon: Users,
    children: [
      { label: 'User Directory', path: '/users/directory' },
      { label: 'Invite Users', path: '/users/invite' },
      { label: 'Locked Accounts', path: '/users/locked' },
    ],
  },
  {
    label: 'Roles',
    path: '/roles',
    icon: ShieldCheck,
    children: [
      { label: 'Role Builder', path: '/roles/builder' },
      { label: 'Menu Mapping', path: '/roles/menu-mapping' },
    ],
  },
  {
    label: 'Permissions',
    path: '/permissions',
    icon: SlidersHorizontal,
    children: [
      { label: 'Screen Matrix', path: '/permissions/screen-matrix' },
      { label: 'Button Rules', path: '/permissions/button-rules' },
    ],
  },
  {
    label: 'Reports',
    path: '/reports',
    icon: BarChart3,
    children: [
      { label: 'Gate Reports', path: '/reports/gate' },
      { label: 'Yard Reports', path: '/reports/yard' },
      { label: 'Audit Reports', path: '/reports/audit' },
    ],
  },
  {
    label: 'Files',
    path: '/files',
    icon: FileText,
    children: [
      { label: 'Upload Center', path: '/files/upload-center' },
      { label: 'Document Library', path: '/files/document-library' },
    ],
  },
  {
    label: 'Audit Logs',
    path: '/audit-logs',
    icon: History,
    children: [
      { label: 'Login Events', path: '/audit-logs/login-events' },
      { label: 'Export History', path: '/audit-logs/export-history' },
    ],
  },
  {
    label: 'Activity',
    path: '/activity-monitoring',
    icon: Activity,
    children: [
      { label: 'Live Monitor', path: '/activity-monitoring/live' },
      { label: 'Task Queue', path: '/activity-monitoring/tasks' },
    ],
  },
  {
    label: 'Inventory',
    path: '/inventory',
    icon: Boxes,
    children: [
      { label: 'Stock Ledger', path: '/inventory/stock-ledger' },
      { label: 'Reorder Alerts', path: '/inventory/reorder-alerts' },
    ],
  },
  {
    label: 'System Config',
    path: '/system-config',
    icon: Package,
    children: [
      { label: 'App Settings', path: '/system-config/app-settings' },
      { label: 'Workflow Rules', path: '/system-config/workflow-rules' },
    ],
  },
  { label: 'Settings', path: '/settings', icon: Settings },
]

export function AppSidebar() {
  const collapsed = useAppStore((state) => state.sidebarCollapsed)
  const mobileSidebar = useAppStore((state) => state.mobileSidebar)
  const setMobileSidebar = useAppStore((state) => state.setMobileSidebar)
  const theme = useAppStore((state) => state.theme)
  const isHorizontal = theme.layout === 'horizontal'
  const initialOpen = useMemo(() => {
    const path = window.location.pathname
    return menu.find((item) => item.children?.some((child) => path === child.path) || path === item.path)?.label
  }, [])
  const [openGroup, setOpenGroup] = useState(initialOpen)
  const [dropdownStyle, setDropdownStyle] = useState(null)
  const handleParentClick = (event, item, isOpen) => {
    if (isHorizontal) {
      event.preventDefault()
      const rect = event.currentTarget.getBoundingClientRect()
      const width = 248
      setDropdownStyle({
        left: `${Math.max(12, Math.min(rect.left, window.innerWidth - width - 12))}px`,
        top: `${rect.bottom + 2}px`,
      })
    }
    setOpenGroup(isOpen ? null : item.label)
    setMobileSidebar(false)
  }

  return (
    <aside className={`sidebar ${collapsed ? 'is-collapsed' : ''} ${mobileSidebar ? 'is-open' : ''} style-${theme.sidebarStyle}`}>
      <div className="sidebar-brand">
        <span className="brand-mark">OC</span>
        <strong>Octopus CFS</strong>
      </div>
      <nav className="sidebar-nav" aria-label="Main navigation">
        {menu.map((item) => {
          const Icon = item.icon
          const isOpen = openGroup === item.label
          if (item.children?.length) {
            return (
              <div className={`nav-group ${isOpen ? 'is-open' : ''}`} key={item.path}>
                <NavLink to={item.path} onClick={(event) => handleParentClick(event, item, isOpen)} className={({ isActive }) => `nav-item nav-parent ${isActive ? 'active' : ''}`}>
                  <Icon size={18} aria-hidden="true" />
                  <span>{item.label}</span>
                  <ChevronDown className="nav-caret" size={15} aria-hidden="true" />
                </NavLink>
                <div className="nav-submenu" style={isHorizontal && isOpen ? dropdownStyle : undefined}>
                  {item.children.map((child) => (
                    <NavLink key={child.path} to={child.path} onClick={() => setMobileSidebar(false)} className={({ isActive }) => `nav-subitem ${isActive ? 'active' : ''}`}>
                      <CircleDot size={12} aria-hidden="true" />
                      <span>{child.label}</span>
                    </NavLink>
                  ))}
                </div>
              </div>
            )
          }
          return (
            <NavLink key={item.path} to={item.path} onClick={() => setMobileSidebar(false)} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <Icon size={18} aria-hidden="true" />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
}
