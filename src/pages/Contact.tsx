import { useState } from 'react'
import { DELIVERY, deliveryCost, TWO_PERSON_KG } from '../lib/bag'
import { taka } from '../lib/money'

const examples: [string, number][] = [['Skipping rope', 0.3], ['Dumbbells, 2 × 10 kg', 20], ['Bench', 34], ['Tractor tyre', 90]]

export function Contact() {
  const [message, setMessage] = useState('')
  const [state, setState] = useState<'idle' | 'short' | 'done'>('idle')

  return (
    <div className="page contact">
      <h1>Delivery and contact</h1>
      <section>
        <h2>You pay for the weight</h2>
        <p>The first 10 kg cost {taka(DELIVERY.dhaka.base)} in Dhaka and {taka(DELIVERY.outside.base)} elsewhere. After that, each kilogram adds {taka(DELIVERY.dhaka.perKg)} or {taka(DELIVERY.outside.perKg)}. Above {TWO_PERSON_KG} kg, two people come.</p>
        <table>
          <thead><tr><th scope="col">For example</th><th scope="col">Weight</th><th scope="col">Dhaka</th><th scope="col">Elsewhere</th></tr></thead>
          <tbody>
            {examples.map(([name, kg]) => (
              <tr key={name}><th scope="row">{name}</th><td>{kg} kg</td><td>{taka(deliveryCost(kg, 'dhaka'))}</td><td>{taka(deliveryCost(kg, 'outside'))}</td></tr>
            ))}
          </tbody>
        </table>
        <h2>If it does not suit you</h2>
        <p>Send it back within 14 days if it is clean and dry. Tyres are the exception, for reasons your courier can explain.</p>
      </section>
      <form noValidate onSubmit={(e) => { e.preventDefault(); setState(message.trim().length < 10 ? 'short' : 'done') }}>
        <h2>Ask something</h2>
        {state === 'done' ? (
          <div role="status">
            <p>This is a demo store, so your message was not sent anywhere.</p>
            <button type="button" className="link" onClick={() => { setMessage(''); setState('idle') }}>Write another</button>
          </div>
        ) : (
          <>
            <div className="field">
              <label htmlFor="message">Your question</label>
              <textarea id="message" rows={6} value={message} aria-invalid={state === 'short'} aria-describedby={state === 'short' ? 'message-error' : undefined}
                onChange={(e) => { setMessage(e.target.value); setState('idle') }} />
              {state === 'short' && <em id="message-error">Write at least one short sentence.</em>}
            </div>
            <button type="submit" className="button">Send</button>
          </>
        )}
      </form>
    </div>
  )
}
