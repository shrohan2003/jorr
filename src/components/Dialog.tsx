import { useEffect, useRef, type ReactNode } from 'react'

interface Props {
  open: boolean
  onClose: () => void
  title: string
  className?: string
  children: ReactNode
}

/** Uses the browser's own <dialog>, which handles focus, Escape and the backdrop. */
export function Dialog({ open, onClose, title, className = '', children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (open && !dialog?.open) dialog?.showModal()
    if (!open && dialog?.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className={`dialog ${className}`}
      aria-label={title}
      onClose={onClose}
      onClick={(event) => event.target === ref.current && onClose()}
    >
      {open && (
        <div className="dialog__body">
          <button type="button" className="dialog__close" onClick={onClose}>
            Close
          </button>
          {children}
        </div>
      )}
    </dialog>
  )
}
