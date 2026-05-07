import { useEffect, useRef, useState } from "react"
import { useParams } from "react-router-dom"
import { MoreVertical, Plus, Search } from "lucide-react"

import { StatusBadge } from "@/components/shared/StatusBadge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { PecaDTO, PecaStatus } from "@/types/Peca.types"

import { ActionMenu } from "./components/ActionMenu"
import { CadastrarPecaModal, type NovaPecaForm } from "./components/CadastrarPecaModal"
import { EditarPecaModal, type EditarPecaForm } from "./components/EditarPecaModal"
import { MudarStatusModal } from "./components/MudarStatusModal"

// ─── Mock data ────────────────────────────────────────────────────────────────

const initialPecas: PecaDTO[] = [
  { id: "peca-1", nome: "Asa lateral Esq.", tipo: "Importada", fornecedor: "Xing Ling", status: "Em transporte" },
  { id: "peca-2", nome: "Asa lateral Dir.", tipo: "Nacional", fornecedor: "AeroParts", status: "Em produção" },
]

// ─── Main Page ────────────────────────────────────────────────────────────────

const Pecas = () => {
  const { id } = useParams()
  const aircraftCodeById: Record<string, string> = { "1": "GRD-2345" }
  const aircraftCode = aircraftCodeById[id ?? ""] ?? "GRD-2345"

  const [rows, setRows] = useState<PecaDTO[]>(initialPecas)
  const [openMenuId, setOpenMenuId] = useState<string | null>(null)
  const [statusModalTarget, setStatusModalTarget] = useState<string | null>(null)
  const [cadastroOpen, setCadastroOpen] = useState(false)
  const [editarTarget, setEditarTarget] = useState<string | null>(null)

  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const menuRefs = useRef<Record<string, HTMLDivElement | null>>({})

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!openMenuId) return
      const menu = menuRefs.current[openMenuId]
      const trigger = buttonRefs.current[openMenuId]
      if (menu?.contains(event.target as Node)) return
      if (trigger?.contains(event.target as Node)) return
      setOpenMenuId(null)
    }
    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [openMenuId])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenuId(null)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  const handleConfirmStatus = (rowId: string, newStatus: PecaStatus) => {
    setRows((prev) =>
      prev.map((row) => (row.id === rowId ? { ...row, status: newStatus } : row))
    )
  }

  const handleCreatePeca = (data: NovaPecaForm) => {
    if (!data.status) return
    const newRow: PecaDTO = {
      id: `peca-${Date.now()}`,
      nome: data.nome,
      status: data.status,
      tipo: data.tipo,
      fornecedor: data.fornecedor,
    }
    setRows((prev) => [...prev, newRow])
  }

  const handleUpdatePeca = (rowId: string, data: EditarPecaForm) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === rowId
          ? { ...row, nome: data.nome, status: data.status, tipo: data.tipo, fornecedor: data.fornecedor }
          : row
      )
    )
  }

  const statusModalRow = rows.find((row) => row.id === statusModalTarget)
  const editarRow = rows.find((row) => row.id === editarTarget)

  const columnsClass = "grid-cols-[1.6fr_1fr_1fr_1fr_0.6fr]"

  return (
    <>
      <section className="space-y-6">
        <header className="space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-semibold uppercase tracking-[0.2em] text-slate-900">
              Peças
            </h1>
            <span className="rounded-full border border-[#1ab0b7]/40 bg-[#f0fbfb] px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-[#137a7f]">
               {aircraftCode}
            </span>
          </div>
          <p className="text-sm text-slate-500">
            Visualize todas as peças vinculadas à aeronave
          </p>
        </header>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <label className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar por nome..."
              className="h-10 w-full rounded-full border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-teal-300 focus:ring-2 focus:ring-teal-200"
            />
          </label>
          <Button
            type="button"
            onClick={() => setCadastroOpen(true)}
            className="h-10 gap-2 rounded-full bg-[#1ab0b7] px-4 text-xs uppercase tracking-[0.25em] text-white shadow-[0_12px_24px_rgba(26,176,183,0.25)] transition hover:bg-[#27c0c6]"
          >
            <Plus className="h-4 w-4" />
            Nova peça
          </Button>
        </div>

        <div className="overflow-visible rounded-2xl border border-slate-200 bg-white">
          <div className={cn("grid gap-4 border-b border-slate-200 px-6 py-3 text-xs uppercase tracking-[0.3em] text-slate-500", columnsClass)}>
            <span>Nome</span>
            <span>Tipo</span>
            <span>Fornecedor</span>
            <span>Status</span>
            <span className="text-right">Ações</span>
          </div>

          <div className="divide-y divide-slate-200">
            {rows.map((row) => (
              <div key={row.id} className={cn("grid items-center gap-4 px-6 py-4 text-sm text-slate-700", columnsClass)}>
                <span className="font-medium text-slate-900">{row.nome}</span>
                <span>{row.tipo}</span>
                <span>{row.fornecedor}</span>
                <div className="flex items-center">
                  <StatusBadge status={row.status} />
                </div>
                <div className="relative flex items-center justify-end">
                  <button
                    ref={(el) => { buttonRefs.current[row.id] = el }}
                    type="button"
                    onClick={() => setOpenMenuId((prev) => (prev === row.id ? null : row.id))}
                    className={cn(
                      "inline-flex size-9 items-center justify-center rounded-full border text-slate-600 transition",
                      openMenuId === row.id
                        ? "border-teal-300 bg-teal-50 text-teal-700"
                        : "border-slate-200 bg-white hover:border-teal-200 hover:bg-teal-50"
                    )}
                    aria-haspopup="menu"
                    aria-expanded={openMenuId === row.id}
                    aria-label="Abrir ações"
                  >
                    <MoreVertical className="h-4 w-4" />
                  </button>

                  {openMenuId === row.id && (
                    <div ref={(el) => { menuRefs.current[row.id] = el }}>
                      <ActionMenu
                        onClose={() => setOpenMenuId(null)}
                        onEditar={() => { setOpenMenuId(null); setEditarTarget(row.id) }}
                        onMudarStatus={() => { setOpenMenuId(null); setStatusModalTarget(row.id) }}
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {cadastroOpen && (
        <CadastrarPecaModal onClose={() => setCadastroOpen(false)} onSave={handleCreatePeca} />
      )}

      {editarTarget && editarRow && (
        <EditarPecaModal peca={editarRow} onClose={() => setEditarTarget(null)} onSave={(data) => handleUpdatePeca(editarRow.id, data)} />
      )}

      {statusModalTarget && statusModalRow && (
        <MudarStatusModal
          currentStatus={statusModalRow.status}
          onClose={() => setStatusModalTarget(null)}
          onConfirm={(newStatus) => { handleConfirmStatus(statusModalTarget, newStatus); setStatusModalTarget(null) }}
        />
      )}
    </>
  )
}

export default Pecas
