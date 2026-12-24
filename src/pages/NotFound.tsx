import { Link } from 'react-router'
import { Look } from '../components/Photo'

export const NotFound = () => (
  <section className="lost">
    <Look name="tyre" ratio={0.667} sizes="100vw" alt="A man straining to lift a huge tractor tyre" priority />
    <div>
      <h1>404 kg. Could not lift this page.</h1>
      <p>The address may be old or mistyped.</p>
      <Link className="button button--coral" to="/shop">Try something lighter</Link>
    </div>
  </section>
)
