import { Button } from 'primereact/button'
import { lazy, Suspense, useState } from 'react'
import { EnterpriseDataTable } from '../../components/tables/EnterpriseDataTable'
import { EnterpriseDrawer } from '../../components/ui/EnterpriseDrawer'
import { StatStrip } from '../../components/ui/StatStrip'
import { roles } from '../../data/mockData'

const AdminInputForm = lazy(() => import('../../components/forms/AdminInputForm').then((module) => ({ default: module.AdminInputForm })))

export default function Roles() {
  const [open, setOpen] = useState(false)
  const roleRows = roles.map((role) => ({
    id: `ROLE-${role.id}`,
    role: role.name,
    users: role.users,
    screens: role.screens,
    status: role.status,
    menuAccess: role.name === 'Super Admin' ? 'All modules' : 'Limited modules',
  }))

  return (
    <div className="page-stack">
      <section className="page-heading"><div><span className="eyebrow">Dynamic role creation</span><h1>Roles</h1><p>Create roles, map menus, configure buttons, and control API middleware scopes.</p></div><Button label="Create role" icon="pi pi-plus" onClick={() => setOpen(true)} /></section>
      <StatStrip items={[{ label: 'Roles', value: roles.length, detail: 'configured' }, { label: 'Assigned users', value: roles.reduce((sum, role) => sum + role.users, 0), detail: 'total users' }, { label: 'Restricted roles', value: roles.filter((role) => role.status === 'Restricted').length, detail: 'review required' }, { label: 'Screens mapped', value: roles.reduce((sum, role) => sum + role.screens, 0), detail: 'permission links' }]} />
      <section className="role-grid">
        {roles.map((role) => (
          <article className="role-card" key={role.id}>
            <div>
              <span className={`status-pill ${role.status.toLowerCase()}`}>{role.status}</span>
              <h3>{role.name}</h3>
              <p>{role.name === 'Super Admin' ? 'Full system access profile' : 'Scoped access profile'}</p>
            </div>
            <div className="role-card-metrics">
              <span><strong>{role.users}</strong> users</span>
              <span><strong>{role.screens}</strong> screens</span>
            </div>
            <Button label="Configure" icon="pi pi-shield" outlined onClick={() => setOpen(true)} />
          </article>
        ))}
      </section>
      <EnterpriseDataTable rows={roleRows} title="Role Table Format" onNew={() => setOpen(true)} onRowOpen={() => setOpen(true)} />
      <EnterpriseDrawer visible={open} onHide={() => setOpen(false)} title="Create Role" subtitle="Full-width role setup with screen, menu, component, and API permission controls.">
        <Suspense fallback={<div className="drawer-form-loading">Loading form...</div>}>
          <AdminInputForm />
        </Suspense>
      </EnterpriseDrawer>
    </div>
  )
}
