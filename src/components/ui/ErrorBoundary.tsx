import { Component, type ReactNode } from 'react'
import { Button } from 'primereact/button'

type ErrorBoundaryProps = {
  children: ReactNode
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, { hasError: boolean }> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-state">
          <h1>Something needs attention</h1>
          <p>The ERP workspace caught a rendering error before it reached users.</p>
          <Button label="Reload workspace" icon="pi pi-refresh" onClick={() => location.reload()} />
        </main>
      )
    }
    return this.props.children
  }
}
