import { Controller, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { Button } from 'primereact/button'
import { Calendar } from 'primereact/calendar'
import { Dropdown } from 'primereact/dropdown'
import { InputMask } from 'primereact/inputmask'
import { InputText } from 'primereact/inputtext'
import { InputTextarea } from 'primereact/inputtextarea'
import { MultiSelect } from 'primereact/multiselect'
import * as yup from 'yup'

type AdminFormValues = {
  name: string
  code: string
  module: string
  owner: string
  phone: string
  access: string[]
  effectiveDate: Date | null
  notes: string
}

type AdminInputFormProps = {
  mode?: 'screen' | 'report'
  onSubmit?: (values: AdminFormValues) => void
}

const schema = yup.object({
  name: yup.string().required('Name is required'),
  code: yup.string().required('Code is required'),
  module: yup.string().required('Module is required'),
  owner: yup.string().required('Owner is required'),
  effectiveDate: yup.date().required('Date is required'),
})

export function AdminInputForm({ mode = 'screen', onSubmit }: AdminInputFormProps) {
  const { control, handleSubmit, formState } = useForm<AdminFormValues>({
    resolver: yupResolver(schema) as any,
    defaultValues: {
      name: '',
      code: '',
      module: '',
      owner: '',
      phone: '',
      access: [],
      effectiveDate: null,
      notes: '',
    },
  })

  const submit = (values: AdminFormValues) => onSubmit?.(values)

  return (
    <form className="enterprise-form" onSubmit={handleSubmit(submit as any)}>
      <section className="form-section">
        <header>
          <h3>{mode === 'report' ? 'Report Definition' : 'Administration Details'}</h3>
          <span>Structured input form with validation and reusable field layout</span>
        </header>
        <div className="form-grid three">
          <label>
            <span>{mode === 'report' ? 'Report name' : 'Screen / user name'}</span>
            <Controller name="name" control={control} render={({ field }) => <InputText {...field} placeholder="Enter name" />} />
            {formState.errors.name && <small>{formState.errors.name.message}</small>}
          </label>
          <label>
            <span>Reference code</span>
            <Controller name="code" control={control} render={({ field }) => <InputText {...field} placeholder="OCT-001" />} />
            {formState.errors.code && <small>{formState.errors.code.message}</small>}
          </label>
          <label>
            <span>Module</span>
            <Controller name="module" control={control} render={({ field }) => <Dropdown {...field} options={['Gate In', 'Gate Out', 'Yard', 'Vehicles', 'Containers', 'Admin', 'Reports']} placeholder="Select module" />} />
            {formState.errors.module && <small>{formState.errors.module.message}</small>}
          </label>
          <label>
            <span>Owner</span>
            <Controller name="owner" control={control} render={({ field }) => <InputText {...field} placeholder="Department owner" />} />
            {formState.errors.owner && <small>{formState.errors.owner.message}</small>}
          </label>
          <label>
            <span>Contact / extension</span>
            <Controller name="phone" control={control} render={({ field }) => <InputMask {...field} mask="999-999-9999" placeholder="040-555-0123" />} />
          </label>
          <label>
            <span>Effective date</span>
            <Controller name="effectiveDate" control={control} render={({ field }) => <Calendar {...field} showIcon placeholder="Select date" />} />
            {formState.errors.effectiveDate && <small>{formState.errors.effectiveDate.message}</small>}
          </label>
        </div>
      </section>

      <section className="form-section">
        <header>
          <h3>Access and Output</h3>
          <span>Use this section for roles, report formats, and approval scopes</span>
        </header>
        <div className="form-grid">
          <label>
            <span>{mode === 'report' ? 'Output formats' : 'Access scopes'}</span>
            <Controller name="access" control={control} render={({ field }) => <MultiSelect {...field} options={mode === 'report' ? ['Excel', 'PDF', 'CSV', 'Scheduled Email'] : ['View', 'Create', 'Edit', 'Approve', 'Export', 'Delete']} placeholder="Select options" display="chip" />} />
          </label>
          <label>
            <span>Notes</span>
            <Controller name="notes" control={control} render={({ field }) => <InputTextarea {...field} rows={4} placeholder="Add implementation notes, SLA, or approval rules" />} />
          </label>
        </div>
      </section>

      <div className="form-actions">
        <Button label="Validate" icon="pi pi-shield" outlined type="button" />
        <Button label={mode === 'report' ? 'Save report' : 'Save admin setup'} icon="pi pi-save" type="submit" />
      </div>
    </form>
  )
}
