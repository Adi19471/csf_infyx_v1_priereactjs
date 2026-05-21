import { Sidebar } from 'primereact/sidebar'
import { Button } from 'primereact/button'
import type { ReactNode } from 'react'

type EnterpriseDrawerProps = {
  visible: boolean
  onHide: () => void
  title: ReactNode
  subtitle?: ReactNode
  children: ReactNode
  footer?: ReactNode
}

export function EnterpriseDrawer({ visible, onHide, title, subtitle, children, footer }: EnterpriseDrawerProps) {
  return (
    <Sidebar visible={visible} position="right" fullScreen onHide={onHide} className="enterprise-drawer">
      <div className="drawer-shell">
        <header className="drawer-header">
          <div>
            <span className="eyebrow">Full-width slide workspace</span>
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <Button icon="pi pi-times" rounded text aria-label="Close drawer" onClick={onHide} />
        </header>
        <section className="drawer-content">{children}</section>
        <footer className="drawer-footer">
          {footer || (
            <>
              <Button label="Cancel" icon="pi pi-times" outlined onClick={onHide} />
              <Button label="Save changes" icon="pi pi-check" />
            </>
          )}
        </footer>
      </div>
    </Sidebar>
  )
}
