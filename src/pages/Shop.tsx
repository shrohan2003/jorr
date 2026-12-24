import { useEffect, useMemo, useState } from 'react'
import { BodyMap } from '../components/BodyMap'
import { Tile } from '../components/Tile'
import { GOALS, MUSCLES, products, type Goal, type Muscle } from '../data/products'
import { applyFilters, CARRY_KG, isFiltered, readFilters, SORTS, writeFilters, type Sort } from '../lib/filters'
import { taka } from '../lib/money'
import { useUrlState } from '../lib/useUrlState'

const PRICES = [1000, 2500, 5000, 10000]

export function Shop() {
  const [filters, update] = useUrlState(readFilters, writeFilters)
  const found = useMemo(() => applyFilters(products, filters), [filters])
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState(filters.q)
  useEffect(() => setQuery(filters.q), [filters.q])

  const toggleMuscle = (m: Muscle) =>
    update({ muscles: filters.muscles.includes(m) ? filters.muscles.filter((x) => x !== m) : [...filters.muscles, m] })
  const clear = () => update({ q: '', goal: null, muscles: [], max: null, carry: false, stock: false })

  return (
    <div className="shop">
      <form className={open ? 'picker is-open' : 'picker'} aria-label="Filters" onSubmit={(e) => e.preventDefault()}>
        <h1>Equipment</h1>
        <fieldset className="picker__goals">
          <legend>Training for</legend>
          {(Object.keys(GOALS) as Goal[]).map((g) => (
            <button key={g} type="button" aria-pressed={filters.goal === g} onClick={() => update({ goal: filters.goal === g ? null : g })}>{GOALS[g]}</button>
          ))}
        </fieldset>
        <button type="button" className="button picker__toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Hide filters' : `Muscles, price and more${filters.muscles.length ? ` (${filters.muscles.length})` : ''}`}
        </button>
        <fieldset className="picker__muscles">
          <legend>Muscles</legend>
          <BodyMap active={filters.muscles} onPick={toggleMuscle} />
          <div>
            {(Object.keys(MUSCLES) as Muscle[]).map((m) => (
              <button key={m} type="button" aria-pressed={filters.muscles.includes(m)} onClick={() => toggleMuscle(m)}>{MUSCLES[m]}</button>
            ))}
          </div>
        </fieldset>
        <div className="picker__more">
          <label className="field"><span>Search</span><input type="search" value={query} placeholder="rope, 10 kg" onChange={(e) => { setQuery(e.target.value); update({ q: e.target.value }) }} /></label>
          <label className="field">
            <span>Price</span>
            <select value={filters.max ?? ''} onChange={(e) => update({ max: Number(e.target.value) || null })}>
              <option value="">Any price</option>
              {PRICES.map((p) => <option key={p} value={p}>Under {taka(p)}</option>)}
            </select>
          </label>
          <label className="field">
            <span>Order</span>
            <select value={filters.sort} onChange={(e) => update({ sort: e.target.value as Sort })}>
              {Object.entries(SORTS).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
            </select>
          </label>
          <label className="check"><input type="checkbox" checked={filters.carry} onChange={(e) => update({ carry: e.target.checked })} />One person can carry it (up to {CARRY_KG} kg)</label>
          <label className="check"><input type="checkbox" checked={filters.stock} onChange={(e) => update({ stock: e.target.checked })} />In stock</label>
        </div>
      </form>

      <div className="shop__status">
        <h2 aria-live="polite">{found.length} {found.length === 1 ? 'thing' : 'things'}{filters.q && ` for “${filters.q}”`}</h2>
        {isFiltered(filters) && <button type="button" className="link" onClick={clear}>Clear filters</button>}
      </div>

      {found.length ? (
        <div className="tiles">{found.map((p, i) => <Tile key={p.slug} product={p} priority={i < 2} />)}</div>
      ) : (
        <div className="nothing">
          <p className="nothing__big">0 kg</p>
          <p>Nothing trains all of that at once. Take away a muscle, or raise the price.</p>
          <button type="button" className="button" onClick={clear}>Clear filters</button>
        </div>
      )}
    </div>
  )
}
