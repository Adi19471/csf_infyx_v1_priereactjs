import { useEffect, useState, type CSSProperties } from 'react'
import { Button } from 'primereact/button'
import { Dropdown } from 'primereact/dropdown'
import { InputNumber } from 'primereact/inputnumber'
import { InputSwitch } from 'primereact/inputswitch'
import { SelectButton } from 'primereact/selectbutton'
import { Slider } from 'primereact/slider'
import { Anchor, BriefcaseBusiness, Check, CircleDashed, Leaf, LoaderCircle, Moon, Palette, Shapes, Sparkles, Terminal, Waves, Zap } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'

const fonts = [
  'Inter, system-ui, sans-serif',
  'system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif',
  'Arial, Helvetica, sans-serif',
  'Segoe UI, system-ui, sans-serif',
  'Roboto, Arial, sans-serif',
  'Poppins, Inter, system-ui, sans-serif',
  'Nunito Sans, Arial, sans-serif',
  'Source Sans 3, Arial, sans-serif',
  'IBM Plex Sans, Arial, sans-serif',
  'Trebuchet MS, system-ui, sans-serif',
  'Verdana, Geneva, sans-serif',
  'Tahoma, Geneva, sans-serif',
  'Calibri, Arial, sans-serif',
  'Georgia, serif',
  'Cambria, Georgia, serif',
]

const fontOptions = fonts.map((font) => ({ label: font.split(',')[0], value: font }))
const layoutOptions = [
  { label: 'Static', value: 'static' },
  { label: 'Overlay', value: 'overlay' },
  { label: 'Slim', value: 'slim' },
  { label: 'Compact', value: 'compact-menu' },
  { label: 'Horizontal', value: 'horizontal' },
  { label: 'Reveal', value: 'reveal' },
  { label: 'Drawer', value: 'drawer' },
]
const colorSchemeOptions = [
  { label: 'Light', value: 'light' },
  { label: 'Dim', value: 'dim' },
  { label: 'Dark', value: 'dark' },
]
const colorSchemePalettes = {
  light: {
    mode: 'light',
    ground: '#eef3f8',
    card: '#ffffff',
    strong: '#f8fbff',
    sidebar: '#132238',
    sidebarText: '#d8e4f2',
    navbar: '#ffffff',
    text: '#172033',
    muted: '#64748b',
    border: '#cfd8e5',
    glow: 'rgba(15, 94, 168, 0.18)',
  },
  dim: {
    mode: 'dim',
    ground: '#111827',
    card: '#1f2937',
    strong: '#172033',
    sidebar: '#0f172a',
    sidebarText: '#dbeafe',
    navbar: '#172033',
    text: '#edf2f7',
    muted: '#a7b4c6',
    border: '#334155',
    glow: 'rgba(45, 212, 191, 0.18)',
  },
  dark: {
    mode: 'dark',
    ground: '#08111f',
    card: '#111c2d',
    strong: '#0d1726',
    sidebar: '#050b14',
    sidebarText: '#d8e4f2',
    navbar: '#0d1726',
    text: '#e8f1fb',
    muted: '#99aac1',
    border: '#26384f',
    glow: 'rgba(96, 165, 250, 0.22)',
  },
}
const formStyleOptions = [
  { label: 'Outlined', value: 'outlined' },
  { label: 'Filled', value: 'filled' },
  { label: 'Soft', value: 'soft' },
]
const loaderOptions = [
  { label: 'Orbit', value: 'orbit' },
  { label: 'Pulse', value: 'pulse' },
  { label: 'Bars', value: 'bars' },
]

