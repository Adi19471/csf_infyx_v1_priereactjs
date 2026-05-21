import Chart from 'react-apexcharts'
import type { ApexOptions } from 'apexcharts'
import { memo } from 'react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { gateChartSeries } from '../../data/gateOpsData'

function AnalyticsChartsBase() {
  const apexOptions: ApexOptions = {
    chart: { toolbar: { show: false }, sparkline: { enabled: false } },
    colors: ['#2563eb', '#0f766e'],
    labels: ['Gate In', 'Gate Out', 'Pending'],
    legend: { position: 'bottom' },
  }
  return (
    <section className="analytics-grid">
      <article className="panel">
        <header><h3>Gate throughput</h3><span>Recharts area</span></header>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={gateChartSeries}>
            <defs>
              <linearGradient id="revenue" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2563eb" stopOpacity={0.35} /><stop offset="95%" stopColor="#2563eb" stopOpacity={0} /></linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
            <XAxis dataKey="hour" />
            <YAxis />
            <Tooltip />
            <Area dataKey="gateIn" stroke="#2563eb" fill="url(#revenue)" />
            <Area dataKey="gateOut" stroke="#0f766e" fill="transparent" />
          </AreaChart>
        </ResponsiveContainer>
      </article>
      <article className="panel">
        <header><h3>Gate status mix</h3><span>ApexCharts donut</span></header>
        <Chart options={apexOptions} series={[48, 39, 13]} type="donut" height={260} />
      </article>
     
    </section>
  )
}

export const AnalyticsCharts = memo(AnalyticsChartsBase)
