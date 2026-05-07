import { useState, useId } from "react"
import { Check, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { PecaStatus } from "@/types/Peca.types"
import { ModalBackdrop } from "./ModalBackdrop"

export type NovaPecaForm = {
  nome: string
  status: PecaStatus | ""
  tipo: string
  fornecedor: string
}

const STATUS_OPTIONS: PecaStatus[] = ["Em produção", "Em transporte", "Pronta"]

interface CadastrarPecaModalProps {
  onClose: () => void
  onSave: (data: NovaPecaForm) => void
}

export const CadastrarPecaModal = ({
  onClose,
  onSave,
}: CadastrarPecaModalProps) => {
  const nomeId = useId()
  const statusId = useId()
  const tipoId = useId()
  const fornecedorId = useId()

  const [form, setForm] = useState<NovaPecaForm>({
    nome: "",
    status: "",
    tipo: "",
    fornecedor: "",
  })

  const handleSubmit = () => {
    if (!form.nome.trim() || !form.status || !form.tipo.trim() || !form.fornecedor.trim()) {
      return
    }
    onSave(form)
    onClose()
  }

  return (
    <ModalBackdrop onClose={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-cadastro-peca-title"
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <h2
            id="modal-cadastro-peca-title"
            className="text-base font-semibold uppercase tracking-[0.2em] text-slate-900"
          >
            Cadastrar Peça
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
            <label htmlFor={nomeId} className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-slate-500">Nome</label>
            <input id={nomeId} type="text" value={form.nome} onChange={(e) => setForm((prev) => ({ ...prev, nome: e.target.value }))} className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-400 focus:bg-white focus:ring-2 focus:ring-teal-200" />
          </div>
          <div className="space-y-1.5">
            <label htmlFor={statusId} className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-slate-500">Status</label>
            <select id={statusId} value={form.status} onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value as PecaStatus }))} className="h-10 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition focus:border-teal-400 focus:bg-white focus:ring-2 focus:ring-teal-200">
              <option value="" disabled>Selecione um status</option>
              {STATUS_OPTIONS.map((status) => (<option key={status} value={status}>{status}</option>))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor={tipoId} className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-slate-500">Tipo</label>
            <input id={tipoId} type="text" value={form.tipo} onChange={(e) => setForm((prev) => ({ ...prev, tipo: e.target.value }))} className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-400 focus:bg-white focus:ring-2 focus:ring-teal-200" />
          </div>
          <div className="space-y-1.5">
            <label htmlFor={fornecedorId} className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-slate-500">Fornecedor</label>
            <input id={fornecedorId} type="text" value={form.fornecedor} onChange={(e) => setForm((prev) => ({ ...prev, fornecedor: e.target.value }))} className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-400 focus:bg-white focus:ring-2 focus:ring-teal-200" />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-slate-100 px-6 py-4">
          <Button type="button" variant="outline" onClick={onClose} className="h-10 gap-2 rounded-full border-slate-300 px-5 text-xs uppercase tracking-[0.25em] text-slate-600 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600">
            <X className="h-3.5 w-3.5" />
            Cancelar
          </Button>
          <Button type="button" onClick={handleSubmit} disabled={!form.nome.trim() || !form.status || !form.tipo.trim() || !form.fornecedor.trim()} className="h-10 gap-2 rounded-full bg-teal-500 px-5 text-xs uppercase tracking-[0.25em] text-white shadow-lg transition hover:bg-teal-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none">
            <Check className="h-3.5 w-3.5" />
            Cadastrar
          </Button>
        </div>
      </div>
    </ModalBackdrop>
  )
}