const presets = [
  {
    name: 'Harbor Command',
    icon: Anchor,
    description: 'Calm port operations with blue and teal control surfaces.',
    preset: 'harbor',
    primary: '#0f5ea8',
    accent: '#0f766e',
    warning: '#b7791f',
    ground: '#eef3f8',
    card: '#ffffff',
    strong: '#f8fbff',
    sidebar: '#132238',
    sidebarText: '#d8e4f2',
    navbar: '#ffffff',
    text: '#172033',
    muted: '#64748b',
    border: '#cfd8e5',
    glow: 'rgba(15, 94, 168, 0.18)',
  },
  {
    name: 'Terminal Slate',
    icon: Terminal,
    description: 'Sharp enterprise dashboard palette for dense data screens.',
    preset: 'terminal',
    primary: '#2563eb',
    accent: '#14b8a6',
    warning: '#f59e0b',
    ground: '#f3f6fb',
    card: '#ffffff',
    strong: '#f8fafc',
    sidebar: '#0f172a',
    sidebarText: '#dbeafe',
    navbar: '#ffffff',
    text: '#111827',
    muted: '#64748b',
    border: '#d7deea',
    glow: 'rgba(37, 99, 235, 0.2)',
  },
  {
    name: 'Customs Emerald',
    icon: Leaf,
    description: 'Fresh customs and clearance theme with strong green accents.',
    preset: 'emerald',
    primary: '#047857',
    accent: '#1d4ed8',
    warning: '#c27803',
    ground: '#edf7f3',
    card: '#ffffff',
    strong: '#f7fffb',
    sidebar: '#073b32',
    sidebarText: '#d1fae5',
    navbar: '#ffffff',
    text: '#10231e',
    muted: '#587066',
    border: '#c8ddd5',
    glow: 'rgba(4, 120, 87, 0.18)',
  },
  {
    name: 'Fusion Indigo',
    icon: Sparkles,
    description: 'Premium SaaS look with indigo, cyan, and soft contrast.',
    preset: 'fusion',
    primary: '#4f46e5',
    accent: '#0891b2',
    warning: '#d97706',
    ground: '#f4f4fb',
    card: '#ffffff',
    strong: '#fafaff',
    sidebar: '#252049',
    sidebarText: '#e0e7ff',
    navbar: '#ffffff',
    text: '#1f2340',
    muted: '#667085',
    border: '#d8d8eb',
    glow: 'rgba(79, 70, 229, 0.2)',
  },
  {
    name: 'Night Ops',
    icon: Moon,
    description: 'Dark command-center styling for late shift operations.',
    preset: 'night',
    mode: 'dark',
    primary: '#60a5fa',
    accent: '#2dd4bf',
    warning: '#fbbf24',
    ground: '#08111f',
    card: '#111c2d',
    strong: '#0d1726',
    sidebar: '#050b14',
    sidebarText: '#d8e4f2',
    navbar: '#0d1726',
    text: '#e8f1fb',
    muted: '#99aac1',
    border: '#26384f',
    glow: 'rgba(96, 165, 250, 0.22)',
  },
  {
    name: 'Coastal Pro',
    icon: Waves,
    description: 'Modern clean theme with ocean blue, mint, and bright panels.',
    preset: 'coastal',
    primary: '#0369a1',
    accent: '#0d9488',
    warning: '#ca8a04',
    ground: '#f0f8fb',
    card: '#ffffff',
    strong: '#f7fcff',
    sidebar: '#0c3444',
    sidebarText: '#d8f3ff',
    navbar: '#ffffff',
    text: '#102331',
    muted: '#5b7280',
    border: '#c9dde7',
    glow: 'rgba(3, 105, 161, 0.17)',
  },
  {
    name: 'Graphite Lime',
    icon: Zap,
    description: 'High-energy operational palette with graphite and lime signals.',
    preset: 'graphite',
    primary: '#334155',
    accent: '#65a30d',
    warning: '#d97706',
    ground: '#f6f8f5',
    card: '#ffffff',
    strong: '#fbfdf8',
    sidebar: '#1e293b',
    sidebarText: '#e2f4d0',
    navbar: '#ffffff',
    text: '#18212f',
    muted: '#637083',
    border: '#d7dfcf',
    glow: 'rgba(101, 163, 13, 0.16)',
  },
  {
    name: 'Executive Copper',
    icon: BriefcaseBusiness,
    description: 'Warm professional finance and management theme.',
    preset: 'copper',
    primary: '#9a3412',
    accent: '#0f766e',
    warning: '#b7791f',
    ground: '#f8f5f1',
    card: '#ffffff',
    strong: '#fffaf4',
    sidebar: '#2b211b',
    sidebarText: '#f7dfc9',
    navbar: '#ffffff',
    text: '#2b211b',
    muted: '#75685f',
    border: '#e3d5c9',
    glow: 'rgba(154, 52, 18, 0.15)',
  },
]

