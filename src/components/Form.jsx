import { useId, useState } from 'react'
import { motion } from 'framer-motion'
import { Check, RotateCcw, Send } from 'lucide-react'
import { track } from '../utils/tracking'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const URL_RE = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(:\d+)?(\/\S*)?$/i
const TEL_RE = /^[+()\d][\d\s()+-]{5,}$/

export const Field = ({ label, htmlFor, error, hint, required, children }) => (
  <div>
    <label htmlFor={htmlFor} className="mb-1.5 block font-display text-sm font-semibold text-ink">
      {label}
      {required && <span className="ml-0.5 text-tangerine-deep" aria-hidden="true"> *</span>}
    </label>
    {children}
    {hint && !error && <p className="mt-1 text-xs text-ink-500">{hint}</p>}
    {error && (
      <p id={htmlFor ? `${htmlFor}-err` : undefined} className="mt-1.5 text-sm font-bold text-tangerine-deep" role="alert">
        {error}
      </p>
    )}
  </div>
)

const validateField = (f, value) => {
  const empty = value instanceof File ? false : Array.isArray(value) ? value.length === 0 : !String(value ?? '').trim()
  if (f.required && empty) return `${f.label} is required`
  if (empty) return ''
  if (f.type === 'file') {
    const ext = value.name.split('.').pop().toLowerCase()
    if (f.exts && !f.exts.includes(ext)) return `Allowed file types: ${f.exts.join(', ').toUpperCase()}`
    if (f.maxMB && value.size > f.maxMB * 1024 * 1024) return `Max file size is ${f.maxMB}MB`
    return ''
  }
  if (f.type === 'email' && !EMAIL_RE.test(value)) return 'Enter a valid email address'
  if (f.type === 'url' && !URL_RE.test(value.trim())) return 'Enter a valid web address, e.g. example.com'
  if (f.type === 'tel' && !TEL_RE.test(value.trim())) return 'Enter a valid phone number'
  if (f.type === 'number' && Number.isNaN(Number(value))) return 'Enter a number'
  if (f.minLength && String(value).trim().length < f.minLength) return `Please add a little more detail (at least ${f.minLength} characters)`
  return ''
}

const initialFor = (fields) =>
  Object.fromEntries(
    fields.map((f) => [f.name, f.type === 'chips' ? [] : f.type === 'file' ? null : f.default ?? '']),
  )

/**
 * Config-driven, client-side-only form. Nothing is ever sent to a server: on success it shows an
 * honest demo confirmation. Only the event name and a field count go to the local tracking util,
 * never the typed values.
 */
