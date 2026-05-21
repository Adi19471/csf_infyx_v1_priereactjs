import { lazy, Suspense, useState } from 'react'
import { Calendar } from 'primereact/calendar'
import { Dropdown } from 'primereact/dropdown'
import { MultiSelect } from 'primereact/multiselect'
import { Button } from 'primereact/button'
import { EnterpriseDataTable } from '../../components/tables/EnterpriseDataTable'
import { EnterpriseDrawer } from '../../components/ui/EnterpriseDrawer'
import { auditLogs, transactions } from '../../data/mockData'

const AdminInputForm = lazy(() => import('../../components/forms/AdminInputForm').then((module) => ({ default: module.AdminInputForm })))

export default function GenericModule({ module }) {
  const [drawer, setDrawer] = useState({ open: false, record: null })
  const isAudit = module.includes('Log') || module.includes('Audit')
  const rows = isAudit ? auditLogs : transactions.slice(0, 16).map((row, index) => ({
    ...row,
    module,
    priority: ['High', 'Medium', 'Normal'][index % 3],
    stage: ['Draft', 'Validation', 'Approval', 'Completed'][index % 4],
  }))
  return (
    <div className="page-stack">
      <section className="page-heading module-heading">
        <div>
          <span className="eyebrow">Submodule workspace</span>
          <h1>{module}</h1>
          <p>Dummy operational screen with cards, filters, action controls, exports, and a refreshed list format.</p>
        </div>
        <Button label="Create record" icon="pi pi-plus" onClick={() => setDrawer({ open: true, record: null })} />
      </section>

      <article className="panel filter-bar module-filter-bar"><Calendar showIcon placeholder="Date" /><Dropdown options={['Active', 'Pending', 'Closed']} placeholder="Status" /><MultiSelect options={['Finance', 'Logistics', 'Admin', 'Gate Ops', 'Yard Control']} placeholder="Department" /><Button className="filter-action-button" label="Search" icon="pi pi-search" /></article>
      <EnterpriseDataTable rows={rows} title={module} onNew={() => setDrawer({ open: true, record: null })} onRowOpen={(record) => setDrawer({ open: true, record })} />
      <EnterpriseDrawer
        visible={drawer.open}
        onHide={() => setDrawer((current) => ({ ...current, open: false }))}
        title={drawer.record ? `Edit ${drawer.record.id || drawer.record.actor || module}` : `Create ${module}`}
        subtitle="Open, review, and update this record using the shared full-screen drawer workspace."
      >
        <Suspense fallback={<div className="drawer-form-loading">Loading form...</div>}>
          <AdminInputForm />
        </Suspense>
      </EnterpriseDrawer>
    </div>
  )
}
