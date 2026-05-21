import { TabView, TabPanel } from 'primereact/tabview'
import { Accordion, AccordionTab } from 'primereact/accordion'
import { Calendar } from 'primereact/calendar'
import { Dropdown } from 'primereact/dropdown'
import { Button } from 'primereact/button'
import { lazy, Suspense, useState } from 'react'
import { AnalyticsCharts } from '../../components/charts/AnalyticsCharts'
import { EnterpriseDataTable } from '../../components/tables/EnterpriseDataTable'
import { EnterpriseDrawer } from '../../components/ui/EnterpriseDrawer'
import { StatStrip } from '../../components/ui/StatStrip'
import { reportCatalog, reports } from '../../data/mockData'
import { gateOperations } from '../../data/gateOpsData'

const AdminInputForm = lazy(() => import('../../components/forms/AdminInputForm').then((module) => ({ default: module.AdminInputForm })))

export default function Reports() {
  const [open, setOpen] = useState(false)
  const [activeReport, setActiveReport] = useState(null)
  const gateReportRows = gateOperations.slice(0, 300).map((row) => ({
    token: row.token,
    vehicleNo: row.vehicleNo,
    containerNo: row.containerNo,
    gate: row.gate,
    yard: row.yard,
    status: row.status,
    updatedAt: row.updatedAt,
  }))

  return (
    <div className="page-stack">
      <section className="page-heading"><div><span className="eyebrow">Reports analytics</span><h1>Reports Workspace</h1><p>Gate, vehicle, yard, audit, and user activity reports with full-width report builder drawer.</p></div><Button label="New report" icon="pi pi-plus" onClick={() => { setActiveReport(null); setOpen(true) }} /></section>
      <StatStrip items={[{ label: 'Reports', value: reportCatalog.length, detail: 'catalog items' }, { label: 'Live rows', value: gateReportRows.length, detail: 'sampled records' }, { label: 'Ready exports', value: reportCatalog.filter((report) => report.status === 'Ready').length, detail: 'Excel/PDF' }, { label: 'Drafts', value: reportCatalog.filter((report) => report.status === 'Draft').length, detail: 'needs setup' }]} />
      <article className="panel filter-bar"><Calendar showIcon selectionMode="range" placeholder="Date range" /><Dropdown options={['Gate In', 'Gate Out', 'Yard', 'Vehicles', 'Audit', 'Users']} placeholder="Report type" /><Dropdown options={['Excel', 'PDF', 'CSV', 'Scheduled Email']} placeholder="Format" /><Button className="filter-action-button" label="Apply filters" icon="pi pi-filter" /></article>
      <TabView>
        <TabPanel header="Catalog"><EnterpriseDataTable rows={reportCatalog} title="Report Catalog" onNew={() => setOpen(true)} onRowOpen={(row) => { setActiveReport(row); setOpen(true) }} /></TabPanel>
        <TabPanel header="Gate Reports"><EnterpriseDataTable rows={gateReportRows} title="Gate Operations Report Format" virtualRows onNew={() => setOpen(true)} onRowOpen={(row) => { setActiveReport(row); setOpen(true) }} /></TabPanel>
        <TabPanel header="Analytics"><AnalyticsCharts /></TabPanel>
        <TabPanel header="Audit"><Accordion><AccordionTab header="User access summary"><EnterpriseDataTable rows={reports} title="Audit and User Activity Reports" onRowOpen={(row) => { setActiveReport(row); setOpen(true) }} /></AccordionTab></Accordion></TabPanel>
      </TabView>
      <EnterpriseDrawer visible={open} onHide={() => setOpen(false)} title={activeReport ? `Edit ${activeReport.report}` : 'Create Report'} subtitle="Build report definitions, output formats, filters, scheduling, and ownership in one full-width slide.">
        <Suspense fallback={<div className="drawer-form-loading">Loading form...</div>}>
          <AdminInputForm mode="report" />
        </Suspense>
      </EnterpriseDrawer>
    </div>
  )
}
