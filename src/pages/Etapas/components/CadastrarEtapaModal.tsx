import { useState, useId } from "react"
import { Check, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ModalBackdrop } from "./ModalBackdrop"
import { FuncionariosSelector } from "./FuncionariosSelector"

export type StageStatus = "Finalizada" | "Em andamento" | "Pendente"

export type NovaEtapaForm = {
  nome: string
  status: StageStatus | ""
  prazo: string
  funcionarios: string[]
}

const STATUS_OPTIONS: StageStatus[] = ["Pendente", "Em andamento", "Finalizada"]

interface CadastrarEtapaModalProps {
  onClose: () => void
  onSave: (data: NovaEtapaForm) => void
}

export const CadastrarEtapaModal = ({
  onClose,
  onSave,
}: CadastrarEtapaModalProps) => {
  const nomeId = useId()
  const statusId = useId()
  const prazoId = useId()

  const [form, setForm] = useState<NovaEtapaForm>({
    nome: "",
    status: "",
    prazo: "",
    funcionarios: [],
  })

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
        aria-labelledby="modal-cadastro-title"
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-[0_32px_64px_rgba(15,23,42,0.18)] animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <h2
            id="modal-cadastro-title"
            className="text-base font-semibold uppercase tracking-[0.2em] text-slate-900"
          >
            Cadastrar Etapa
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

        {/* Body */}
        <div className="space-y-5 px-6 py-6">
          {/* Nome */}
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
              placeholder="Ex: Montagem do chassi"
              value={form.nome}
              onChange={(e) => setForm((p) => ({ ...p, nome: e.target.value }))}
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#1ab0b7] focus:bg-white focus:ring-2 focus:ring-[#1ab0b7]/20"
            />
          </div>

          {/* Status */}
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
              <option value="" disabled>
                Selecione um status
              </option>
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Prazo */}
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

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 border-t border-slate-100 px-6 py-4">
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
            disabled={!form.nome.trim() || !form.status || !form.prazo}
            className="h-10 gap-2 rounded-full bg-[#1ab0b7] px-5 text-xs uppercase tracking-[0.25em] text-white shadow-[0_8px_20px_rgba(26,176,183,0.25)] transition hover:bg-[#27c0c6] disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
          >
            <Check className="h-3.5 w-3.5" />
            Cadastrar
          </Button>
        </div>
      </div>
    </ModalBackdrop>
  )
}