const menuThemes = [
  { name: 'Light', sidebar: '#ffffff', sidebarText: '#334155', navbar: '#ffffff', border: '#d7deea' },
  { name: 'Slate', sidebar: '#1f2937', sidebarText: '#f8fafc', navbar: '#ffffff', border: '#d7deea' },
  { name: 'Blue', sidebar: '#1d4ed8', sidebarText: '#dbeafe', navbar: '#ffffff', border: '#d7deea' },
  { name: 'Blue Gray', sidebar: '#374957', sidebarText: '#e2e8f0', navbar: '#ffffff', border: '#d7deea' },
  { name: 'Coffee', sidebar: '#5d4037', sidebarText: '#ffedd5', navbar: '#ffffff', border: '#e3d5c9' },
  { name: 'Teal', sidebar: '#0891b2', sidebarText: '#ecfeff', navbar: '#ffffff', border: '#c9dde7' },
  { name: 'Green', sidebar: '#2f963f', sidebarText: '#f0fdf4', navbar: '#ffffff', border: '#c8ddd5' },
  { name: 'Indigo', sidebar: '#3949ab', sidebarText: '#e0e7ff', navbar: '#ffffff', border: '#d8d8eb' },
  { name: 'Purple', sidebar: '#512da8', sidebarText: '#ede9fe', navbar: '#ffffff', border: '#d8d8eb' },
  { name: 'Orange', sidebar: '#f57c00', sidebarText: '#fff7ed', navbar: '#ffffff', border: '#f3d2b4' },
  { name: 'Rose', sidebar: '#c2185b', sidebarText: '#fce7f3', navbar: '#ffffff', border: '#ead0dc' },
  { name: 'Violet', sidebar: '#7b1fa2', sidebarText: '#f3e8ff', navbar: '#ffffff', border: '#dac7e9' },
  { name: 'Deep Teal', sidebar: '#008577', sidebarText: '#ccfbf1', navbar: '#ffffff', border: '#bfe5df' },
]

const componentThemes = [
  { name: 'Sky', primary: '#2ea3f2', accent: '#0f766e', warning: '#f59e0b', glow: 'rgba(46, 163, 242, 0.2)' },
  { name: 'Green', primary: '#5dbb63', accent: '#0d9488', warning: '#f59e0b', glow: 'rgba(93, 187, 99, 0.18)' },
  { name: 'Lime', primary: '#93c95f', accent: '#047857', warning: '#d97706', glow: 'rgba(147, 201, 95, 0.18)' },
  { name: 'Magenta', primary: '#ab47bc', accent: '#0891b2', warning: '#f59e0b', glow: 'rgba(171, 71, 188, 0.2)' },
  { name: 'Violet', primary: '#7551c9', accent: '#14b8a6', warning: '#f59e0b', glow: 'rgba(117, 81, 201, 0.2)' },
  { name: 'Indigo', primary: '#5c6bc0', accent: '#0d9488', warning: '#f59e0b', glow: 'rgba(92, 107, 192, 0.2)' },
  { name: 'Amber', primary: '#ffa726', accent: '#0f766e', warning: '#d97706', glow: 'rgba(255, 167, 38, 0.18)' },
  { name: 'Cyan', primary: '#26c6da', accent: '#047857', warning: '#d97706', glow: 'rgba(38, 198, 218, 0.18)' },
  { name: 'Pink', primary: '#ec407a', accent: '#0891b2', warning: '#f59e0b', glow: 'rgba(236, 64, 122, 0.18)' },
  { name: 'Sea', primary: '#26a69a', accent: '#2563eb', warning: '#f59e0b', glow: 'rgba(38, 166, 154, 0.18)' },
]

