import { lazy, memo, Suspense, useMemo, useState } from 'react'
import { Button } from 'primereact/button'
import { Calendar } from 'primereact/calendar'
import { Dropdown } from 'primereact/dropdown'
import { MultiSelect } from 'primereact/multiselect'
import { Skeleton } from 'primereact/skeleton'
import { Timeline } from 'primereact/timeline'
import { YardCapacityGrid } from '../../components/YardCapacityGrid'
import { EnterpriseDataTable } from '../../components/tables/EnterpriseDataTable'
import { EnterpriseDrawer } from '../../components/ui/EnterpriseDrawer'
import { gateActivity, gateOperations } from '../../data/gateOpsData'
import { useDebouncedValue } from '../../hooks/useDebouncedValue'
import { useGateOperations } from '../../hooks/useGateOperations'

const moduleCopy = {
  'gate-in': {
    eyebrow: 'Vehicle entry control',
    description: 'Token generation, OCR/RFID readiness, driver details, container entry, yard allocation, and weigh bridge hooks.',
    action: 'Generate Token',
  },
  'gate-out': {
    eyebrow: 'Vehicle exit control',
    description: 'Invoice validation, security verification, exit approval, out pass generation, and e-seal checks.',
    action: 'Approve Exit',
  },
  containers: {
    eyebrow: 'Container command center',
    description: 'Container tracking, history, movement status, yard position, and exception updates.',
    action: 'Update Status',
  },
  yard: {
    eyebrow: 'Live yard planning',
    description: 'Bay allocation, slot management, visualization, live capacity, and planning workflows.',
    action: 'Allocate Slot',
  },
  vehicle: {
    eyebrow: 'Vehicle and driver registry',
    description: 'Vehicle master, driver master, movement tracking, and blacklist controls.',
    action: 'Add Vehicle',
  },
}

const AdminInputForm = lazy(() => import('../../components/forms/AdminInputForm').then((module) => ({ default: module.AdminInputForm })))

function GateOperationsPageBase({ moduleKey, title }) {
  const [search, setSearch] = useState('')
  const [drawer, setDrawer] = useState({ open: false, record: null })
  const debouncedSearch = useDebouncedValue(search, 220)
  const { data, isFetching } = useGateOperations({ module: moduleKey, search: debouncedSearch, rows: 500 })
  const copy = moduleCopy[moduleKey]
  const rows = data?.allRows || gateOperations
  const summary = useMemo(
    () => [
      { label: 'Total records', value: rows.length },
      { label: 'Security holds', value: rows.filter((row) => row.status === 'Security Hold').length },
      { label: 'RFID pending', value: rows.filter((row) => row.rfid === 'Pending').length },
      { label: 'Seal mismatch', value: rows.filter((row) => row.sealStatus === 'Mismatch').length },
    ],
    [rows],
  )

  return (
    <div className="page-stack">
      <section className="page-heading">
        <div>
          <span className="eyebrow">{copy.eyebrow}</span>
          <h1>{title}</h1>
          <p>{copy.description}</p>
        </div>
        <Button className="page-action" label={copy.action} icon="pi pi-bolt" onClick={() => setDrawer({ open: true, record: null })} />
      </section>

      <section className="kpi-grid">
        {summary.map((item) => (
          <article className="kpi-card" key={item.label}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
            <small>Realtime-ready operation metric</small>
          </article>
        ))}
      </section>

      <article className="panel filter-bar">
        <span className="native-search-shell">
          <i className="pi pi-search" aria-hidden="true" />
          <input className="native-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Debounced search: vehicle, token, container, driver" />
        </span>
        <Calendar showIcon placeholder="Operation date" />
        <Dropdown options={['Gate Queue', 'RFID Verified', 'Yard Allocated', 'Security Hold']} placeholder="Status" />
        <MultiSelect options={['A1', 'A2', 'B1', 'B2', 'C1', 'D4']} placeholder="Yard" />
        {isFetching && <Skeleton width="8rem" height="2.5rem" />}
      </article>

      {moduleKey === 'yard' && <YardCapacityGrid />}

      <EnterpriseDataTable rows={rows} title={`${title} Operations`} virtualRows onNew={() => setDrawer({ open: true, record: null })} onRowOpen={(record) => setDrawer({ open: true, record })} />

      <article className="panel">
        <header><h3>Live Activity Logs</h3><span>WebSocket, IoT, OCR, RFID, and camera-event ready</span></header>
        <Timeline value={gateActivity} opposite={(item) => item.time} content={(item) => <div><strong>{item.title}</strong><p>{item.body}</p></div>} />
      </article>

      <EnterpriseDrawer
        visible={drawer.open}
        onHide={() => setDrawer((current) => ({ ...current, open: false }))}
        title={drawer.record ? `Edit ${drawer.record.token || drawer.record.id || title}` : copy.action}
        subtitle="Review gate, vehicle, container, yard, driver, and approval details in one drawer."
      >
        <Suspense fallback={<div className="drawer-form-loading">Loading form...</div>}>
          <AdminInputForm />
        </Suspense>
      </EnterpriseDrawer>
    </div>
  )
}

export const GateOperationsPage = memo(GateOperationsPageBase)
