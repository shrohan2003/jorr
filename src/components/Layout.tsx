import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigationType } from 'react-router'
import { PORTFOLIO } from '../data/site'
import { bag, countItems, weigh, wishlist } from '../lib/bag'
import { pageMeta } from '../meta'
import { Barbell } from './Barbell'
import { Dialog } from './Dialog'
import { Logo } from './Logo'
import { ModeButton } from './ModeButton'
import { Search } from './Search'

const links = [['/shop', 'Equipment'], ['/build', 'Plan your room'], ['/about', 'The names']] as const

export function Layout() {
  const { pathname, search } = useLocation()
  const navigation = useNavigationType()
  const [menu, setMenu] = useState(false)
  const [searching, setSearching] = useState(false)
  const main = useRef<HTMLElement>(null)
  const first = useRef(true)
  const lines = bag.use()
  const items = countItems(lines)
  const kg = weigh(lines)
  const saved = wishlist.use().length

  useEffect(() => setMenu(false), [pathname, search])

  useEffect(() => {
    document.title = pageMeta(pathname).title
    if (first.current) {
      first.current = false
      return
    }
    // Back and forward keep the browser's own scroll position.
    if (navigation !== 'POP') window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
    // Only a new page moves the focus. A filter changes the address too, but must leave the visitor where they are.
  }, [pathname])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="header">
        <div className="header__row">
          <Link className="header__logo" to="/" aria-label="Jorr home"><Logo /></Link>
          <nav className={menu ? 'header__nav is-open' : 'header__nav'} id="menu" aria-label="Main">
            {links.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
            <NavLink to="/wishlist">Saved{saved > 0 && ` (${saved})`}</NavLink>
            <NavLink to="/contact" className="only-small">Delivery and contact</NavLink>
          </nav>
          <button type="button" className="header__tool" onClick={() => setSearching(true)}>Search</button>
          <ModeButton />
          <button type="button" className="header__tool only-small" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>
            {menu ? 'Close' : 'Menu'}
          </button>
        </div>
        <Link className="header__bag" to="/bag" aria-label={items ? `Bag, ${items} ${items === 1 ? 'item' : 'items'}, ${kg} kg` : 'Bag, empty'}>
          <Barbell kg={kg} />
          <span>Bag{items > 0 && <b>{kg} kg</b>}</span>
        </Link>
      </header>

      <main id="main" ref={main} tabIndex={-1}><Outlet /></main>

      <footer className="footer">
        <Logo className="footer__logo" />
        <nav aria-label="Footer">
          <Link to="/shop">Equipment</Link>
          <Link to="/build">Plan your room</Link>
          <Link to="/about">The names</Link>
          <Link to="/contact">Delivery and contact</Link>
        </nav>
        <p>Jorr is not a real shop. Products, prices and stock are examples, and nothing here can be ordered.</p>
        <p><a href={PORTFOLIO}>Demo store, designed and built by Shanjidul Hasan Rohan</a></p>
      </footer>

      <Dialog open={searching} onClose={() => setSearching(false)} title="Search" className="dialog--search">
        <Search onDone={() => setSearching(false)} />
      </Dialog>
    </>
  )
}
