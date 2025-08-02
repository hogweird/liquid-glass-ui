import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { glassClass, useGlass } from './useGlass'
import { icons } from './icons'

interface Props {
  title: string
  onClose: () => void
  children: ReactNode
}

export function Modal({ title, onClose, children }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const mode = useGlass(ref, { radius: 28, frost: 0.85, refraction: 30, z: 10, scrim: 0.45 })

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [onClose])

  return createPortal(
    // TODO card text under the modal stays full brightness, only the glass dims
    <div className={'modal-scrim' + (mode === 'css' ? ' modal-scrim--css' : '')} onClick={onClose}>
      <div
        ref={ref}
        className={glassClass(mode, 'modal')}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-head">
          <h2>{title}</h2>
          <button className="modal-x" onClick={onClose} aria-label="close">
            {icons.close}
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  )
}
