import type { ReactNode } from 'react'
import type { Muscle } from '../data/products'

// Right half of each figure, drawn from the centre line. The left half is a mirror image.
const ARM = ['M44 101 57 107 62 140 57 152 47 150 42 127z', 'M47 155 59 157 66 194 61 206 53 202z']
const FRONT: Partial<Record<Muscle, string[]>> = {
  shoulders: ['M22 61 44 65 55 74 59 90 57 103 43 97 38 79z'],
  chest: ['M1.5 65 20 62 36 81 40 99 33 110 18 115 1.5 111z'],
  core: ['M1.5 115 17 119 33 114 32 140 29 170 15 185 1.5 190z'],
  arms: ARM,
  legs: ['M3 195 17 189 31 175 38 200 37 248 30 284 14 284 8 248z', 'M14 292 30 292 33 318 26 366 16 366 11 320z'],
}
const BACK: Partial<Record<Muscle, string[]>> = {
  shoulders: ['M24 61 44 65 55 74 59 90 57 103 44 97 39 79z'],
  back: ['M1.5 50 8 52 21 62 36 80 41 99 37 128 25 154 1.5 160z'],
  core: ['M1.5 164 24 158 29 172 1.5 182z'],
  arms: ARM,
  legs: ['M1.5 187 30 176 38 199 36 214 20 224 1.5 220z', 'M4 226 20 229 36 219 36 252 30 284 14 284 8 252z', 'M14 292 30 292 34 314 26 366 16 366 11 318z'],
}
const PLAIN = ['M0 5c10 0 16 7 16 19s-7 22-16 22z', 'M54 206 63 209 65 224 58 229z', 'M14 370 27 370 33 384 12 384z']

interface Props {
  active: readonly Muscle[]
  onPick?: (muscle: Muscle) => void
  className?: string
}

/** Decorative for screen readers: every muscle also has a normal button next to it. */
export function BodyMap({ active, onPick, className = '' }: Props) {
  const half = (shapes: Partial<Record<Muscle, string[]>>, neck: boolean): ReactNode => (
    <>
      {[...PLAIN, ...(neck ? ['M0 48 9 48 11 57 20 60 0 63z'] : [])].map((d) => <path key={d} d={d} className="body__plain" />)}
      {(Object.keys(shapes) as Muscle[]).map((m) => (
        <g key={m} className={active.includes(m) ? 'body__muscle is-on' : 'body__muscle'} onClick={onPick && (() => onPick(m))}>
          {shapes[m]!.map((d) => <path key={d} d={d} />)}
        </g>
      ))}
    </>
  )
  const figure = (shapes: Partial<Record<Muscle, string[]>>, neck: boolean, x: number) => (
    <g transform={`translate(${x})`}>
      {half(shapes, neck)}
      <g transform="scale(-1 1)">{half(shapes, neck)}</g>
    </g>
  )
  return (
    <svg className={`body ${onPick ? 'body--live' : ''} ${className}`} viewBox="0 0 300 390" aria-hidden="true">
      {figure(FRONT, true, 74)}
      {figure(BACK, false, 226)}
    </svg>
  )
}
