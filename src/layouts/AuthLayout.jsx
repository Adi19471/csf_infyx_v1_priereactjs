import { Outlet, useLocation } from 'react-router-dom'
import { LoadingBar } from '../components/ui/LoadingBar'

export function AuthLayout() {
  const location = useLocation()

  return (
    <main className="auth-layout">
      <LoadingBar watchKey={location.pathname} />
      <div className="app-shapes auth-shapes" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <section className="auth-visual" aria-hidden="true">
        <div>
          <span className="brand-mark">OC</span>
          <h1>Octopus CFS</h1>
          <p>High-performance gate, yard, vehicle, container, warehouse, and terminal control.</p>
          <div className="auth-metrics">
            <span><strong>60 FPS</strong> live ops</span>
            <span><strong>2.5K+</strong> rows demo</span>
            <span><strong>RFID</strong> ready</span>
          </div>
        </div>
      </section>
      <section className="auth-panel">
        <Outlet />
      </section>
    </main>
  )
}
