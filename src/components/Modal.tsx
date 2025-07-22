import { useRef, type ReactNode } from 'react'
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
  const mode = useGlass(ref, { radius: 28, frost: 0.85, refraction: 30, z: 10 })

  return createPortal(
    <div className="modal-scrim" onClick={onClose}>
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
