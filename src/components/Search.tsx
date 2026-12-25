import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { fromPrice, photosOf, products } from '../data/products'
import { applyFilters, readFilters } from '../lib/filters'
import { taka } from '../lib/money'
import { asset } from '../lib/asset'

/** Shows matches while typing. Enter opens the full list. */
export function Search({ onDone }: { onDone: () => void }) {
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const found = q.trim() ? applyFilters(products, readFilters(new URLSearchParams({ q }))) : []

  return (
    <form
      className="search"
      role="search"
      onSubmit={(event) => {
        event.preventDefault()
        navigate(q.trim() ? `/shop?q=${encodeURIComponent(q.trim())}` : '/shop')
        onDone()
      }}
    >
      <label htmlFor="site-search">Find equipment</label>
      <input id="site-search" type="search" value={q} placeholder="rope, legs, 10 kg" autoComplete="off" autoFocus onChange={(e) => setQ(e.target.value)} />
      <p role="status" className="search__status">
        {!q.trim() ? 'Search by name, muscle or weight.' : found.length ? `${found.length} found` : `Nothing matches “${q.trim()}”. Try “dumbbell” or “back”.`}
      </p>
      <ul>
        {found.slice(0, 5).map((p) => (
          <li key={p.slug}>
            <Link to={`/products/${p.slug}`} onClick={onDone}>
              <img src={asset(`/photos/${photosOf(p)[0]}-420.avif`)} alt="" width={75} height={60} />
              <span><strong>{p.name}</strong>{p.what}</span>
              <b>{taka(fromPrice(p))}</b>
            </Link>
          </li>
        ))}
      </ul>
      {found.length > 5 && <button type="submit" className="link">See all {found.length}</button>}
    </form>
  )
}
