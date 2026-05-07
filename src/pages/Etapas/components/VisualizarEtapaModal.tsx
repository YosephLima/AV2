import { useId } from "react"
import { Pencil, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ModalBackdrop } from "./ModalBackdrop"
import type { StageRow } from "../types.ts"

interface VisualizarEtapaModalProps {
  etapa: StageRow
  onClose: () => void
  onEdit: () => void
}

export const VisualizarEtapaModal = ({
  etapa,
  onClose,
  onEdit,
}: VisualizarEtapaModalProps) => {
  const nomeId = useId()
  const statusId = useId()
  const prazoId = useId()

  return (
    <ModalBackdrop onClose={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-visualizar-title"
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-[0_32px_64px_rgba(15,23,42,0.18)] animate-in fade-in zoom-in-95 duration-200"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <h2
            id="modal-visualizar-title"
            className="text-base font-semibold uppercase tracking-[0.2em] text-slate-900"
          >
            Visualizar Etapa
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar modal"
            className="inline-flex size-8 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-5 px-6 py-6">
          <div className="space-y-1.5">
            <label
              htmlFor={nomeId}
              className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-slate-500"
            >
              Nome
            </label>
            <input
              id={nomeId}
              type="text"
              readOnly
              value={etapa.nome}
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor={statusId}
              className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-slate-500"
            >
              Status
            </label>
            <input
              id={statusId}
              type="text"
              readOnly
              value={etapa.status}
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor={prazoId}
              className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-slate-500"
            >
              Prazo
            </label>
            <input
              id={prazoId}
              type="text"
              readOnly
              value={etapa.prazo}
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-slate-500">
              Funcionários Alocados
            </span>
            <div className="min-h-[2.5rem] w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
              <div className="flex flex-wrap gap-2">
                {etapa.funcionarios.length > 0 ? (
                  etapa.funcionarios.map((name) => (
                    <span
                      key={name}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#1ab0b7]/30 bg-[#f0fbfb] px-3 py-0.5 text-xs font-medium text-[#137a7f]"
                    >
                      {name}
                      <X className="h-3 w-3 text-[#1ab0b7]/70" />
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-slate-400">
                    Nenhum funcionário alocado
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-start border-t border-slate-100 px-6 py-4">
          <Button
            type="button"
            variant="outline"
            onClick={onEdit}
            className="h-10 gap-2 rounded-full border-slate-300 px-5 text-xs uppercase tracking-[0.25em] text-slate-600 transition hover:border-[#1ab0b7]/40 hover:bg-[#f0fbfb] hover:text-[#137a7f]"
          >
            <Pencil className="h-3.5 w-3.5" />
            Editar
          </Button>
        </div>
      </div>
    </ModalBackdrop>
  )
}
