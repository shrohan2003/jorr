import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { Dialog } from '../components/Dialog'
import { TemplateMessage } from '../components/TemplateMessage'
import { Totals } from '../components/Totals'
import { findProduct, findVariant } from '../data/products'
import { bag, deliveryCost, totals, type Zone } from '../lib/bag'
import { taka } from '../lib/money'
import { useHydrated } from '../lib/persisted'
import { validate, type CheckoutForm, type Errors } from '../lib/validate'

const blank: CheckoutForm = { name: '', phone: '', email: '', address: '', area: '' }
const fields: { key: keyof CheckoutForm; label: string; type?: string; auto: string; optional?: true }[] = [
  { key: 'name', label: 'Full name', auto: 'name' },
  { key: 'phone', label: 'Mobile number', type: 'tel', auto: 'tel' },
  { key: 'email', label: 'Email', type: 'email', auto: 'email', optional: true },
  { key: 'address', label: 'Address and floor', auto: 'street-address' },
  { key: 'area', label: 'City or district', auto: 'address-level2' },
]
const zones: [Zone, string, string][] = [['dhaka', 'Inside Dhaka', '1 to 3 days'], ['outside', 'Outside Dhaka', '3 to 6 days']]
const payments = [['cash', 'Cash on delivery', 'Pay at the door'], ['mobile', 'Mobile banking', 'A real store would open the payment app here']] as const

export function Checkout() {
  const lines = bag.use()
  const ready = useHydrated()
  const navigate = useNavigate()
  const formRef = useRef<HTMLFormElement>(null)
  // What a visitor types stays in this component. It is never stored or sent.
  const [form, setForm] = useState(blank)
  const [errors, setErrors] = useState<Errors>({})
  const [tried, setTried] = useState(false)
  const [zone, setZone] = useState<Zone>('dhaka')
  const [payment, setPayment] = useState<string>('cash')
  const [done, setDone] = useState(false)
  const sum = totals(lines, zone)

  if (!ready) return <div className="page"><h1>Checkout</h1><div className="loading" role="status" aria-label="Loading checkout"><i /><i /><i /></div></div>
  if (!lines.length) {
    return (
      <div className="page">
        <h1>Checkout</h1>
        <div className="nothing"><p>There is nothing in your bag yet.</p><Link className="button" to="/shop">See all equipment</Link></div>
      </div>
    )
  }

  const change = (key: keyof CheckoutForm, value: string) => {
    const next = { ...form, [key]: value }
    setForm(next)
    if (tried) setErrors(validate(next))
  }
  const confirm = (event: React.FormEvent) => {
    event.preventDefault()
    const found = validate(form)
    setErrors(found)
    setTried(true)
    const bad = fields.find(({ key }) => found[key])
    if (bad) formRef.current?.querySelector<HTMLInputElement>(`#${bad.key}`)?.focus()
    else setDone(true)
  }

  return (
    <div className="checkout">
      <aside className="checkout__order" aria-label="Your order">
        <h2>Your order</h2>
        <ul>
          {lines.map((l) => {
            const product = findProduct(l.slug)!
            const variant = findVariant(product, l.variant)!
            return <li key={l.slug + l.variant}><strong>{product.name}</strong><span>{product.what}{product.variants.length > 1 && `, ${variant.label}`} × {l.qty}</span><b>{taka(variant.price * l.qty)}</b></li>
          })}
        </ul>
        <Totals sum={sum} where={zone === 'dhaka' ? 'in Dhaka' : 'outside Dhaka'} />
      </aside>
      <form ref={formRef} noValidate onSubmit={confirm}>
        <h1>Checkout</h1>
        <p>This is a demo. Made-up details are fine: nothing you type is sent or saved.</p>
        <fieldset>
          <legend>Where are the stairs?</legend>
          {fields.map(({ key, label, type = 'text', auto, optional }) => (
            <div key={key} className="field">
              <label htmlFor={key}>{label}{optional && <small> (optional)</small>}</label>
              <input id={key} name={key} type={type} autoComplete={auto} value={form[key]} aria-invalid={!!errors[key]}
                aria-describedby={errors[key] ? `${key}-error` : undefined} onChange={(e) => change(key, e.target.value)} />
              {errors[key] && <em id={`${key}-error`}>{errors[key]}</em>}
            </div>
          ))}
        </fieldset>
        <fieldset className="pick">
          <legend>Delivery for {sum.kg} kg</legend>
          {zones.map(([id, label, time]) => (
            <label key={id}><input type="radio" name="zone" checked={zone === id} onChange={() => setZone(id)} /><span>{label}<small>{time}</small></span><b>{taka(deliveryCost(sum.kg, id))}</b></label>
          ))}
        </fieldset>
        <fieldset className="pick">
          <legend>Payment</legend>
          {payments.map(([id, label, note]) => (
            <label key={id}><input type="radio" name="payment" checked={payment === id} onChange={() => setPayment(id)} /><span>{label}<small>{note}</small></span></label>
          ))}
        </fieldset>
        {Object.keys(errors).length > 0 && <p className="is-error" role="alert">Please fix the marked fields above.</p>}
        <button type="submit" className="button button--coral">Confirm order</button>
      </form>
      <Dialog open={done} onClose={() => setDone(false)} title="This is a template" className="dialog--template">
        <TemplateMessage kg={sum.kg} onContinue={() => { setDone(false); navigate('/shop') }} />
      </Dialog>
    </div>
  )
}
