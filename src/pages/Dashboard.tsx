import { useEffect, useState } from 'react'
import { Button } from 'primereact/button'
import { Activity, AlertTriangle, ArrowRight, ClipboardCheck, Container, MapPinned, Radar, Route, Sparkles } from 'lucide-react'
import { KpiCards } from '../components/dashboard/KpiCards'
import { AnalyticsCharts } from '../components/charts/AnalyticsCharts'

const workStreams = [
  { label: 'Gate clearance', value: '18 min', icon: ClipboardCheck, tone: 'blue' },
  { label: 'Yard occupancy', value: '76%', icon: MapPinned, tone: 'teal' },
  { label: 'Custom hold', value: '12 boxes', icon: AlertTriangle, tone: 'amber' },
  { label: 'Active TEUs', value: '4,820', icon: Container, tone: 'green' },
]

const dashboardConcepts = [
  {
    eyebrow: 'CSF command workspace',
    title: 'Operations cockpit',
    text: 'Professional control view for gate, yard, container, vehicle, and warehouse teams with responsive dashboards on mobile, tablet, and desktop.',
    action: 'Open gate plan',
    secondary: 'Review exceptions',
    icon: Activity,
    tone: 'blue',
  },
  {
    eyebrow: 'Live yard intelligence',
    title: 'Yard flow command',
    text: 'Track slot pressure, equipment movement, reefer alerts, and dwell risks with a shift-ready command view for faster yard decisions.',
    action: 'View yard map',
    secondary: 'Check dwell risk',
    icon: MapPinned,
    tone: 'teal',
  },
  {
    eyebrow: 'Container movement desk',
    title: 'Container visibility',
    text: 'Follow TEU movement, customs hold, gate status, document readiness, and delivery priority from one high-confidence control layer.',
    action: 'Track containers',
    secondary: 'Open holds',
    icon: Container,
    tone: 'green',
  },
  {
    eyebrow: 'Predictive exception handling',
    title: 'Exception radar',
    text: 'Highlight delays before they spread across operations using live alerts for queue buildup, missing documents, route issues, and gate imbalance.',
    action: 'Open radar',
    secondary: 'Review alerts',
    icon: Radar,
    tone: 'amber',
  },
  {
    eyebrow: 'Vehicle and route planning',
    title: 'Dispatch control',
    text: 'Coordinate trucks, parking lanes, trip status, driver readiness, and dispatch handoff with a cleaner view for busy control teams.',
    action: 'Plan dispatch',
    secondary: 'View routes',
    icon: Route,
    tone: 'blue',
  },
]

export default function Dashboard() {
  const [activeConcept, setActiveConcept] = useState(0)
  const concept = dashboardConcepts[activeConcept]
  const ConceptIcon = concept.icon

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveConcept((current) => (current + 1) % dashboardConcepts.length)
    }, 15000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="page-stack">
      <section className={`dashboard-hero dashboard-hero-${concept.tone}`}>
        <div className="dashboard-hero-copy">
          <span className="eyebrow">{concept.eyebrow}</span>
          <h1>{concept.title}</h1>
          <p>{concept.text}</p>
          <div className="dashboard-concept-switcher" aria-label="Dashboard auto-changing concepts">
            {dashboardConcepts.map((item, index) => (
              <span className={index === activeConcept ? 'active' : ''} key={item.title}>
                {item.title}
              </span>
            ))}
          </div>
          <div className="dashboard-hero-actions">
            <Button label={concept.action} icon={<ConceptIcon size={17} />} />
            <Button label={concept.secondary} icon={<ArrowRight size={17} />} outlined />
          </div>
        </div>
        <div className="dashboard-concept-card" aria-hidden="true">
          <Sparkles size={18} />
          <strong>{concept.eyebrow}</strong>
          <span>Auto changes every 15 seconds</span>
        </div>
        <div className="dashboard-status-board" aria-label="Operational status">
          {workStreams.map((item) => {
            const Icon = item.icon
            return (
              <article className={`status-tile tone-${item.tone}`} key={item.label}>
                <Icon size={20} aria-hidden="true" />
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </article>
            )
          })}
        </div>
      </section>
      <KpiCards />
      <AnalyticsCharts />
    </div>
  )
}
