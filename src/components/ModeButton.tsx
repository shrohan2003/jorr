import { setMode, useMode } from '../lib/mode'

/** Switches between night (the default) and day. The label says what a press will do. */
export function ModeButton() {
  const next = useMode() === 'night' ? 'day' : 'night'
  return (
    <button type="button" className="header__tool mode" aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`} onClick={() => setMode(next)}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        {next === 'day' ? (
          <>
            <circle cx="12" cy="12" r="4.6" fill="currentColor" />
            <path d="M12 1.8v3.1m0 14.2v3.1M1.8 12h3.1m14.2 0h3.1M4.8 4.8 7 7m10 10 2.2 2.2m0-14.4L17 7M7 17l-2.2 2.2" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </>
        ) : (
          <path d="M20.6 14.6A9.2 9.2 0 0 1 9.4 3.4a9.2 9.2 0 1 0 11.2 11.2z" fill="currentColor" />
        )}
      </svg>
      <span aria-hidden="true">{next === 'day' ? 'Day' : 'Night'}</span>
    </button>
  )
}
