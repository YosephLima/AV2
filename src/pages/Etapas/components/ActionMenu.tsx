import { useState, useEffect, useLayoutEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { Eye, Pencil, RefreshCcw } from "lucide-react"

interface ActionMenuProps {
  anchorRef: React.RefObject<HTMLButtonElement | null>
  onClose: () => void
  onMudarStatus: () => void
  onVerDetalhes: () => void
  onEditar: () => void
}

export const ActionMenu = ({
  anchorRef,
  onClose,
  onMudarStatus,
  onVerDetalhes,
  onEditar,
}: ActionMenuProps) => {
  const menuRef = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ top: 0, left: 0 })

  useLayoutEffect(() => {
    const anchor = anchorRef.current
    if (!anchor) return
    const rect = anchor.getBoundingClientRect()
    setPos({
      top: rect.bottom + window.scrollY + 8,
      left: rect.right + window.scrollX - 192,
    })
  }, [anchorRef])

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        anchorRef.current &&
        !anchorRef.current.contains(e.target as Node)
      ) {
        onClose()
      }
    }
    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [anchorRef, onClose])

  return createPortal(
    <div
      ref={menuRef}
      role="menu"
      style={{ top: pos.top, left: pos.left }}
      className="fixed z-50 w-48 rounded-xl border border-slate-200 bg-white p-2 shadow-[0_18px_40px_rgba(15,23,42,0.18)]"
    >
      {[
        {
          icon: Eye,
          label: "Ver detalhes",
          action: () => { onClose(); onVerDetalhes() },
        },
        {
          icon: Pencil,
          label: "Editar etapa",
          action: () => { onClose(); onEditar() },
        },
        {
          icon: RefreshCcw,
          label: "Mudar status",
          action: () => { onClose(); onMudarStatus() },
        },
      ].map(({ icon: Icon, label, action }) => (
        <button
          key={label}
          type="button"
          role="menuitem"
          onClick={action}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs uppercase tracking-[0.25em] text-slate-600 transition hover:bg-[#f0fbfb] hover:text-[#137a7f]"
        >
          <Icon className="h-4 w-4" />
          {label}
        </button>
      ))}
    </div>,
    document.body
  )
}
