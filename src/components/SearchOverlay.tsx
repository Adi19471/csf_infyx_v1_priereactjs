import { Dialog } from 'primereact/dialog'
import { AutoComplete } from 'primereact/autocomplete'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '../store/useAppStore'
import { adminScreens, reportCatalog, transactions, users } from '../data/mockData'

const records = [
  { label: 'Dashboard', type: 'Page', meta: 'Control center', path: '/dashboard' },
  { label: 'Gate In', type: 'Module', meta: 'Token, check, weigh bridge', path: '/gate-in' },
  { label: 'Gate Out', type: 'Module', meta: 'Approval, security pass, exit', path: '/gate-out' },
  { label: 'Container Management', type: 'Module', meta: 'Register, holds, documents', path: '/containers' },
  { label: 'Yard Management', type: 'Module', meta: 'Slots, dwell, equipment', path: '/yard' },
  { label: 'Vehicle Management', type: 'Module', meta: 'Trips, drivers, parking', path: '/vehicles' },
  { label: 'Admin Console', type: 'Admin', meta: 'Screens, users, invoices, policies', path: '/admin-console' },
  { label: 'User Management', type: 'Admin', meta: 'Directory and access', path: '/users' },
  { label: 'Finance Reports', type: 'Report', meta: 'Invoices and exports', path: '/reports' },
  { label: 'Inventory Module', type: 'Module', meta: 'Stock ledger and reorder', path: '/inventory' },
  { label: 'System Configurations', type: 'Admin', meta: 'Application settings', path: '/system-config' },
  ...users.map((user) => ({ label: user.name, type: 'User', meta: `${user.role} / ${user.status}`, path: '/users' })),
  ...transactions.slice(0, 12).map((invoice) => ({ label: invoice.id, type: 'Invoice', meta: `${invoice.customer} / ${invoice.status}`, path: '/admin-console' })),
  ...adminScreens.map((screen) => ({ label: screen.screen, type: 'Screen', meta: `${screen.module} / ${screen.status}`, path: '/admin-console' })),
  ...reportCatalog.map((report) => ({ label: report.report, type: 'Report', meta: `${report.module} / ${report.status}`, path: '/reports' })),
]

export function SearchOverlay() {
  const navigate = useNavigate()
  const open = useAppStore((state) => state.searchOpen)
  const setOpen = useAppStore((state) => state.setSearchOpen)
  const [suggestions, setSuggestions] = useState(records.slice(0, 12))

  return (
    <Dialog header="Spotlight Search" visible={open} onHide={() => setOpen(false)} modal className="search-dialog">
      <div className="spotlight-shell">
      <AutoComplete
        autoFocus
        field="label"
        suggestions={suggestions}
        completeMethod={(event) => {
          const term = event.query.toLowerCase()
          setSuggestions(records.filter((item) => `${item.label} ${item.type} ${item.meta}`.toLowerCase().includes(term)).slice(0, 14))
        }}
        onSelect={(event) => {
          navigate(event.value.path)
          setOpen(false)
        }}
        placeholder="Search pages, users, reports, transactions"
        itemTemplate={(item) => (
          <div className="spotlight-result">
            <span>{item.type}</span>
            <strong>{item.label}</strong>
            <small>{item.meta}</small>
          </div>
        )}
        className="w-full"
      />
      <div className="spotlight-tags" aria-hidden="true">
        <span>Users</span>
        <span>Invoices</span>
        <span>Reports</span>
        <span>Admin screens</span>
      </div>
      </div>
    </Dialog>
  )
}
