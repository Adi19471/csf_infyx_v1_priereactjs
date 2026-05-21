import { useState } from 'react'
import { Bot, Send } from 'lucide-react'
import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'

export function AiAssistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState(['Ask for report summaries, form autofill hints, or KPI explanations.'])
  const [value, setValue] = useState('')

  const submit = () => {
    if (!value.trim()) return
    setMessages((items) => [...items, value, 'Suggestion ready: review filters, compare periods, then export to PDF.'])
    setValue('')
  }

  return (
    <section className={`ai-widget ${open ? 'open' : ''}`}>
      {open && (
        <div className="ai-panel">
          <header><Bot size={18} /><strong>AI Assistant</strong></header>
          <div className="ai-messages">{messages.map((message, index) => <p key={`${message}-${index}`}>{message}</p>)}</div>
          <div className="ai-input">
            <InputText value={value} onChange={(event) => setValue(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && submit()} />
            <Button icon={<Send size={16} />} rounded onClick={submit} aria-label="Send message" />
          </div>
        </div>
      )}
      <Button icon={<Bot size={20} />} rounded className="ai-toggle" onClick={() => setOpen((value) => !value)} aria-label="AI assistant" />
    </section>
  )
}
