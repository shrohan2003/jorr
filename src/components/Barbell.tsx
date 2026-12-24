import { loadBar } from '../lib/bag'

/** One end of a barbell, loaded with the weight of the bag. Purely visual. */
export function Barbell({ kg }: { kg: number }) {
  const plates = loadBar(kg).slice(0, 9)
  return (
    <div className="barbell" aria-hidden="true">
      <i className="barbell__bar" />
      <div className="barbell__plates">
        <i className="barbell__collar" />
        {plates.map((plate, i) => <i key={`${i}-${plate}`} className="plate" data-kg={plate} />)}
      </div>
      <i className="barbell__sleeve" />
    </div>
  )
}
