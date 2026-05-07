import { createPortal } from "react-dom"

interface ModalBackdropProps {
  onClose: () => void
  children: React.ReactNode
}

export const ModalBackdrop = ({ onClose, children }: ModalBackdropProps) =>
  createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 p-4 backdrop-blur-[2px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      {children}
    </div>,
    document.body
  )