type CssVarStyle = CSSProperties & Record<`--${string}`, string>

export function ThemeCustomizer() {
  const [open, setOpen] = useState(false)
  const { theme, setTheme, resetTheme, setSidebarCollapsed } = useAppStore()
  const activeMenuTheme = menuThemes.find((item) => item.sidebar.toLowerCase() === (theme.sidebar || '').toLowerCase())
  const activeComponentTheme = componentThemes.find((item) => item.primary.toLowerCase() === (theme.primary || '').toLowerCase())
  const setLayout = (layout) => {
    setSidebarCollapsed(false)
    setTheme({ layout })
  }
  const closePanel = () => {
    document.body.classList.remove('customizer-open')
    setOpen(false)
  }

  useEffect(() => {
    const openPanel = () => {
      document.body.classList.add('customizer-open')
      setOpen(true)
    }
    window.addEventListener('open-theme-customizer', openPanel)
    return () => window.removeEventListener('open-theme-customizer', openPanel)
  }, [])

  return (
    <>
      <Button className="floating-settings" icon={<Palette size={20} />} rounded aria-label="Customize theme" onClick={() => setOpen(true)} />
      <aside className={`theme-panel ${open ? 'open' : ''}`} aria-label="Theme customizer">
        <header>
          <div>
            <span className="eyebrow">Layout Theme</span>
            <h3>PrimeReact Template</h3>
          </div>
          <Button icon="pi pi-times" text rounded aria-label="Close customizer" onClick={closePanel} />
        </header>

        <label>
          <span>Color Scheme</span>
          <SelectButton value={theme.mode || 'light'} options={colorSchemeOptions} onChange={(event) => setTheme(colorSchemePalettes[event.value || 'light'])} />
        </label>

        <label>
          <span>Menu Type</span>
          <SelectButton value={theme.layout || 'static'} options={layoutOptions} onChange={(event) => setLayout(event.value || 'static')} />
        </label>

        <section className="theme-swatch-section" aria-label="Menu themes">
          <h4>Menu Themes</h4>
          <div className="theme-swatch-grid menu-theme-grid">
            {menuThemes.map((item) => (
              <button
                className={activeMenuTheme?.name === item.name ? 'active' : ''}
                key={item.name}
                type="button"
                title={item.name}
                style={{ '--swatch-color': item.sidebar } as CssVarStyle}
                onClick={() => setTheme({ sidebar: item.sidebar, sidebarText: item.sidebarText, navbar: item.navbar, border: item.border })}
              >
                <span>{item.name}</span>
                {activeMenuTheme?.name === item.name && <Check size={18} aria-hidden="true" />}
              </button>
            ))}
          </div>
        </section>

        <section className="theme-swatch-section" aria-label="Component themes">
          <h4>Component Themes</h4>
          <div className="theme-swatch-grid component-theme-grid">
            {componentThemes.map((item) => (
              <button
                className={activeComponentTheme?.name === item.name ? 'active' : ''}
                key={item.name}
                type="button"
                title={item.name}
                style={{ '--swatch-color': item.primary } as CssVarStyle}
                onClick={() => setTheme({ primary: item.primary, accent: item.accent, warning: item.warning, glow: item.glow })}
              >
                <span>{item.name}</span>
                {activeComponentTheme?.name === item.name && <Check size={18} aria-hidden="true" />}
              </button>
            ))}
          </div>
        </section>

        <section className="theme-picker" aria-label="Theme selection">
          <div className="theme-picker-head">
            <div>
              <span className="eyebrow">Themes</span>
              <h4>Full Presets</h4>
            </div>
            <span>8 presets</span>
          </div>
          <div className="preset-grid">
          {presets.map((preset) => {
            const PresetIcon = preset.icon
            return (
              <button
                className={theme.preset === preset.preset ? 'active' : ''}
                key={preset.name}
                type="button"
                onClick={() => setTheme({ ...preset, mode: preset.mode || theme.mode })}
              >
                <span className="preset-preview" style={{ '--preset-sidebar': preset.sidebar, '--preset-primary': preset.primary, '--preset-accent': preset.accent, '--preset-warning': preset.warning, '--preset-ground': preset.ground } as CssVarStyle}>
                  <span className="preset-icon"><PresetIcon size={22} aria-hidden="true" /></span>
                  <i />
                  <i />
                  <i />
                </span>
                <span className="preset-copy">
                  <strong>{preset.name}</strong>
                  <small>{preset.description}</small>
                  <span className="preset-swatches">
                    <i style={{ background: preset.sidebar }} />
                    <i style={{ background: preset.primary }} />
                    <i style={{ background: preset.accent }} />
                    <i style={{ background: preset.warning }} />
                  </span>
                </span>
                {theme.preset === preset.preset && <Check className="preset-check" size={18} aria-hidden="true" />}
              </button>
            )
          })}
          </div>
        </section>

        <label>
          <span>Scale <strong>{theme.fontSize}px</strong></span>
          <Slider value={theme.fontSize} min={12} max={16} onChange={(event) => setTheme({ fontSize: event.value })} />
        </label>

        <label>
          <span>Input Style</span>
          <SelectButton value={theme.formStyle || 'outlined'} options={formStyleOptions} onChange={(event) => setTheme({ formStyle: event.value || 'outlined' })} />
        </label>

        <label>
          <span>Font family</span>
          <Dropdown value={theme.fontFamily} options={fontOptions} onChange={(event) => setTheme({ fontFamily: event.value })} className="w-full" />
        </label>

        <label>
          <span>Border radius</span>
          <InputNumber value={theme.radius} min={2} max={8} suffix=" px" onValueChange={(event) => setTheme({ radius: event.value })} className="w-full" />
        </label>

        <label>
          <span>Loading icon</span>
          <SelectButton value={theme.loaderStyle || 'orbit'} options={loaderOptions} onChange={(event) => setTheme({ loaderStyle: event.value || 'orbit' })} />
        </label>

        <div className="theme-preview-row" aria-hidden="true">
          <div className="theme-preview-card">
            <Shapes size={18} />
            <span>Shapes</span>
          </div>
          <div className="theme-preview-card">
            <LoaderCircle size={18} />
            <span>Loader</span>
          </div>
          <div className="theme-preview-card">
            <CircleDashed size={18} />
            <span>Forms</span>
          </div>
        </div>

        {[
          ['Compact mode', 'compact', theme.compact, (value) => setTheme({ compact: value })],
          ['RTL support', 'rtl', theme.rtl, (value) => setTheme({ rtl: value })],
          ['Animations', 'animations', theme.animations, (value) => setTheme({ animations: value })],
          ['Shape animation', 'shapeAnimation', theme.shapeAnimation !== false, (value) => setTheme({ shapeAnimation: value })],
          ['Fast mode', 'fastMode', theme.fastMode === true, (value) => setTheme({ fastMode: value, animations: !value, shapeAnimation: !value })],
          ['High contrast', 'highContrast', theme.highContrast, (value) => setTheme({ highContrast: value })],
        ].map(([label, key, value, handler]) => (
          <div className="switch-row" key={key}>
            <span>{label}</span>
            <InputSwitch checked={value} onChange={(event) => handler(event.value)} />
          </div>
        ))}

        <Button label="Reset settings" icon="pi pi-undo" outlined onClick={resetTheme} />
      </aside>
      {open && <button className="theme-scrim" type="button" aria-label="Close theme customizer" onClick={closePanel} />}
    </>
  )
}
