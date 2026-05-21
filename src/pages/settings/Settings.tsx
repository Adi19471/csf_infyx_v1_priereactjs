import { TabView, TabPanel } from 'primereact/tabview'
import { InputSwitch } from 'primereact/inputswitch'
import { Button } from 'primereact/button'
import { SelectButton } from 'primereact/selectbutton'
import { Slider } from 'primereact/slider'
import { Dropdown } from 'primereact/dropdown'
import { InputText } from 'primereact/inputtext'
import { Bell, Database, LayoutDashboard, Palette, ShieldCheck, UserRound } from 'lucide-react'
import { useAppStore } from '../../store/useAppStore'

const menuTypeOptions = [
  { label: 'Static', value: 'static' },
  { label: 'Overlay', value: 'overlay' },
  { label: 'Slim', value: 'slim' },
  { label: 'Slim +', value: 'slim-plus' },
]

const schemeOptions = [
  { label: 'Light', value: 'light' },
  { label: 'Dark', value: 'dark' },
]

const inputStyleOptions = [
  { label: 'Outlined', value: 'outlined' },
  { label: 'Filled', value: 'filled' },
]

const loaderOptions = [
  { label: 'Orbit', value: 'orbit' },
  { label: 'Pulse', value: 'pulse' },
  { label: 'Bars', value: 'bars' },
]

const presetOptions = ['harbor', 'terminal', 'emerald', 'fusion', 'night', 'coastal', 'graphite', 'copper'].map((preset) => ({ label: preset, value: preset }))

