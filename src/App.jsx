import { Suspense } from 'react'
import { RouterProvider } from 'react-router-dom'
import { PrimeReactProvider } from 'primereact/api'
import { Toast } from 'primereact/toast'
import { ConfirmDialog } from 'primereact/confirmdialog'
import { Boxes, Radar, ShipWheel } from 'lucide-react'
import { useAppStore } from './store/useAppStore'
import { AppRouter } from './routes/AppRouter'
import { ErrorBoundary } from './components/ui/ErrorBoundary'
import { LoadingBar } from './components/ui/LoadingBar'
import { ThemeBridge } from './themes/ThemeBridge'

function App() {
  const toastRef = useAppStore((state) => state.toastRef)

  return (
    <PrimeReactProvider value={{ ripple: false, inputStyle: 'outlined' }}>
      <ErrorBoundary>
        <ThemeBridge />
        <Toast ref={toastRef} position="top-right" />
        <ConfirmDialog />
        <Suspense
          fallback={
            <main className="app-loader app-loader-fast" aria-live="polite">
              <LoadingBar watchKey="boot" active />
              <div className="launch-loader-card">
                <div className="launch-loader-mark">
                  <ShipWheel size={28} aria-hidden="true" />
                  <span />
                </div>
                <div className="launch-loader-copy">
                  <span className="eyebrow">Octopus CFS</span>
                  <strong>Preparing command workspace</strong>
                  <p>Syncing gate, yard, container, and vehicle modules.</p>
                </div>
                <div className="launch-loader-rail" aria-hidden="true">
                  <span />
                </div>
                <div className="launch-loader-chips" aria-hidden="true">
                  <span><Radar size={14} /> Live ops</span>
                  <span><Boxes size={14} /> Modules</span>
                  <span>Fast mode</span>
                </div>
              </div>
            </main>
          }
        >
          <RouterProvider router={AppRouter} />
        </Suspense>
      </ErrorBoundary>
    </PrimeReactProvider>
  )
}

export default App
