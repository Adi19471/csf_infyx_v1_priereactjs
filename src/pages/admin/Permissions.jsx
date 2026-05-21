import { TreeTable } from 'primereact/treetable'
import { Column } from 'primereact/column'
import { Checkbox } from 'primereact/checkbox'
import { permissions } from '../../data/mockData'

const nodes = permissions.map((item, index) => ({ key: String(index), data: item }))

export default function Permissions() {
  const boolTemplate = (row, field) => <Checkbox checked={row.data[field]} />
  return (
    <div className="page-stack">
      <section className="page-heading"><div><span className="eyebrow">Admin permission panel</span><h1>Screen-wise Permissions</h1><p>Menu access, component access, and button rules in one matrix.</p></div></section>
      <article className="panel">
        <TreeTable value={nodes} tableStyle={{ minWidth: '50rem' }}>
          <Column field="screen" header="Screen" expander />
          {['view', 'create', 'edit', 'approve', 'export'].map((field) => <Column key={field} header={field} body={(row) => boolTemplate(row, field)} />)}
        </TreeTable>
      </article>
    </div>
  )
}
