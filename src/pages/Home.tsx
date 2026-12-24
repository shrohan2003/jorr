import { useState } from 'react'
import { Link } from 'react-router'
import { BodyMap } from '../components/BodyMap'
import { Look } from '../components/Photo'
import { RoomPlan } from '../components/RoomPlan'
import { Tile } from '../components/Tile'
import { heaviest, MUSCLES, products, type Muscle } from '../data/products'
import { totals } from '../lib/bag'
import { taka } from '../lib/money'
import { layOut, planLines, PRESETS, toKit } from '../lib/planner'

const byWeight = ['patti-flat-band', 'dori-skipping-rope', 'madur-training-mat', 'daab-medicine-ball', 'kodbel-slam-ball', 'dheu-curl-bar', 'pathor-hex-dumbbells', 'chaka-flip-tyre']
  .map((slug) => products.find((p) => p.slug === slug)!)

const example = { width: 11, depth: 10, kit: toKit(PRESETS.strength) }
const { placed } = layOut(example)
const sum = totals(planLines(example))

export function Home() {
  const [muscle, setMuscle] = useState<Muscle>('back')
  const trains = products.filter((p) => p.muscles[0] === muscle || p.muscles[1] === muscle).slice(0, 4)

  return (
    <>
      <section className="hero">
        <Look className="hero__photo" name="hero" ratio={0.587} sizes="100vw" alt="A hand gripping a black hex dumbbell against a red wall" priority />
        <div className="hero__text">
          <h1>A gym that fits between the bed and the door</h1>
          <p>Weights, ropes and mats for flats, roofs and garages. Plan the room first, then buy what fits.</p>
          <div className="hero__actions">
            <Link className="button" to="/build">Plan your room</Link>
            <Link className="button button--line" to="/shop">See all equipment</Link>
          </div>
        </div>
      </section>

      <section className="train" aria-labelledby="train-title">
        <h2 id="train-title" className="small-title">What do you want to train?</h2>
        <div className="train__pick">
          <ul>
            {(Object.keys(MUSCLES) as Muscle[]).map((m) => (
              <li key={m}><button type="button" aria-pressed={muscle === m} onClick={() => setMuscle(m)}>{MUSCLES[m]}</button></li>
            ))}
          </ul>
          <BodyMap active={[muscle]} onPick={setMuscle} />
        </div>
        <div className="train__result">
          <div className="tiles tiles--two">{trains.map((p) => <Tile key={p.slug} product={p} sizes="(min-width: 1000px) 24vw, 50vw" />)}</div>
          <Link className="button" to={`/shop?muscle=${muscle}`}>Everything for {MUSCLES[muscle].toLowerCase()}</Link>
        </div>
      </section>

      <section className="ladder" aria-labelledby="ladder-title">
        <h2 id="ladder-title" className="small-title">From a ribbon to a tractor tyre</h2>
        <ol>
          {byWeight.map((p, i) => (
            <li key={p.slug} style={{ '--step': i } as React.CSSProperties}>
              <Link to={`/products/${p.slug}`}><strong>{p.name}</strong><span>{p.what}</span><b>{heaviest(p)} kg</b></Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="teaser" aria-labelledby="teaser-title">
        <RoomPlan plan={example} placed={placed} />
        <div>
          <h2 id="teaser-title">Will it fit?</h2>
          <p>This is an 11 by 10 foot bedroom with a bench, dumbbells and a curl bar, drawn with the space you need to use them.</p>
          <dl>
            <div><dt>Equipment</dt><dd>{example.kit.length} pieces</dd></div>
            <div><dt>To carry upstairs</dt><dd>{sum.kg} kg</dd></div>
            <div><dt>Together, {sum.rate * 100}% off</dt><dd>{taka(sum.subtotal - sum.discount)}</dd></div>
          </dl>
          <Link className="button button--coral" to="/build">Try your own room</Link>
        </div>
      </section>

      <section className="dog">
        <Look name="dog" ratio={0.714} sizes="100vw" alt="A French bulldog in a brown hoodie sitting beside a pair of red boxing gloves" />
        <div>
          <h2>Gloves in stock. Dog not included.</h2>
          <Link className="button button--coral" to="/shop?goal=boxing">See boxing gear</Link>
        </div>
      </section>
    </>
  )
}
