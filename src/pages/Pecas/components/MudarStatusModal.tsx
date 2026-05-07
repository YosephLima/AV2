import { useState } from "react"
import { Check, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { PecaStatus } from "@/types/Peca.types"
import { ModalBackdrop } from "./ModalBackdrop"

const STATUS_OPTIONS: PecaStatus[] = ["Em produção", "Em transporte", "Pronta"]

interface MudarStatusModalProps {
  currentStatus: PecaStatus
  onClose: () => void
  onConfirm: (newStatus: PecaStatus) => void
}

export const MudarStatusModal = ({ currentStatus, onClose, onConfirm }: MudarStatusModalProps) => {
  const [selected, setSelected] = useState<PecaStatus>(currentStatus)

  const statusConfig: Record<PecaStatus, { label: string; activeClass: string; hoverClass: string }> = {
    "Em produção": {
      label: "Em produção",
      activeClass: "border-status-warning/40 bg-status-warning-bg text-status-warning-foreground ring-2 ring-status-warning/30",
      hoverClass: "hover:border-status-warning/40 hover:bg-status-warning-bg/60",
    },
    "Em transporte": {
      label: "Em transporte",
      activeClass: "border-status-info/40 bg-status-info-bg text-status-info-foreground ring-2 ring-status-info/30",
      hoverClass: "hover:border-status-info/40 hover:bg-status-info-bg/60",
    },
    Pronta: {
      label: "Pronta",
      activeClass: "border-status-success/40 bg-status-success-bg text-status-success-foreground ring-2 ring-status-success/30",
      hoverClass: "hover:border-status-success/40 hover:bg-status-success-bg/60",
    },
  }

  return (
    <ModalBackdrop onClose={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="modal-status-peca-title" className="w-full max-w-md rounded-2xl border border-slate-200 bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <h2 id="modal-status-peca-title" className="text-base font-semibold uppercase tracking-[0.2em] text-slate-900">Mudar Status</h2>
          <button type="button" onClick={onClose} aria-label="Fechar modal" className="inline-flex size-8 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="space-y-4 px-6 py-6">
          {STATUS_OPTIONS.map((status) => {
            const config = statusConfig[status]
            const isActive = selected === status
            return (
              <button key={status} type="button" onClick={() => setSelected(status)} className={cn("flex w-full items-center justify-between rounded-2xl border px-5 py-4 text-sm font-semibold uppercase tracking-[0.25em] transition", isActive ? config.activeClass : cn("border-slate-200 bg-white text-slate-600", config.hoverClass))}>
                {config.label}
                {isActive && (<span className="flex size-5 items-center justify-center rounded-full bg-current/20"><Check className="h-3 w-3" /></span>)}
              </button>
            )
          })}
        </div>
        <div className="flex items-center justify-end gap-3 border-t border-slate-100 px-6 py-4">
          <Button type="button" variant="outline" onClick={onClose} className="h-10 gap-2 rounded-full border-slate-300 px-5 text-xs uppercase tracking-[0.25em] text-slate-600 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600">
            <X className="h-3.5 w-3.5" />Cancelar
          </Button>
          <Button type="button" onClick={() => { onConfirm(selected); onClose() }} className="h-10 gap-2 rounded-full bg-teal-500 px-5 text-xs uppercase tracking-[0.25em] text-white shadow-lg transition hover:bg-teal-600">
            <Check className="h-3.5 w-3.5" />Confirmar
          </Button>
        </div>
      </div>
    </ModalBackdrop>
  )
}
