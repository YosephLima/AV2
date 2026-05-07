import { useId } from "react"
import { Pencil, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { FuncionarioTypes } from "@/types/Funcionario.types"
import { ModalBackdrop } from "./ModalBackdrop"

const labelClass = "text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-slate-500"
const readonlyClass =
  "h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none"

const CARGO_LABELS: Record<string, string> = {
  Administrador: "Administrador",
  Engenheiro: "Engenheiro",
  Operador: "Operador",
}

interface VisualizarFuncionarioModalProps {
  funcionario: FuncionarioTypes
  onClose: () => void
  onEdit: () => void
}

export const VisualizarFuncionarioModal = ({
  funcionario,
  onClose,
  onEdit,
}: VisualizarFuncionarioModalProps) => {
  const nomeId = useId()
  const telefoneId = useId()
  const enderecoId = useId()
  const usuarioId = useId()
  const nivelId = useId()

  return (
    <ModalBackdrop onClose={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-visualizar-func-title"
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-[0_32px_64px_rgba(15,23,42,0.18)] animate-in fade-in zoom-in-95 duration-200"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <h2
            id="modal-visualizar-func-title"
            className="text-base font-semibold uppercase tracking-[0.2em] text-slate-900"
          >
            Visualizar Funcionário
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
            <label htmlFor={nomeId} className={labelClass}>Nome</label>
            <input id={nomeId} type="text" readOnly value={funcionario.nome} className={readonlyClass} />
          </div>
          <div className="space-y-1.5">
            <label htmlFor={telefoneId} className={labelClass}>Telefone</label>
            <input id={telefoneId} type="text" readOnly value={funcionario.telefone} className={readonlyClass} />
          </div>
          <div className="space-y-1.5">
            <label htmlFor={enderecoId} className={labelClass}>Endereço</label>
            <input id={enderecoId} type="text" readOnly value={funcionario.endereco} className={readonlyClass} />
          </div>
          <div className="space-y-1.5">
            <label htmlFor={usuarioId} className={labelClass}>Usuário</label>
            <input id={usuarioId} type="text" readOnly value={funcionario.usuario} className={readonlyClass} />
          </div>
          <div className="space-y-1.5">
            <label htmlFor={nivelId} className={labelClass}>Nível de Permissão</label>
            <input
              id={nivelId}
              type="text"
              readOnly
              value={CARGO_LABELS[funcionario.nivel_permissao] ?? funcionario.nivel_permissao}
              className={readonlyClass}
            />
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
