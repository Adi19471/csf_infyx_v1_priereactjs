import { useRef } from 'react'
import { Menubar } from 'primereact/menubar'
import { PanelMenu } from 'primereact/panelmenu'
import { TieredMenu } from 'primereact/tieredmenu'
import { Button } from 'primereact/button'
import { Stepper } from 'primereact/stepper'
import { StepperPanel } from 'primereact/stepperpanel'

const items = [
  { label: 'Procure', icon: 'pi pi-shopping-cart' },
  { label: 'Receive', icon: 'pi pi-truck' },
  { label: 'Invoice', icon: 'pi pi-receipt' },
]

export function PrimeShowcase() {
  const menu = useRef(null)
  return (
    <article className="panel">
      <header>
        <h3>PrimeReact Enterprise Components</h3>
        <Button label="Tiered menu" icon="pi pi-bars" outlined onClick={(event) => menu.current.toggle(event)} />
      </header>
      <TieredMenu model={items} popup ref={menu} />
      <div className="prime-showcase">
        <Menubar model={items} />
        <PanelMenu model={[{ label: 'Finance', items }, { label: 'Logistics', items }]} />
        <Stepper>
          <StepperPanel header="Request"><p>Create request</p></StepperPanel>
          <StepperPanel header="Approve"><p>Approve workflow</p></StepperPanel>
          <StepperPanel header="Post"><p>Post to ERP</p></StepperPanel>
        </Stepper>
      </div>
    </article>
  )
}
