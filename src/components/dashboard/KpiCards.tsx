import { ArrowDownRight, ArrowUpRight, Boxes, CircleDollarSign, ShieldCheck, Truck } from 'lucide-react'
import { memo } from 'react'
import { gateKpis } from '../../data/gateOpsData'

const icons = [Truck, CircleDollarSign, Boxes, ShieldCheck]

function KpiCardsBase() {
  return (
    <section className="kpi-grid">
      {gateKpis.map((item, index) => {
        const Icon = icons[index]
        const positive = item.change.startsWith('+')
        return (
          <article className={`kpi-card tone-${item.tone}`} key={item.label}>
            <div className="kpi-icon"><Icon size={20} /></div>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
            <small className={positive ? 'positive' : 'negative'}>{positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}{item.change}</small>
          </article>
        )
      })}
    </section>
  )
}

export const KpiCards = memo(KpiCardsBase)
