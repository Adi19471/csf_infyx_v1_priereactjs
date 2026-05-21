import { yupResolver } from '@hookform/resolvers/yup'
import { useForm, Controller } from 'react-hook-form'
import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'
import { Dropdown } from 'primereact/dropdown'
import { Calendar } from 'primereact/calendar'
import { InputMask } from 'primereact/inputmask'
import * as yup from 'yup'

type DynamicFieldName = 'name' | 'category' | 'date' | 'taxId'
type DynamicFormValues = {
  name: string
  category: string
  date: Date | null
  taxId: string
}

const fields: Array<{ name: DynamicFieldName; label: string; type: 'text' | 'select' | 'date' | 'mask'; options?: string[]; mask?: string }> = [
  { name: 'name', label: 'Legal entity', type: 'text' },
  { name: 'category', label: 'Category', type: 'select', options: ['Customer', 'Supplier', 'Employee'] },
  { name: 'date', label: 'Effective date', type: 'date' },
  { name: 'taxId', label: 'Tax ID', type: 'mask', mask: '99-9999999' },
]

const schema = yup.object({
  name: yup.string().required('Required'),
  category: yup.string().required('Required'),
  date: yup.date().required('Required'),
  taxId: yup.string().required('Required'),
})

export function DynamicFormBuilder() {
  const { control, handleSubmit, formState } = useForm<DynamicFormValues>({ resolver: yupResolver(schema) as any, defaultValues: { name: '', category: '', date: null, taxId: '' } })
  return (
    <form className="dynamic-form panel" onSubmit={handleSubmit(() => null)}>
      <header><h3>Dynamic Form Builder</h3><span>React Hook Form and Yup validation</span></header>
      <div className="form-grid">
        {fields.map((field) => (
          <label key={field.name}>
            <span>{field.label}</span>
            <Controller
              name={field.name}
              control={control}
              render={({ field: input }) => {
                if (field.type === 'select') return <Dropdown {...input} options={field.options} placeholder="Select" />
                if (field.type === 'date') return <Calendar {...input} value={input.value as Date | null} showIcon />
                if (field.type === 'mask') return <InputMask {...input} value={String(input.value || '')} mask={field.mask} />
                return <InputText {...input} value={String(input.value || '')} />
              }}
            />
            {formState.errors[field.name] && <small>{formState.errors[field.name].message}</small>}
          </label>
        ))}
      </div>
      <Button label="Save draft" icon="pi pi-save" />
    </form>
  )
}
