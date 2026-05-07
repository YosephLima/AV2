import { Pencil, RefreshCcw } from "lucide-react"

interface ActionMenuProps {
  onClose: () => void
  onEditar: () => void
  onMudarStatus: () => void
}

export const ActionMenu = ({ onClose, onEditar, onMudarStatus }: ActionMenuProps) => (
  <div
    role="menu"
    className="absolute right-0 top-11 z-20 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-xl"
  >
    {[
      {
        icon: Pencil,
        label: "Editar peça",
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
        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs uppercase tracking-[0.25em] text-slate-600 transition hover:bg-teal-50 hover:text-teal-700"
      >
        <Icon className="h-4 w-4" />
        {label}
      </button>
    ))}
  </div>
)
