import { Link } from 'react-router'
import { Look } from '../components/Photo'
import { products } from '../data/products'
import { PORTFOLIO } from '../data/site'

export function About() {
  return (
    <>
      <section className="names">
        <h1>Named after things you already know</h1>
        <p><strong>Jorr</strong> is the Bangla word for force. Nobody remembers model numbers, so every product here borrows an everyday Bangla word that says what it does or what it looks like.</p>
        <ul>
          {products.map((p) => (
            <li key={p.slug}><Link to={`/products/${p.slug}`}><strong>{p.name}</strong><span>{p.means}</span><small>{p.what}</small></Link></li>
          ))}
        </ul>
      </section>
      <section className="behind">
        <Look name="stretch" ratio={1.45} sizes="(min-width: 900px) 40vw, 100vw" alt="A woman stretching sideways on a mat in front of an orange wall" />
        <div>
          <h2>Three rules behind the store</h2>
          <ol>
            <li><strong>Show the weight.</strong> It decides the delivery price and who has to carry the box, so it is on every page.</li>
            <li><strong>Draw the space.</strong> A bench is 1.3 metres long, but you need 2 metres to use it. The planner draws the second number.</li>
            <li><strong>Say what it is.</strong> Every name comes with a plain description.</li>
          </ol>
          <h2>About this website</h2>
          <p>Jorr does not exist. Shanjidul Hasan Rohan designed and built it to show what an equipment store could look like and how it could work.</p>
          <a className="button" href={PORTFOLIO}>See more of Rohan’s work</a>
        </div>
      </section>
    </>
  )
}
