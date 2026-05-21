import { useMemo, useState } from 'react'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'
import { MultiSelect } from 'primereact/multiselect'
import { ContextMenu } from 'primereact/contextmenu'
import { exportCsv, exportExcel, exportPdf } from '../../utils/exporters'
import { useDebouncedValue } from '../../hooks/useDebouncedValue'

type TableRow = Record<string, unknown>

type EnterpriseDataTableProps = {
  rows: TableRow[]
  title?: string
  virtualRows?: boolean
  onNew?: () => void
  onRowOpen?: (row: TableRow) => void
}

export function EnterpriseDataTable({ rows, title = 'Enterprise DataTable', virtualRows = false, onNew, onRowOpen }: EnterpriseDataTableProps) {
  const [globalFilter, setGlobalFilter] = useState('')
  const debouncedFilter = useDebouncedValue(globalFilter, 180)
  const [selectedRows, setSelectedRows] = useState([])
  const [expandedRows, setExpandedRows] = useState<any>(null)
  const columns = useMemo(() => Object.keys(rows[0] || {}).map((field) => ({ field, header: field.replace(/([A-Z])/g, ' $1') })), [rows])
  const [visible, setVisible] = useState([])
  const cmItems = [{ label: 'Export CSV', icon: 'pi pi-download', command: () => exportCsv(rows) }]
  const availableFields = columns.map((column) => column.field)
  const effectiveVisible = visible.filter((field) => availableFields.includes(field))
  const visibleFields = effectiveVisible.length ? effectiveVisible : availableFields.slice(0, 9)
  const useVirtualRows = virtualRows && rows.length > 120
  const openFromRow = (event: any) => {
    const target = event.originalEvent?.target
    if (target?.closest?.('button, input, textarea, .p-checkbox, .p-column-filter-menu-button, .p-row-toggler')) return
    onRowOpen?.(event.data)
  }

  const header = (
    <div className="table-toolbar">
      <div className="table-title">
        <h3>{title}</h3>
        <span>Grid with search, columns, sorting, filters, edit, expand, and export actions.</span>
      </div>
      <div className="table-actions">
        <span className="table-search-control">
          <i className="pi pi-search" aria-hidden="true" />
          <InputText value={globalFilter} onChange={(event) => setGlobalFilter(event.target.value)} placeholder="Search records" />
        </span>
        <MultiSelect
          value={visibleFields}
          options={columns.map((column) => ({ label: column.header, value: column.field }))}
          onChange={(event) => setVisible(event.value)}
          placeholder="Columns"
          display="chip"
          maxSelectedLabels={1}
          selectedItemsLabel="{0} columns"
          className="table-column-picker"
        />
        {onNew && <Button className="table-action-primary" label="Add" icon="pi pi-plus" aria-label="Create record" onClick={onNew} />}
        <Button className="table-action-button" label="CSV" icon="pi pi-file" outlined aria-label="CSV export" onClick={() => exportCsv(rows)} />
        <Button className="table-action-button" label="Excel" icon="pi pi-file-excel" outlined aria-label="Excel export" onClick={() => exportExcel(rows)} />
        <Button className="table-action-button" label="PDF" icon="pi pi-file-pdf" outlined aria-label="PDF export" onClick={() => exportPdf(rows)} />
      </div>
    </div>
  )

  return (
    <article className="panel enterprise-table-panel">
      <ContextMenu model={cmItems} />
      <DataTable
        value={rows}
        dataKey={columns[0]?.field}
        header={header}
        paginator
        rows={8}
        rowsPerPageOptions={[8, 16, 32]}
        globalFilter={debouncedFilter}
        removableSort
        sortMode="single"
        selection={selectedRows}
        onSelectionChange={(event) => setSelectedRows(event.value)}
        stripedRows
        scrollable
        scrollHeight={useVirtualRows ? '420px' : undefined}
        virtualScrollerOptions={useVirtualRows ? { itemSize: 46, delay: 0 } : undefined}
        expandedRows={expandedRows}
        onRowToggle={(event) => setExpandedRows(event.data)}
        onRowClick={openFromRow}
        onRowDoubleClick={(event) => onRowOpen?.(event.data)}
        rowExpansionTemplate={(row: TableRow) => <div className="row-expansion">Server-side API payload preview for {String(row.id || row.name || 'record')}.</div>}
      >
        <Column expander style={{ width: '3rem' }} />
        <Column selectionMode="multiple" headerStyle={{ width: '3rem' }} />
        {columns.filter((column) => visibleFields.includes(column.field)).map((column, index) => (
          <Column
            key={column.field}
            field={column.field}
            header={column.header}
            sortable
            filter={index < 5}
            filterPlaceholder={`Search ${column.header}`}
            filterMenuStyle={{ width: '18rem' }}
            showFilterOperator={false}
            showAddButton={false}
          />
        ))}
        {onRowOpen && (
          <Column
            header="Open"
            body={(row) => <Button className="table-row-open" label="Open" icon="pi pi-external-link" size="small" outlined onClick={(event) => { event.stopPropagation(); onRowOpen(row) }} />}
            style={{ width: '7rem' }}
          />
        )}
      </DataTable>
    </article>
  )
}
