import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { BodyMap } from '../components/BodyMap'
import { Photo } from '../components/Photo'
import { SaveButton } from '../components/SaveButton'
import { Tile } from '../components/Tile'
import { findProduct, findVariant, firstInStock, GOALS, inStock, MUSCLES, photosOf, products, type Product } from '../data/products'
import { addLine, bag, deliveryCost, maxQty, TWO_PERSON_KG } from '../lib/bag'
import { taka } from '../lib/money'
import { useHydrated } from '../lib/persisted'
import { NotFound } from './NotFound'

const similar = (product: Product) =>
  products
    .filter((p) => p !== product && inStock(p))
    .map((p) => ({ p, score: p.muscles.filter((m) => product.muscles.includes(m)).length + 2 * p.goals.filter((g) => product.goals.includes(g)).length }))
    .toSorted((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ p }) => p)

export function ProductPage() {
  const { slug } = useParams()
  const product = findProduct(slug)
  // A new product starts with fresh state.
  return product ? <Details key={product.slug} product={product} /> : <NotFound />
}

function Details({ product }: { product: Product }) {
  const [params, setParams] = useSearchParams()
  const hydrated = useHydrated()
  const variant = findVariant(product, hydrated ? params.get('option') : null) ?? firstInStock(product)
  const lines = bag.use()
  const [added, setAdded] = useState(false)

  const item = { slug: product.slug, variant: variant.id }
  const inBag = lines.find((l) => l.slug === item.slug && l.variant === item.variant)?.qty ?? 0
  const full = inBag > 0 && inBag >= maxQty(item)
  const soldOut = variant.stock === 0

  const add = () => {
    bag.set(addLine(lines, { ...item, qty: 1 }))
    setAdded(true)
  }

  return (
    <>
      <div className="product">
        <div className="product__panel">
          <p className="product__means">{product.means}</p>
          <h1>{product.name}</h1>
          <p className="product__what">{product.what}</p>
          <p className="product__summary">{product.summary}</p>
          <p className="product__price">{taka(variant.price)}</p>
          {product.variants.length > 1 && (
            <fieldset className="options">
              <legend>{product.option}</legend>
              {product.variants.map((x) => (
                <button
                  key={x.id} type="button" aria-pressed={x === variant} className={x.stock ? '' : 'is-out'}
                  aria-label={x.stock ? x.label : `${x.label}, sold out`}
                  onClick={() => { setAdded(false); setParams({ option: x.id }, { replace: true, preventScrollReset: true }) }}
                >
                  {x.label}
                </button>
              ))}
            </fieldset>
          )}
          <div className="product__buy">
            <button type="button" className="button button--coral" disabled={soldOut || full} onClick={add}>
              {soldOut ? 'Sold out' : full ? 'All we have is in your bag' : 'Add to bag'}
            </button>
            <SaveButton product={product} label />
          </div>
          <p className="product__note" role="status">
            {added ? <>On the bar. <Link to="/bag">Go to your bag</Link></>
              : soldOut ? 'This one is sold out. Pick another above, or save it for later.'
              : variant.stock <= 3 ? `Only ${variant.stock} left.` : 'In stock.'}
          </p>
          <dl className="product__carry">
            <div><dt>Weight</dt><dd>{variant.kg} kg</dd></div>
            <div><dt>Delivery in Dhaka</dt><dd>{taka(deliveryCost(variant.kg, 'dhaka'))}</dd></div>
            <div><dt>Carried by</dt><dd>{variant.kg > TWO_PERSON_KG ? 'Two people' : 'One person'}</dd></div>
          </dl>
        </div>
        <div className="product__photos" key={photosOf(product, variant)[0]} role="group" aria-label="Photos" tabIndex={0}>
          {photosOf(product, variant).map((name, i) => (
            <Photo key={name} name={name} sizes="(min-width: 900px) 60vw, 100vw" priority={i === 0}
              alt={i === 0 ? `${product.what}${product.variants.length > 1 && product.option.startsWith('Colour') ? `, ${variant.label}` : ''}` : `${product.what}, another view`} />
          ))}
        </div>
      </div>

      <section className="facts" aria-label="Details">
        <div>
          <h2>Good to know</h2>
          <ul>{product.points.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <div>
          <h2>Measurements</h2>
          <dl>
            {product.specs.map(([k, value]) => <div key={k}><dt>{k}</dt><dd>{value}</dd></div>)}
            {product.floor && <div><dt>Floor to train on</dt><dd>{product.floor.map((n) => (n / 100).toFixed(1)).join(' × ')} m</dd></div>}
          </dl>
          {product.floor && <Link className="link" to={`/build?kit=${product.slug}:${firstInStock(product).id}`}>See it in your room</Link>}
        </div>
        {product.muscles.length > 0 && (
          <div className="facts__body">
            <h2>What it works</h2>
            <p>{product.muscles.map((m) => MUSCLES[m]).join(', ')}. For {product.goals.map((g) => GOALS[g].toLowerCase()).join(' and ')}.</p>
            <BodyMap active={product.muscles} />
          </div>
        )}
      </section>

      <section className="more">
        <h2>Trains with</h2>
        <div className="tiles tiles--row">{similar(product).map((p) => <Tile key={p.slug} product={p} />)}</div>
      </section>
    </>
  )
}
