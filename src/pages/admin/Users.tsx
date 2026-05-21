import { Button } from 'primereact/button'
import { lazy, Suspense, useState } from 'react'
import { EnterpriseDataTable } from '../../components/tables/EnterpriseDataTable'
import { EnterpriseDrawer } from '../../components/ui/EnterpriseDrawer'
import { StatStrip } from '../../components/ui/StatStrip'
import { adminScreens, users } from '../../data/mockData'

const AdminInputForm = lazy(() => import('../../components/forms/AdminInputForm').then((module) => ({ default: module.AdminInputForm })))

export default function Users() {
  const [open, setOpen] = useState(false)
  const [record, setRecord] = useState(null)
  const stats = [
    { label: 'Active users', value: users.filter((user) => user.status === 'Active').length, detail: 'currently enabled' },
    { label: 'Admin screens', value: adminScreens.length, detail: 'screen records' },
    { label: 'Locked users', value: users.filter((user) => user.status === 'Locked').length, detail: 'needs review' },
    { label: 'Role groups', value: '4', detail: 'mapped profiles' },
  ]

  return (
    <div className="page-stack">
      <section className="page-heading"><div><span className="eyebrow">IAM administration</span><h1>Users and Admin Screens</h1><p>Full-width drawer forms, role-aware tables, screen registry, and admin input formats.</p></div><Button label="New admin setup" icon="pi pi-user-plus" onClick={() => { setRecord(null); setOpen(true) }} /></section>
      <StatStrip items={stats} />
      <EnterpriseDataTable rows={users} title="User Directory" onNew={() => setOpen(true)} onRowOpen={(row) => { setRecord(row); setOpen(true) }} />
      <EnterpriseDataTable rows={adminScreens} title="Admin Screen Registry" onNew={() => setOpen(true)} onRowOpen={(row) => { setRecord(row); setOpen(true) }} />
      <EnterpriseDrawer visible={open} onHide={() => setOpen(false)} title={record ? `Edit ${record.name || record.screen}` : 'Create Admin Setup'} subtitle="Manage users, screen access, owners, permissions, and operational metadata.">
        <Suspense fallback={<div className="drawer-form-loading">Loading form...</div>}>
          <AdminInputForm />
        </Suspense>
      </EnterpriseDrawer>
    </div>
  )
}
