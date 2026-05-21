import { Link } from 'react-router-dom'
import { Button } from 'primereact/button'
import { Password } from 'primereact/password'

export default function ResetPassword() {
  return (
    <form className="auth-card">
      <span className="eyebrow">Password policy</span>
      <h2>Reset password</h2>
      <label><span>New password</span><Password toggleMask /></label>
      <label><span>Confirm password</span><Password feedback={false} toggleMask /></label>
      <Button label="Update password" icon="pi pi-check" />
      <Link to="/login">Back to login</Link>
    </form>
  )
}
