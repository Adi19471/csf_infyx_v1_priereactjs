import { Dialog } from 'primereact/dialog'
import { Button } from 'primereact/button'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '../store/useAppStore'

const commands = [
  ['Open reports', '/reports', 'pi pi-chart-bar'],
  ['Gate in token', '/gate-in', 'pi pi-sign-in'],
  ['Approve gate out', '/gate-out', 'pi pi-sign-out'],
  ['Yard allocation', '/yard', 'pi pi-map'],
  ['Admin console', '/admin-console', 'pi pi-cog'],
  ['Create user', '/users', 'pi pi-user-plus'],
  ['Review permissions', '/permissions', 'pi pi-shield'],
  ['Upload files', '/files', 'pi pi-upload'],
]

export function CommandPalette() {
  const navigate = useNavigate()
  const open = useAppStore((state) => state.commandOpen)
  const setOpen = useAppStore((state) => state.setCommandOpen)
  return (
    <Dialog header="Command Palette" visible={open} onHide={() => setOpen(false)} className="command-dialog">
      <div className="command-list">
        {commands.map(([label, path, icon]) => (
          <Button
            key={label}
            label={label}
            icon={icon}
            text
            onClick={() => {
              navigate(path)
              setOpen(false)
            }}
          />
        ))}
      </div>
    </Dialog>
  )
}
