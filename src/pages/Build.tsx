import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { RoomPlan } from '../components/RoomPlan'
import { findProduct, findVariant, firstInStock, GOALS, inStock, photosOf, products, type Goal } from '../data/products'
import { addLine, bag, totals } from '../lib/bag'
import { taka } from '../lib/money'
import { layOut, planLines, PRESETS, readPlan, ROOM, toKit, writePlan, type Plan } from '../lib/planner'
import { useUrlState } from '../lib/useUrlState'
import { asset } from '../lib/asset'

const choices = products.filter(inStock)

export function Build() {
  const [plan, update] = useUrlState(readPlan, writePlan)
  const { placed, missing, used } = useMemo(() => layOut(plan), [plan])
  const sum = totals(planLines(plan))
  const [added, setAdded] = useState(false)

  const change = (next: Partial<Plan>) => {
    setAdded(false)
    update(next)
  }
  const toggle = (slug: string) =>
    change({
      kit: plan.kit.some((k) => k.slug === slug)
        ? plan.kit.filter((k) => k.slug !== slug)
        : [...plan.kit, { slug, variant: firstInStock(findProduct(slug)!).id }],
    })
  const preset = (Object.keys(PRESETS) as Goal[]).find(
    (g) => plan.kit.length === PRESETS[g].length && PRESETS[g].every((slug) => plan.kit.some((k) => k.slug === slug)),
  )
  const addAll = () => {
    bag.set(planLines(plan).reduce(addLine, bag.get()))
    setAdded(true)
  }

  return (
    <div className="build">
      <h1>Plan your room</h1>
      <div className="build__stage">
        <RoomPlan plan={plan} placed={placed} />
        <p className="build__fit" aria-live="polite">
          {missing.length
            ? <><b>Too tight.</b> No space left to use {missing.map((s) => findProduct(s)!.name).join(' or ')}. Make the room bigger or take something out.</>
            : placed.length ? <><b>It fits.</b> Training space covers {Math.round(used * 100)}% of the floor.</>
            : 'Nothing here needs floor space.'}
        </p>
      </div>

      <form className="build__controls" aria-label="Room" onSubmit={(e) => e.preventDefault()}>
        {(['width', 'depth'] as const).map((side) => (
          <div key={side} className="slider">
            <label htmlFor={side}>{side === 'width' ? 'Width' : 'Depth'}</label>
            <output htmlFor={side}>{plan[side]} ft</output>
            <input id={side} type="range" min={ROOM.min} max={ROOM.max} value={plan[side]} aria-valuetext={`${plan[side]} feet`} onChange={(e) => change({ [side]: Number(e.target.value) })} />
          </div>
        ))}
        <fieldset>
          <legend>Start from</legend>
          {(Object.keys(PRESETS) as Goal[]).map((g) => (
            <button key={g} type="button" aria-pressed={preset === g} onClick={() => change({ kit: toKit(PRESETS[g]) })}>{GOALS[g]}</button>
          ))}
        </fieldset>
      </form>

      <section className="build__total" aria-label="Running total">
        <dl aria-live="polite">
          <div><dt>{plan.kit.length} {plan.kit.length === 1 ? 'piece' : 'pieces'}, {sum.kg} kg</dt><dd>{taka(sum.subtotal)}</dd></div>
          {sum.rate > 0 && <div className="is-good"><dt>Together, {sum.rate * 100}% off</dt><dd>−{taka(sum.discount)}</dd></div>}
          <div><dt>Delivery in Dhaka</dt><dd>{taka(sum.delivery)}</dd></div>
          <div className="build__sum"><dt>Total</dt><dd>{taka(sum.total)}</dd></div>
        </dl>
        {sum.next && plan.kit.length > 0 && <p>Add {sum.next.more} more {sum.next.more === 1 ? 'thing' : 'things'} for {sum.next.off * 100}% off.</p>}
        <button type="button" className="button button--coral" disabled={!plan.kit.length} onClick={addAll}>Add all to bag</button>
        <p role="status">{added && <>All on the bar. <Link to="/bag">Go to your bag</Link></>}</p>
      </section>

      <section className="build__kit" aria-labelledby="kit-title">
        <h2 id="kit-title">Pick your equipment</h2>
        <ul>
          {choices.map((p) => {
            const picked = plan.kit.find((k) => k.slug === p.slug)
            const variant = findVariant(p, picked?.variant) ?? firstInStock(p)
            return (
              <li key={p.slug} className={picked ? 'is-in' : ''}>
                <label className="kit">
                  <input type="checkbox" checked={!!picked} onChange={() => toggle(p.slug)} />
                  <img src={asset(`/photos/${photosOf(p, variant)[0]}-420.avif`)} alt="" width={100} height={80} loading="lazy" />
                  <span><strong>{p.name}</strong>{p.what}<small>{p.floor ? `${p.floor.map((n) => (n / 100).toFixed(1)).join(' × ')} m` : 'No floor needed'}</small></span>
                </label>
                {picked && p.variants.length > 1 ? (
                  <select aria-label={`${p.name}, ${p.option.toLowerCase()}`} value={variant.id}
                    onChange={(e) => change({ kit: plan.kit.map((k) => (k.slug === p.slug ? { ...k, variant: e.target.value } : k)) })}>
                    {p.variants.map((x) => <option key={x.id} value={x.id} disabled={!x.stock}>{x.label}, {taka(x.price)}{!x.stock && ' (sold out)'}</option>)}
                  </select>
                ) : <b>{taka(variant.price)}</b>}
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
