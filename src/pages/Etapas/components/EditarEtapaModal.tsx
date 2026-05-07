import { useState, useEffect, useId } from "react"
import { Check, Eye, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ModalBackdrop } from "./ModalBackdrop"
import { FuncionariosSelector } from "./FuncionariosSelector"
import type { StageRow, StageStatus, EditarEtapaForm } from "../types"

const STATUS_OPTIONS: StageStatus[] = ["Pendente", "Em andamento", "Finalizada"]

interface EditarEtapaModalProps {
  etapa: StageRow
  onClose: () => void
  onSave: (data: EditarEtapaForm) => void
  onView: () => void
}

export const EditarEtapaModal = ({
  etapa,
  onClose,
  onSave,
  onView,
}: EditarEtapaModalProps) => {
  const nomeId = useId()
  const statusId = useId()
  const prazoId = useId()

  const [form, setForm] = useState<EditarEtapaForm>({
    nome: etapa.nome,
    status: etapa.status,
    prazo: etapa.prazoISO,
    funcionarios: etapa.funcionarios,
  })

  useEffect(() => {
    setForm({
      nome: etapa.nome,
      status: etapa.status,
      prazo: etapa.prazoISO,
      funcionarios: etapa.funcionarios,
    })
  }, [etapa])

  const handleSubmit = () => {
    if (!form.nome.trim() || !form.status || !form.prazo) return
    onSave(form)
    onClose()
  }

  return (
    <ModalBackdrop onClose={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-editar-title"
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-[0_32px_64px_rgba(15,23,42,0.18)] animate-in fade-in zoom-in-95 duration-200"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <h2
            id="modal-editar-title"
            className="text-base font-semibold uppercase tracking-[0.2em] text-slate-900"
          >
            Editar Etapa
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
              value={form.nome}
              onChange={(e) => setForm((p) => ({ ...p, nome: e.target.value }))}
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#1ab0b7] focus:bg-white focus:ring-2 focus:ring-[#1ab0b7]/20"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor={statusId}
              className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-slate-500"
            >
              Status
            </label>
            <select
              id={statusId}
              value={form.status}
              onChange={(e) =>
                setForm((p) => ({ ...p, status: e.target.value as StageStatus }))
              }
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition focus:border-[#1ab0b7] focus:bg-white focus:ring-2 focus:ring-[#1ab0b7]/20 appearance-none"
            >
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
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
              type="date"
              value={form.prazo}
              onChange={(e) => setForm((p) => ({ ...p, prazo: e.target.value }))}
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition focus:border-[#1ab0b7] focus:bg-white focus:ring-2 focus:ring-[#1ab0b7]/20"
            />
          </div>

          <FuncionariosSelector
            label="Funcionários Alocados"
            value={form.funcionarios}
            onChange={(funcionarios) =>
              setForm((prev) => ({ ...prev, funcionarios }))
            }
          />
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
          <Button
            type="button"
            variant="outline"
            onClick={onView}
            className="h-10 gap-2 rounded-full border-slate-300 px-5 text-xs uppercase tracking-[0.25em] text-slate-600 transition hover:border-[#1ab0b7]/40 hover:bg-[#f0fbfb] hover:text-[#137a7f]"
          >
            <Eye className="h-3.5 w-3.5" />
            Visualizar
          </Button>

          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="h-10 gap-2 rounded-full border-slate-300 px-5 text-xs uppercase tracking-[0.25em] text-slate-600 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
            >
              <X className="h-3.5 w-3.5" />
              Cancelar
            </Button>
            <Button
              type="button"
              onClick={handleSubmit}
              disabled={!form.nome.trim() || !form.prazo}
              className="h-10 gap-2 rounded-full bg-[#1ab0b7] px-5 text-xs uppercase tracking-[0.25em] text-white shadow-[0_8px_20px_rgba(26,176,183,0.25)] transition hover:bg-[#27c0c6] disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
            >
              <Check className="h-3.5 w-3.5" />
              Salvar
            </Button>
          </div>
        </div>
      </div>
    </ModalBackdrop>
  )
}