export const DemoForm = ({
  fields,
  submitLabel = 'Send',
  eventName = 'form_submit',
  successTitle = 'Thanks, that works!',
  successText = 'Your details passed validation.',
  footnote,
  note,
  cancelLabel,
  onCancel,
}) => {
  const uid = useId()
  const [values, setValues] = useState(() => initialFor(fields))
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  const set = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }))
  }

  const blur = (f) => setErrors((e) => ({ ...e, [f.name]: validateField(f, values[f.name]) }))

  const visible = fields.filter((f) => !f.showIf || f.showIf(values))

  const submit = (e) => {
    e.preventDefault()
    const next = {}
    visible.forEach((f) => {
      const msg = validateField(f, values[f.name])
      if (msg) next[f.name] = msg
    })
    setErrors(next)
    const firstBad = visible.find((f) => next[f.name])
    if (firstBad) {
      document.getElementById(`${uid}-${firstBad.name}`)?.focus()
      return
    }
    const filled = visible.filter((f) => (Array.isArray(values[f.name]) ? values[f.name].length : values[f.name] && String(values[f.name]).trim())).length
    track(eventName, { demo: true, fieldsFilled: filled })
    setDone(true)
  }

  const reset = () => {
    setValues(initialFor(fields))
    setErrors({})
    setDone(false)
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-forest bg-white p-8 text-center shadow-tab md:p-10" role="status">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 14 }}
          className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-lime text-forest-950"
        >
          <Check className="h-10 w-10" strokeWidth={3} />
        </motion.div>
        <h3 className="mt-6 text-2xl font-semibold">{successTitle}</h3>
        <p className="mx-auto mt-3 max-w-md text-ink-700">{successText}</p>
        <p className="mx-auto mt-4 max-w-md rounded-2xl bg-ochre-soft px-4 py-3 text-sm font-bold text-ink">
          Demo preview: this site is front-end only, so nothing was sent or stored. To reach the team, email info@appvorix.com.
        </p>
        <button type="button" onClick={reset} className="btn btn-white btn-sm mt-6">
          <RotateCcw className="h-4 w-4" /> Fill it in again
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-2xl border border-forest bg-white p-6 shadow-tab md:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        {visible.map((f) => {
          const id = `${uid}-${f.name}`
          const err = errors[f.name]
          const common = {
            id,
            name: f.name,
            'aria-invalid': err ? true : undefined,
            'aria-describedby': err ? `${id}-err` : undefined,
            className: `input ${err ? 'input-error' : ''}`,
            onBlur: () => blur(f),
          }
          let control
          if (f.type === 'select') {
            control = (
              <select {...common} value={values[f.name]} onChange={(e) => set(f.name, e.target.value)}>
                <option value="">{f.placeholder || 'Choose one'}</option>
                {f.options.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            )
          } else if (f.type === 'textarea') {
            control = (
              <textarea {...common} rows={f.rows || 5} value={values[f.name]} placeholder={f.placeholder} onChange={(e) => set(f.name, e.target.value)} />
            )
          } else if (f.type === 'file') {
            const file = values[f.name]
            control = (
              <input
                {...common}
                type="file"
                accept={f.exts ? f.exts.map((x) => `.${x}`).join(',') : undefined}
                className={`input cursor-pointer file:mr-4 file:cursor-pointer file:rounded-md file:border-0 file:bg-lime file:px-4 file:py-2 file:font-display file:font-semibold file:text-ink ${err ? 'input-error' : ''}`}
                onChange={(e) => {
                  const picked = e.target.files?.[0] || null
                  set(f.name, picked)
                  setErrors((er) => ({ ...er, [f.name]: picked ? validateField(f, picked) : '' }))
                }}
                aria-label={file ? `${f.label}: ${file.name}` : f.label}
              />
            )
          } else if (f.type === 'choice') {
            control = (
              <div id={id} className="flex flex-wrap gap-2" role="group" aria-label={f.label} tabIndex={-1}>
                {f.options.map((o) => (
                  <button key={o} type="button" aria-pressed={values[f.name] === o} className="chip" onClick={() => set(f.name, o)}>
                    {values[f.name] === o && <Check className="h-4 w-4" />}
                    {o}
                  </button>
                ))}
              </div>
            )
          } else if (f.type === 'chips') {
            control = (
              <div id={id} className="flex flex-wrap gap-2" role="group" aria-label={f.label} tabIndex={-1}>
                {f.options.map((o) => {
                  const on = values[f.name].includes(o)
                  return (
                    <button
                      key={o}
                      type="button"
                      className="chip"
                      aria-pressed={on}
                      onClick={() => set(f.name, on ? values[f.name].filter((x) => x !== o) : [...values[f.name], o])}
                    >
                      {on && <Check className="h-4 w-4" />}
                      {o}
                    </button>
                  )
                })}
              </div>
            )
          } else {
            control = (
              <input {...common} type={f.type === 'url' ? 'text' : f.type || 'text'} inputMode={f.type === 'url' ? 'url' : undefined} value={values[f.name]} placeholder={f.placeholder} autoComplete={f.autoComplete} readOnly={f.readOnly} min={f.min} step={f.step} onChange={(e) => set(f.name, e.target.value)} />
            )
          }
          return (
            <div key={f.name} className={f.half ? '' : 'sm:col-span-2'}>
              <Field label={f.label} htmlFor={id} required={f.required} hint={f.hint} error={err}>
                {control}
              </Field>
            </div>
          )
        })}
      </div>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn btn-white w-full sm:w-auto">
            {cancelLabel || 'Cancel'}
          </button>
        )}
        <button type="submit" className="btn btn-primary w-full sm:w-auto">
          <Send className="h-5 w-5" /> {submitLabel}
        </button>
      </div>
      {note && <p className="mt-4 text-sm font-semibold text-ink-700">{note}</p>}
      <p className="mt-3 text-xs leading-relaxed text-ink-500">
        {footnote || 'Front-end demo: submitting checks your answers and shows a confirmation. Nothing is sent to a server.'}
      </p>
    </form>
  )
}
