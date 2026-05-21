import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { yupResolver } from '@hookform/resolvers/yup'
import { Controller, useForm } from 'react-hook-form'
import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'
import { Password } from 'primereact/password'
import { Checkbox } from 'primereact/checkbox'
import { BadgeCheck, Building2, Fingerprint, Landmark, RadioTower, ShieldCheck } from 'lucide-react'
import * as yup from 'yup'
import { mockApi } from '../../services/mockApi'
import { useAppStore } from '../../store/useAppStore'
import loginAdminImage from '../../assets/login/login-admin.png'
import loginFinanceImage from '../../assets/login/login-finance.png'
import loginOperatorImage from '../../assets/login/login-operator.png'
import loginPartnerImage from '../../assets/login/login-partner.png'

type CssVarStyle = CSSProperties & Record<`--${string}`, string>

const schema = yup.object({
  email: yup.string().email().required(),
  password: yup.string().min(6).required(),
  remember: yup.boolean(),
})

const loginModels = [
  {
    id: 'operator',
    title: 'Operator Login',
    eyebrow: 'Gate and yard desk',
    icon: Fingerprint,
    badge: 'Fast lane',
    image: loginOperatorImage,
    fieldLabel: 'Operator email',
    submitLabel: 'Enter gate workspace',
    email: 'admin@octopuscfs.local',
    password: 'admin123',
    stats: ['Live queue', 'RFID ready', 'Shift view'],
    note: 'Fast access for daily terminal movements, live queue review, and exception capture.',
  },
  {
    id: 'admin',
    title: 'Admin Login',
    eyebrow: 'Control center',
    icon: ShieldCheck,
    badge: 'Secure admin',
    image: loginAdminImage,
    fieldLabel: 'Admin email',
    submitLabel: 'Open admin console',
    email: 'admin@octopuscfs.local',
    password: 'admin123',
    stats: ['Roles', 'Audit', 'Settings'],
    note: 'Role, permission, audit, and configuration workspace for CSF leadership teams.',
  },
  {
    id: 'partner',
    title: 'Partner Login',
    eyebrow: 'Shipping partner',
    icon: Building2,
    badge: 'Customer portal',
    image: loginPartnerImage,
    fieldLabel: 'Partner email',
    submitLabel: 'Open partner portal',
    email: 'partner@octopuscfs.local',
    password: 'partner123',
    stats: ['Reports', 'Documents', 'ETA view'],
    note: 'Customer-facing view for reports, delivery visibility, documents, and service status.',
  },
  {
    id: 'finance',
    title: 'Finance Login',
    eyebrow: 'Billing and release',
    icon: Landmark,
    badge: 'Finance desk',
    image: loginFinanceImage,
    fieldLabel: 'Finance email',
    submitLabel: 'Open billing desk',
    email: 'finance@octopuscfs.local',
    password: 'finance123',
    stats: ['Invoices', 'Payments', 'Release hold'],
    note: 'Billing desk access for invoices, payment status, delivery orders, and release approvals.',
  },
]

export default function Login() {
  const navigate = useNavigate()
  const scrollLock = useRef(false)
  const [activeModel, setActiveModel] = useState(loginModels[0])
  const login = useAppStore((state) => state.login)
  const notify = useAppStore((state) => state.notify)
  const { control, handleSubmit, formState, reset } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { email: activeModel.email, password: activeModel.password, remember: true },
  })

  useEffect(() => {
    document.documentElement.dataset.loginPage = activeModel.id
    return () => {
      delete document.documentElement.dataset.loginPage
    }
  }, [activeModel.id])

  const selectModel = (model) => {
    setActiveModel(model)
    reset({ email: model.email, password: model.password, remember: true })
  }

  const onModelWheel = (event) => {
    if (scrollLock.current) return
    scrollLock.current = true
    const currentIndex = loginModels.findIndex((model) => model.id === activeModel.id)
    const direction = event.deltaY > 0 ? 1 : -1
    const nextIndex = (currentIndex + direction + loginModels.length) % loginModels.length
    selectModel(loginModels[nextIndex])
    window.setTimeout(() => {
      scrollLock.current = false
    }, 360)
  }

  const onSubmit = async (values) => {
    const session = await mockApi.login(values)
    login(session)
    notify(`Signed in with ${activeModel.title}.`)
    navigate('/dashboard')
  }

  return (
    <form className={`auth-card auth-card-modern login-page-card login-page-${activeModel.id}`} style={{ '--login-preview-image': `url(${activeModel.image})` } as CssVarStyle} onSubmit={handleSubmit(onSubmit)}>
      <div className="auth-card-head auth-card-head-modern">
        <span className="brand-mark">OC</span>
        <div>
          <span className="eyebrow">{activeModel.eyebrow}</span>
          <h2>{activeModel.title}</h2>
        </div>
        <BadgeCheck className="auth-trust-icon" size={24} aria-hidden="true" />
      </div>
      <section className="login-page-preview" aria-label={`${activeModel.title} preview`}>
        <div>
          <span>{activeModel.badge}</span>
          <strong>{activeModel.title}</strong>
          <small>{activeModel.note}</small>
        </div>
        <RadioTower size={34} aria-hidden="true" />
      </section>
      <p>{activeModel.note}</p>
      <div className="login-model-strip" onWheel={onModelWheel} aria-label="Login model selector">
        {loginModels.map((model) => {
          const Icon = model.icon
          const selected = model.id === activeModel.id
          return (
            <button className={selected ? 'active' : ''} key={model.id} type="button" onClick={() => selectModel(model)} aria-pressed={selected}>
              <Icon size={18} aria-hidden="true" />
              <span>
                <strong>{model.title}</strong>
                <small>{model.eyebrow}</small>
              </span>
            </button>
          )
        })}
      </div>
      <div className="login-mini-stats" aria-label="Selected login features">
        {activeModel.stats.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <label>
        <span>{activeModel.fieldLabel}</span>
        <Controller name="email" control={control} render={({ field }) => <InputText {...field} autoComplete="email" />} />
        {formState.errors.email && <small>{formState.errors.email.message}</small>}
      </label>
      <label>
        <span>Password</span>
        <Controller name="password" control={control} render={({ field }) => <Password {...field} feedback={false} toggleMask autoComplete="current-password" />} />
        {formState.errors.password && <small>{formState.errors.password.message}</small>}
      </label>
      <div className="auth-row"><Controller name="remember" control={control} render={({ field }) => <Checkbox inputId="remember" checked={field.value} onChange={(event) => field.onChange(event.checked)} />} /><label htmlFor="remember">Remember device</label><Link to="/forgot-password">Forgot password?</Link></div>
      <Button label={activeModel.submitLabel} icon="pi pi-lock-open" type="submit" />
      <button className="sso-button" type="button">
        <i className="pi pi-building" />
        Enterprise SSO ready
      </button>
    </form>
  )
}
