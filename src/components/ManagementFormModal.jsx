import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

function ManagementFormModal({ onClose, children }) {
  const closeHandler = useRef(onClose)

  useEffect(() => {
    closeHandler.current = onClose
  }, [onClose])

  useEffect(() => {
    const app = document.querySelector('.admin-shell')
    const previousBodyOverflow = document.body.style.overflow
    const previousRootOverflow = document.documentElement.style.overflow
    const previousInert = app?.inert

    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    if (app) app.inert = true

    const closeOnEscape = event => {
      if (event.key === 'Escape') closeHandler.current()
    }
    window.addEventListener('keydown', closeOnEscape)

    return () => {
      document.body.style.overflow = previousBodyOverflow
      document.documentElement.style.overflow = previousRootOverflow
      if (app) app.inert = previousInert
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [])

  return createPortal(
    <div className="management-modal-backdrop" onMouseDown={event => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section className="management-modal-dialog" role="dialog" aria-modal="true" aria-label="Add or edit entry">
        <button className="management-modal-close" type="button" aria-label="Close form" autoFocus onClick={onClose}>×</button>
        {children}
      </section>
    </div>,
    document.body
  )
}

export default ManagementFormModal
