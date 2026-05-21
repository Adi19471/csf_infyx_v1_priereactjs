import { Link } from 'react-router-dom'
import { Button } from 'primereact/button'

export default function ErrorPage({ code = '404' }) {
  return <main className="error-state"><h1>{code}</h1><p>{code === '403' ? 'You do not have permission to access this screen.' : 'The requested page was not found.'}</p><Link to="/dashboard"><Button label="Back to dashboard" icon="pi pi-home" /></Link></main>
}
