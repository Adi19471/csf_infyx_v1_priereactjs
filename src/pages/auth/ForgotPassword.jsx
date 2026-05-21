import { Link } from 'react-router-dom'
import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'

export default function ForgotPassword() {
  return (
    <form className="auth-card">
      <span className="eyebrow">Account recovery</span>
      <h2>Forgot password</h2>
      <p>Send a reset link through the mock identity service.</p>
      <label><span>Email</span><InputText placeholder="name@company.com" /></label>
      <Button label="Send reset link" icon="pi pi-send" />
      <Link to="/login">Back to login</Link>
    </form>
  )
}