export default function Settings() {
  const { auth, theme, setTheme, resetTheme } = useAppStore()
  return (
    <div className="page-stack">
      <section className="page-heading"><div><span className="eyebrow">Enterprise settings module</span><h1>Settings</h1><p>User, app, theme, notification, and security preferences.</p></div></section>
      <TabView>
        <TabPanel header="Profile">
          <article className="panel settings-grid-panel">
            <header><UserRound size={20} /><div><h3>User preferences</h3><span>Profile, locale, workspace density, and accessibility.</span></div></header>
            <div className="settings-option-grid">
              <label><span>Display name</span><InputText value={auth.user?.name || ''} readOnly /></label>
              <label><span>Email</span><InputText value={auth.user?.email || ''} readOnly /></label>
              <label><span>Language</span><Dropdown value="English" options={['English', 'Hindi', 'Tamil', 'Telugu']} /></label>
              <label><span>Timezone</span><Dropdown value="Asia/Calcutta" options={['Asia/Calcutta', 'UTC', 'Asia/Dubai']} /></label>
            </div>
            <div className="settings-list">
              <div><span>Compact mode</span><InputSwitch checked={theme.compact} onChange={(event) => setTheme({ compact: event.value })} /></div>
              <div><span>High contrast</span><InputSwitch checked={theme.highContrast} onChange={(event) => setTheme({ highContrast: event.value })} /></div>
              <div><span>RTL support</span><InputSwitch checked={theme.rtl} onChange={(event) => setTheme({ rtl: event.value })} /></div>
            </div>
          </article>
        </TabPanel>

        <TabPanel header="Application">
          <article className="panel settings-grid-panel">
            <header><LayoutDashboard size={20} /><div><h3>Application layout</h3><span>Menu type, width, animations, loader, and performance mode.</span></div></header>
            <label><span>Menu Type</span><SelectButton value={theme.layout || 'static'} options={menuTypeOptions} onChange={(event) => setTheme({ layout: event.value || 'static' })} /></label>
            <label><span>Loader Style</span><SelectButton value={theme.loaderStyle || 'orbit'} options={loaderOptions} onChange={(event) => setTheme({ loaderStyle: event.value || 'orbit' })} /></label>
            <div className="settings-list">
              <div><span>Fast mode</span><InputSwitch checked={theme.fastMode === true} onChange={(event) => setTheme({ fastMode: event.value, animations: !event.value, shapeAnimation: !event.value })} /></div>
              <div><span>Page animations</span><InputSwitch checked={theme.animations} onChange={(event) => setTheme({ animations: event.value })} /></div>
              <div><span>Background motion</span><InputSwitch checked={theme.shapeAnimation !== false} onChange={(event) => setTheme({ shapeAnimation: event.value })} /></div>
            </div>
          </article>
        </TabPanel>

        <TabPanel header="Theme">
          <article className="panel settings-grid-panel">
            <header><Palette size={20} /><div><h3>Layout Theme</h3><span>Color scheme, active preset, scale, radius, and input style.</span></div></header>
            <label><span>Color Scheme</span><SelectButton value={theme.mode || 'light'} options={schemeOptions} onChange={(event) => setTheme({ mode: event.value || 'light' })} /></label>
            <label><span>Active Preset</span><Dropdown value={theme.preset || 'harbor'} options={presetOptions} onChange={(event) => setTheme({ preset: event.value })} /></label>
            <label><span>Input Style</span><SelectButton value={theme.formStyle || 'outlined'} options={inputStyleOptions} onChange={(event) => setTheme({ formStyle: event.value || 'outlined' })} /></label>
            <label><span>Scale <strong>{theme.fontSize}px</strong></span><Slider value={theme.fontSize} min={12} max={16} onChange={(event) => setTheme({ fontSize: event.value })} /></label>
            <label><span>Border Radius <strong>{theme.radius}px</strong></span><Slider value={theme.radius} min={2} max={8} onChange={(event) => setTheme({ radius: event.value })} /></label>
            <div className="settings-actions">
              <Button label="Open Theme Engine" icon="pi pi-palette" onClick={() => window.dispatchEvent(new Event('open-theme-customizer'))} />
              <Button label="Reset Theme" icon="pi pi-undo" outlined onClick={resetTheme} />
            </div>
          </article>
        </TabPanel>

        <TabPanel header="Notifications">
          <article className="panel settings-grid-panel">
            <header><Bell size={20} /><div><h3>Notification controls</h3><span>Email, browser, approval, and operational alerts.</span></div></header>
            <div className="settings-list">
              <div><span>Browser notifications</span><InputSwitch checked /></div>
              <div><span>Email digest</span><InputSwitch checked /></div>
              <div><span>Approval alerts</span><InputSwitch checked /></div>
              <div><span>Security alerts</span><InputSwitch checked /></div>
              <div><span>Weekly reports</span><InputSwitch checked={false} /></div>
            </div>
          </article>
        </TabPanel>

        <TabPanel header="Security">
          <article className="panel settings-grid-panel">
            <header><ShieldCheck size={20} /><div><h3>Security settings</h3><span>JWT refresh, idle timeout, route guards, and login history placeholders.</span></div></header>
            <div className="settings-option-grid">
              <label><span>Idle timeout</span><Dropdown value="30 minutes" options={['15 minutes', '30 minutes', '60 minutes']} /></label>
              <label><span>Session policy</span><Dropdown value="Refresh token" options={['Refresh token', 'Strict session', 'Remember device']} /></label>
            </div>
            <div className="settings-list">
              <div><span>MFA required</span><InputSwitch checked /></div>
              <div><span>IP allowlist</span><InputSwitch checked={false} /></div>
              <div><span>Export approval</span><InputSwitch checked /></div>
            </div>
            <Button label="Download login history" icon="pi pi-download" />
          </article>
        </TabPanel>

        <TabPanel header="Data">
          <article className="panel settings-grid-panel">
            <header><Database size={20} /><div><h3>Data and exports</h3><span>Table density, export defaults, retention, and audit output.</span></div></header>
            <div className="settings-option-grid">
              <label><span>Default export</span><Dropdown value="Excel" options={['Excel', 'PDF', 'CSV']} /></label>
              <label><span>Rows per page</span><Dropdown value="8" options={['8', '16', '32', '50']} /></label>
              <label><span>Audit retention</span><Dropdown value="180 days" options={['90 days', '180 days', '365 days']} /></label>
            </div>
            <div className="settings-list">
              <div><span>Auto-save table filters</span><InputSwitch checked={false} /></div>
              <div><span>Include headers in export</span><InputSwitch checked /></div>
              <div><span>Mask sensitive fields</span><InputSwitch checked /></div>
            </div>
          </article>
        </TabPanel>
      </TabView>
    </div>
  )
}
