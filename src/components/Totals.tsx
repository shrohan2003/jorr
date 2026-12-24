import { totals } from '../lib/bag'
import { taka } from '../lib/money'

export const Totals = ({ sum, where }: { sum: ReturnType<typeof totals>; where: string }) => (
  <dl className="totals">
    <div><dt>Equipment</dt><dd>{taka(sum.subtotal)}</dd></div>
    {sum.discount > 0 && <div className="is-good"><dt>Together, {sum.rate * 100}% off</dt><dd>−{taka(sum.discount)}</dd></div>}
    <div><dt>Delivery {where}, {sum.kg} kg</dt><dd>{taka(sum.delivery)}</dd></div>
    <div className="totals__sum"><dt>Total</dt><dd>{taka(sum.total)}</dd></div>
  </dl>
)
