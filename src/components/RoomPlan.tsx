import { findProduct } from '../data/products'
import { DOOR, type Placed, type Plan } from '../lib/planner'

const FT = 30.48

/** The room from above, to scale. Every square is one foot. */
export function RoomPlan({ plan, placed }: { plan: Plan; placed: Placed[] }) {
  const w = plan.width * FT
  const d = plan.depth * FT
  const hinge = w - DOOR.fromCorner
  const swing = DOOR.size
  const names = placed.map((p) => findProduct(p.slug)!.name).join(', ')
  return (
    <svg className="room" viewBox={`-14 -14 ${w + 28} ${d + 28}`} role="img" aria-label={`Room plan, ${plan.width} by ${plan.depth} feet. ${names ? `Placed: ${names}.` : 'Empty.'}`}>
      <defs>
        <pattern id="foot" width={FT} height={FT} patternUnits="userSpaceOnUse"><path d={`M${FT} 0H0V${FT}`} className="room__line" /></pattern>
      </defs>
      <rect x={-8} y={-8} width={w + 16} height={d + 16} className="room__wall" />
      <rect width={w} height={d} className="room__floor" />
      <rect width={w} height={d} fill="url(#foot)" />
      {/* The door, so the room reads as a room. */}
      <path d={`M${hinge - swing} ${d}h${swing}v10h${-swing}z`} className="room__floor" />
      <path d={`M${hinge} ${d}v${-swing}a${swing} ${swing} 0 0 0 ${-swing} ${swing}`} className="room__door" />
      {placed.map((p, i) => {
        const size = Math.min(34, p.w / 5)
        return (
          <g key={p.slug} className={`room__area room__area--${i % 4}`} style={{ transform: `translate(${p.x}px, ${p.y}px)` }}>
            <rect width={p.w} height={p.h} />
            <text x={10} y={size + 4} fontSize={size}>{findProduct(p.slug)!.name}</text>
            <text x={10} y={size + 24} fontSize={13} className="room__size">{(p.w / 100).toFixed(1)} × {(p.h / 100).toFixed(1)} m</text>
          </g>
        )
      })}
    </svg>
  )
}
