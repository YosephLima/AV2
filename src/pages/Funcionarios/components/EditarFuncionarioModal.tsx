import { useState, useEffect, useId } from "react"
import { Check, Eye, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import type {
  AtualizarFuncionarioTypes,
  FuncionarioTypes,
  NivelPermissao,
} from "@/types/Funcionario.types"
import { ModalBackdrop } from "./ModalBackdrop"

const NIVEL_OPTIONS: NivelPermissao[] = ["Administrador", "Engenheiro", "Operador"]

const labelClass = "text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-slate-500"
const inputClass =
  "h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#1ab0b7] focus:bg-white focus:ring-2 focus:ring-[#1ab0b7]/20"

interface EditarFuncionarioModalProps {
  funcionario: FuncionarioTypes
  onClose: () => void
  onSave: (data: AtualizarFuncionarioTypes) => void
  onView: () => void
}

export const EditarFuncionarioModal = ({
  funcionario,
  onClose,
  onSave,
  onView,
}: EditarFuncionarioModalProps) => {
  const nomeId = useId()
  const telefoneId = useId()
  const enderecoId = useId()
  const usuarioId = useId()
  const senhaId = useId()
  const nivelId = useId()

  const [form, setForm] = useState<AtualizarFuncionarioTypes>({
    nome: funcionario.nome,
    telefone: funcionario.telefone,
    endereco: funcionario.endereco,
    usuario: funcionario.usuario,
    senha: funcionario.senha,
    nivel_permissao: funcionario.nivel_permissao,
  })

  useEffect(() => {
    setForm({
      nome: funcionario.nome,
      telefone: funcionario.telefone,
      endereco: funcionario.endereco,
      usuario: funcionario.usuario,
      senha: funcionario.senha,
      nivel_permissao: funcionario.nivel_permissao,
    })
  }, [funcionario])

  const isValid =
    form.nome.trim() &&
    form.telefone.trim() &&
    form.endereco.trim() &&
    form.usuario.trim() &&
    form.senha.trim() &&
    form.nivel_permissao

  const handleSubmit = () => {
    if (!isValid) return
    onSave(form)
    onClose()
  }

  const set = (field: keyof AtualizarFuncionarioTypes) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => setForm((p) => ({ ...p, [field]: e.target.value }))

  return (
    <ModalBackdrop onClose={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-editar-func-title"
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-[0_32px_64px_rgba(15,23,42,0.18)] animate-in fade-in zoom-in-95 duration-200"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <h2
            id="modal-editar-func-title"
            className="text-base font-semibold uppercase tracking-[0.2em] text-slate-900"
          >
            Editar Funcionário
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
            <input id={nomeId} type="text" value={form.nome} onChange={set("nome")} className={inputClass} />
          </div>
          <div className="space-y-1.5">
            <label htmlFor={telefoneId} className={labelClass}>Telefone</label>
            <input id={telefoneId} type="text" value={form.telefone} onChange={set("telefone")} className={inputClass} />
          </div>
          <div className="space-y-1.5">
            <label htmlFor={enderecoId} className={labelClass}>Endereço</label>
            <input id={enderecoId} type="text" value={form.endereco} onChange={set("endereco")} className={inputClass} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor={usuarioId} className={labelClass}>Usuário</label>
              <input id={usuarioId} type="text" value={form.usuario} onChange={set("usuario")} className={inputClass} />
            </div>
            <div className="space-y-1.5">
              <label htmlFor={senhaId} className={labelClass}>Senha</label>
              <input id={senhaId} type="password" value={form.senha} onChange={set("senha")} className={inputClass} />
            </div>
          </div>
          <div className="space-y-1.5">
            <label htmlFor={nivelId} className={labelClass}>Nível de Permissão</label>
            <select id={nivelId} value={form.nivel_permissao} onChange={set("nivel_permissao")} className={`${inputClass} appearance-none`}>
              {NIVEL_OPTIONS.map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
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
              disabled={!isValid}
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
