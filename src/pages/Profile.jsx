import { Avatar } from 'primereact/avatar'
import { Button } from 'primereact/button'
import { useAppStore } from '../store/useAppStore'

export default function Profile() {
  const user = useAppStore((state) => state.auth.user)
  return <div className="page-stack"><section className="page-heading"><div><span className="eyebrow">User profile</span><h1>{user?.name}</h1><p>{user?.email}</p></div><Avatar label={user?.avatar} size="xlarge" shape="circle" /></section><article className="panel settings-list"><p>Role: {user?.role}</p><p>Login history and MFA settings are ready for backend integration.</p><Button label="Edit profile" icon="pi pi-pencil" /></article></div>
}
