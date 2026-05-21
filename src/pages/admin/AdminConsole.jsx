import { lazy, Suspense, useMemo, useState } from 'react'
import { TabPanel, TabView } from 'primereact/tabview'
import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'
import { BadgeIndianRupee, Blocks, FileText, Search, ShieldCheck, UsersRound } from 'lucide-react'
import { EnterpriseDataTable } from '../../components/tables/EnterpriseDataTable'
import { EnterpriseDrawer } from '../../components/ui/EnterpriseDrawer'
import { StatStrip } from '../../components/ui/StatStrip'
import { adminScreens, auditLogs, integrationSettings, reportCatalog, securityPolicies, transactions, users } from '../../data/mockData'

const AdminInputForm = lazy(() => import('../../components/forms/AdminInputForm').then((module) => ({ default: module.AdminInputForm })))

export default function AdminConsole() {
  const [drawer, setDrawer] = useState({ open: false, title: 'Admin Setup', record: null })
  const [query, setQuery] = useState('')
  const openDrawer = (title, record = null) => setDrawer({ open: true, title, record })
  const closeDrawer = () => setDrawer((current) => ({ ...current, open: false }))
  const invoiceRows = useMemo(
    () =>
      transactions.slice(0, 18).map((invoice, index) => ({
        ...invoice,
        approval: ['Auto match', 'Finance review', 'Manager approval'][index % 3],
        risk: ['Low', 'Medium', 'High'][index % 3],
      })),
    [],
  )
  const moduleCards = [
    { label: 'Users', value: users.length, detail: 'identity records', icon: UsersRound, tone: 'tone-blue' },
    { label: 'Invoices', value: invoiceRows.length, detail: 'finance records', icon: BadgeIndianRupee, tone: 'tone-green' },
    { label: 'Reports', value: reportCatalog.length, detail: 'exports ready', icon: FileText, tone: 'tone-amber' },
    { label: 'Security', value: securityPolicies.length, detail: 'active policies', icon: ShieldCheck, tone: 'tone-teal' },
  ]
  const globalResults = useMemo(() => {
    const records = [
      ...adminScreens.map((item) => ({ type: 'Screen', title: item.screen, meta: `${item.module} / ${item.owner}`, status: item.status, record: item })),
      ...users.map((item) => ({ type: 'User', title: item.name, meta: `${item.role} / ${item.department}`, status: item.status, record: item })),
      ...invoiceRows.map((item) => ({ type: 'Invoice', title: item.id, meta: `${item.customer} / ${item.type}`, status: item.status, record: item })),
      ...reportCatalog.map((item) => ({ type: 'Report', title: item.report, meta: `${item.module} / ${item.owner}`, status: item.status, record: item })),
      ...securityPolicies.map((item) => ({ type: 'Policy', title: item.policy, meta: `${item.scope} / ${item.owner}`, status: item.status, record: item })),
    ]
    const term = query.trim().toLowerCase()
    if (!term) return records.slice(0, 8)
    return records.filter((item) => `${item.type} ${item.title} ${item.meta} ${item.status}`.toLowerCase().includes(term)).slice(0, 10)
  }, [invoiceRows, query])

  return (
    <div className="page-stack">
      <section className="page-heading">
        <div>
          <span className="eyebrow">Admin command center</span>
          <h1>Admin Console</h1>
          <p>Central screen registry, security policies, integrations, login activity, and operational configuration.</p>
        </div>
        <Button label="New admin record" icon="pi pi-plus" onClick={() => openDrawer('Create Admin Record')} />
      </section>

      <StatStrip
        items={[
          { label: 'Admin screens', value: adminScreens.length, detail: 'registered' },
          { label: 'Security policies', value: securityPolicies.length, detail: 'configured' },
          { label: 'Integrations', value: integrationSettings.length, detail: 'ready/draft' },
          { label: 'Invoices', value: invoiceRows.length, detail: 'sample records' },
        ]}
      />

      <section className="admin-command-panel">
        <div className="admin-global-search">
          <Search size={20} aria-hidden="true" />
          <InputText value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Global search users, invoices, reports, screens, policies" />
          <Button label="Add module" icon="pi pi-plus" onClick={() => openDrawer('Create Admin Module')} />
        </div>
        <div className="admin-module-grid">
          {moduleCards.map((item) => {
            const Icon = item.icon
            return (
              <button className={`admin-module-card ${item.tone}`} type="button" key={item.label} onClick={() => setQuery(item.label)}>
                <span className="module-card-icon"><Icon size={21} aria-hidden="true" /></span>
                <strong>{item.value}</strong>
                <small>{item.label}</small>
                <em>{item.detail}</em>
              </button>
            )
          })}
        </div>
        <div className="admin-result-list">
          {globalResults.map((item) => (
            <button type="button" key={`${item.type}-${item.title}`} onClick={() => openDrawer(`${item.type}: ${item.title}`, item.record)}>
              <span><Blocks size={15} aria-hidden="true" /> {item.type}</span>
              <strong>{item.title}</strong>
              <small>{item.meta}</small>
              <em>{item.status}</em>
            </button>
          ))}
        </div>
      </section>

      <TabView>
        <TabPanel header="Screens">
          <EnterpriseDataTable rows={adminScreens} title="Admin Screen Registry" onNew={() => openDrawer('Create Screen')} onRowOpen={(row) => openDrawer(`Edit ${row.screen}`, row)} />
        </TabPanel>
        <TabPanel header="Users">
          <EnterpriseDataTable rows={users} title="User Directory" onNew={() => openDrawer('Invite User')} onRowOpen={(row) => openDrawer(`Edit ${row.name}`, row)} />
        </TabPanel>
        <TabPanel header="Invoices">
          <EnterpriseDataTable rows={invoiceRows} title="Invoice Administration" onNew={() => openDrawer('Create Invoice')} onRowOpen={(row) => openDrawer(`Review ${row.id}`, row)} />
        </TabPanel>
        <TabPanel header="Reports">
          <EnterpriseDataTable rows={reportCatalog} title="Report Catalog" onNew={() => openDrawer('Create Report')} onRowOpen={(row) => openDrawer(`Edit ${row.report}`, row)} />
        </TabPanel>
        <TabPanel header="Security Policies">
          <EnterpriseDataTable rows={securityPolicies} title="Security Policy Table" onNew={() => openDrawer('Create Security Policy')} onRowOpen={(row) => openDrawer(`Edit ${row.policy}`, row)} />
        </TabPanel>
        <TabPanel header="Integrations">
          <EnterpriseDataTable rows={integrationSettings} title="Integration Settings" onNew={() => openDrawer('Create Integration')} onRowOpen={(row) => openDrawer(`Edit ${row.integration}`, row)} />
        </TabPanel>
        <TabPanel header="Access Logs">
          <EnterpriseDataTable rows={auditLogs} title="Admin Access Logs" onRowOpen={(row) => openDrawer(`Review ${row.actor}`, row)} />
        </TabPanel>
      </TabView>

      <EnterpriseDrawer
        visible={drawer.open}
        onHide={closeDrawer}
        title={drawer.title}
        subtitle="Use this full-width admin slide to manage configuration, ownership, access, and integration metadata."
      >
        <Suspense fallback={<div className="drawer-form-loading">Loading form...</div>}>
          <AdminInputForm />
        </Suspense>
      </EnterpriseDrawer>
    </div>
  )
}
