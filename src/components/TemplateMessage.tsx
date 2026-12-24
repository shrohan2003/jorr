import { PORTFOLIO_CONTACT } from '../data/site'

/** Shown instead of placing an order. */
export const TemplateMessage = ({ kg, onContinue }: { kg: number; onContinue: () => void }) => (
  <div className="template">
    <p className="template__kg" aria-hidden="true">{kg} kg</p>
    <h2>This is just a template. You can have one made for your company.</h2>
    <p>No order was placed, so nobody has to carry {kg} kg up your stairs. Nothing you typed was sent or saved.</p>
    <a className="button button--coral" href={PORTFOLIO_CONTACT}>Get a store like this</a>
    <button type="button" className="link" onClick={onContinue}>Continue browsing</button>
  </div>
)
