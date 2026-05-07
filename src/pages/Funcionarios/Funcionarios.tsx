import { useState, useRef, useEffect } from "react"
import { MoreVertical, Plus, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type {
  FuncionarioTypes,
  CriarFuncionarioTypes,
  AtualizarFuncionarioTypes,
  NivelPermissao,
} from "@/types/Funcionario.types"

import { ActionMenu } from "./components/ActionMenu"
import { CadastrarFuncionarioModal } from "./components/CadastrarFuncionarioModal"
import { VisualizarFuncionarioModal } from "./components/VisualizarFuncionarioModal"
import { EditarFuncionarioModal } from "./components/EditarFuncionarioModal"

// ─── Mock data ────────────────────────────────────────────────────────────────

const initialRows: FuncionarioTypes[] = [
  {
    id: "func-1",
    nome: "João Silva",
    telefone: "(11) 99999-1111",
    endereco: "Rua das Flores, 123",
    usuario: "joao.silva",
    senha: "123456",
    nivel_permissao: "Administrador",
  },
  {
    id: "func-2",
    nome: "Maria Souza",
    telefone: "(11) 98888-2222",
    endereco: "Av. Paulista, 456",
    usuario: "maria.souza",
    senha: "654321",
    nivel_permissao: "Engenheiro",
  },
  {
    id: "func-3",
    nome: "Carlos Lima",
    telefone: "(11) 97777-3333",
    endereco: "Rua do Comércio, 789",
    usuario: "carlos.lima",
    senha: "abcdef",
    nivel_permissao: "Operador",
  },
]

const CARGO_LABELS: Record<NivelPermissao, string> = {
  Administrador: "Administrador",
  Engenheiro: "Engenheiro",
  Operador: "Operador",
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const Funcionarios = () => {
  const [rows, setRows] = useState<FuncionarioTypes[]>(initialRows)
  const [cadastroOpen, setCadastroOpen] = useState(false)
  const [visualizarTarget, setVisualizarTarget] = useState<string | null>(null)
  const [editarTarget, setEditarTarget] = useState<string | null>(null)
  const [openMenuId, setOpenMenuId] = useState<string | null>(null)
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  // Close menu on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenuId(null)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  // ── Handlers ──
  const handleSave = (data: CriarFuncionarioTypes) => {
    if (!data.nivel_permissao) return
    const newRow: FuncionarioTypes = {
      id: `func-${Date.now()}`,
      nome: data.nome,
      telefone: data.telefone,
      endereco: data.endereco,
      usuario: data.usuario,
      senha: data.senha,
      nivel_permissao: data.nivel_permissao as NivelPermissao,
    }
    setRows((prev) => [...prev, newRow])
  }

  const handleUpdate = (rowId: string, data: AtualizarFuncionarioTypes) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === rowId ? { ...row, ...data } : row
      )
    )
  }

  const visualizarRow = rows.find((r) => r.id === visualizarTarget)
  const editarRow = rows.find((r) => r.id === editarTarget)

  const colTemplate = "1.4fr 1fr 1fr 0.5fr"

  return (
    <>
      <section className="space-y-6">
        {/* Header */}
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold text-slate-900">
            Funcionários
          </h1>
          <p className="text-sm text-slate-500">
            Gerencie os funcionários cadastrados no sistema
          </p>
        </header>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <label className="relative w-full max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar por nome..."
              className="h-10 w-full rounded-full border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-[#1ab0b7] focus:ring-2 focus:ring-[#1ab0b7]/20"
            />
          </label>

          <Button
            type="button"
            onClick={() => setCadastroOpen(true)}
            className="h-10 gap-2 rounded-full bg-[#1ab0b7] px-4 text-xs uppercase tracking-[0.25em] text-white shadow-[0_12px_24px_rgba(26,176,183,0.25)] transition hover:bg-[#27c0c6]"
          >
            <Plus className="h-4 w-4" />
            Novo Funcionário
          </Button>
        </div>

        {/* Table */}
        <div className="overflow-visible rounded-2xl border border-slate-200 bg-white">
          {/* Header */}
          <div
            className="grid gap-4 border-b border-slate-200 px-6 py-3 text-xs uppercase tracking-[0.3em] text-slate-500"
            style={{ gridTemplateColumns: colTemplate }}
          >
            <span>Nome</span>
            <span>Usuário</span>
            <span>Cargo</span>
            <span className="text-right">Ações</span>
          </div>

          {/* Rows */}
          <div className="divide-y divide-slate-200">
            {rows.map((row) => (
              <div
                key={row.id}
                className="grid items-center gap-4 px-6 py-4 text-sm text-slate-700"
                style={{ gridTemplateColumns: colTemplate }}
              >
                <span className="font-medium text-slate-900">{row.nome}</span>
                <span className="text-slate-600">{row.usuario}</span>
                <span className="text-slate-600">
                  {CARGO_LABELS[row.nivel_permissao]}
                </span>

                {/* Actions */}
                <div className="flex items-center justify-end">
                  <button
                    ref={(el) => {
                      buttonRefs.current[row.id] = el
                    }}
                    type="button"
                    onClick={() =>
                      setOpenMenuId((prev) =>
                        prev === row.id ? null : row.id
                      )
                    }
                    className={cn(
                      "inline-flex size-9 items-center justify-center rounded-full border text-slate-600 transition",
                      openMenuId === row.id
                        ? "border-[#1ab0b7]/60 bg-[#f0fbfb] text-[#137a7f]"
                        : "border-slate-200 bg-white hover:border-[#1ab0b7]/50 hover:bg-[#f0fbfb]"
                    )}
                    aria-haspopup="menu"
                    aria-expanded={openMenuId === row.id}
                  >
                    <MoreVertical className="h-4 w-4" />
                  </button>

                  {openMenuId === row.id && (
                    <ActionMenu
                      anchorRef={{ current: buttonRefs.current[row.id] }}
                      onClose={() => setOpenMenuId(null)}
                      onVerDetalhes={() => {
                        setEditarTarget(null)
                        setVisualizarTarget(row.id)
                      }}
                      onEditar={() => {
                        setVisualizarTarget(null)
                        setEditarTarget(row.id)
                      }}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Modals ── */}

      {cadastroOpen && (
        <CadastrarFuncionarioModal
          onClose={() => setCadastroOpen(false)}
          onSave={handleSave}
        />
      )}

      {visualizarTarget && visualizarRow && (
        <VisualizarFuncionarioModal
          funcionario={visualizarRow}
          onClose={() => setVisualizarTarget(null)}
          onEdit={() => {
            setVisualizarTarget(null)
            setEditarTarget(visualizarRow.id)
          }}
        />
      )}

      {editarTarget && editarRow && (
        <EditarFuncionarioModal
          funcionario={editarRow}
          onClose={() => setEditarTarget(null)}
          onSave={(data) => handleUpdate(editarRow.id, data)}
          onView={() => {
            setEditarTarget(null)
            setVisualizarTarget(editarRow.id)
          }}
        />
      )}
    </>
  )
}

export default Funcionarios
