import { Button } from 'primereact/button'
import { useAppStore } from '../store/useAppStore'

export default function Notifications() {
  const notifications = useAppStore((state) => state.notifications)
  const mark = useAppStore((state) => state.markNotificationRead)
  return <div className="page-stack"><section className="page-heading"><div><span className="eyebrow">Notification center</span><h1>Notifications</h1><p>Badge, toast queue, sound-alert-ready, and WebSocket-ready state.</p></div></section><article className="panel notification-list">{notifications.map((item) => <div key={item.id} className={item.read ? '' : 'unread'}><div><strong>{item.title}</strong><p>{item.body}</p></div><Button label="Mark read" text onClick={() => mark(item.id)} /></div>)}</article></div>
}
