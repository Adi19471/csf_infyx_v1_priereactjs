import { Component } from 'react'
import { Button } from 'primereact/button'

export class ErrorBoundary extends Component {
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
