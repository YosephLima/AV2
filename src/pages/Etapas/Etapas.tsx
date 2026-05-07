import {
  useState,
  useRef,
  useEffect,
  useCallback,
  type DragEvent,
} from "react"
import { useParams } from "react-router-dom"
import {
  Check,
  GripVertical,
  MoreVertical,
  Plus,
  Search,
  X,
} from "lucide-react"

import { StatusBadge } from "@/components/shared/StatusBadge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import type { StageRow, StageStatus, EditarEtapaForm } from "./types"
import { ActionMenu } from "./components/ActionMenu"
import { CadastrarEtapaModal } from "./components/CadastrarEtapaModal"
import { VisualizarEtapaModal } from "./components/VisualizarEtapaModal"
import { EditarEtapaModal } from "./components/EditarEtapaModal"
import { MudarStatusModal } from "./components/MudarStatusModal"

// ─── Constants ────────────────────────────────────────────────────────────────

const initialStageRows: StageRow[] = [
  {
    id: "stage-1",
    ordem: "1ª",
    nome: "Montagem chassi",
    status: "Finalizada",
    prazo: "20/03/2026",
    prazoISO: "2026-03-20",
    funcionarios: ["João Silva", "Maria Souza"],
  },
  {
    id: "stage-2",
    ordem: "2ª",
    nome: "Montagem cabine",
    status: "Em andamento",
    prazo: "02/04/2026",
    prazoISO: "2026-04-02",
    funcionarios: ["Carlos Lima", "Ana Paula"],
  },
  {
    id: "stage-3",
    ordem: "3ª",
    nome: "Pintura externa",
    status: "Pendente",
    prazo: "18/04/2026",
    prazoISO: "2026-04-18",
    funcionarios: ["Roberto Nunes"],
  },
]

const formatPrazo = (prazoISO: string) =>
  prazoISO
    ? new Date(`${prazoISO}T00:00:00`).toLocaleDateString("pt-BR")
    : ""

// ─── Main Page ─────────────────────────────────────────────────────────────────

const Etapas = () => {
  const { id } = useParams()
  const aircraftCodeById: Record<string, string> = { "1": "GRD-2345" }
  const aircraftCode = aircraftCodeById[id ?? ""] ?? "GRD-2345"

  // ── Modal state ──
  const [cadastroOpen, setCadastroOpen] = useState(false)
  const [statusModalTarget, setStatusModalTarget] = useState<string | null>(null)
  const [visualizarTarget, setVisualizarTarget] = useState<string | null>(null)
  const [editarTarget, setEditarTarget] = useState<string | null>(null)

  // ── Menu state ──
  const [openMenuId, setOpenMenuId] = useState<string | null>(null)
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  // ── Reorder mode ──
  const [reorderMode, setReorderMode] = useState(false)
  const [rows, setRows] = useState<StageRow[]>(initialStageRows)

  // ── Drag & drop ──
  const dragIndexRef = useRef<number | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)

  const handleDragStart = useCallback(
    (_e: DragEvent<HTMLDivElement>, index: number) => {
      dragIndexRef.current = index
    },
    []
  )
  const handleDragOver = useCallback(
    (e: DragEvent<HTMLDivElement>, index: number) => {
      e.preventDefault()
      setDragOverIndex(index)
    },
    []
  )
  const handleDrop = useCallback((index: number) => {
    const from = dragIndexRef.current
    if (from === null || from === index) {
      dragIndexRef.current = null
      setDragOverIndex(null)
      return
    }
    setRows((prev) => {
      const next = [...prev]
      const [moved] = next.splice(from, 1)
      next.splice(index, 0, moved)
      return next.map((r, i) => ({ ...r, ordem: `${i + 1}ª` }))
    })
    dragIndexRef.current = null
    setDragOverIndex(null)
  }, [])
  const handleDragEnd = useCallback(() => {
    dragIndexRef.current = null
    setDragOverIndex(null)
  }, [])

  // Close menu on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenuId(null)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  // ── Handlers ──
  const handleSaveEtapa = (data: {
    nome: string
    status: StageStatus | ""
    prazo: string
    funcionarios: string[]
  }) => {
    if (!data.status) return
    const newRow: StageRow = {
      id: `stage-${Date.now()}`,
      ordem: `${rows.length + 1}ª`,
      nome: data.nome,
      status: data.status,
      prazo: formatPrazo(data.prazo),
      prazoISO: data.prazo,
      funcionarios: data.funcionarios,
    }
    setRows((prev) => [...prev, newRow])
  }

  const handleUpdateEtapa = (rowId: string, data: EditarEtapaForm) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === rowId
          ? {
              ...row,
              nome: data.nome,
              status: data.status,
              prazoISO: data.prazo,
              prazo: formatPrazo(data.prazo),
              funcionarios: data.funcionarios,
            }
          : row
      )
    )
  }

  const handleConfirmStatus = (rowId: string, newStatus: StageStatus) => {
    setRows((prev) =>
      prev.map((r) => (r.id === rowId ? { ...r, status: newStatus } : r))
    )
  }

  const statusModalRow = rows.find((r) => r.id === statusModalTarget)
  const visualizarRow = rows.find((r) => r.id === visualizarTarget)
  const editarRow = rows.find((r) => r.id === editarTarget)

  const colTemplate = reorderMode
    ? "2rem 0.6fr 1.4fr 1.1fr 0.9fr 0.4fr"
    : "0.6fr 1.4fr 1.1fr 0.9fr 0.4fr"

  return (
    <>
      <section className="space-y-6">
        {/* Header */}
        <header className="space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-semibold uppercase tracking-[0.2em] text-slate-900">
              Etapas
            </h1>
            <span className="rounded-full border border-[#1ab0b7]/40 bg-[#f0fbfb] px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-[#137a7f]">
               {aircraftCode}
            </span>
          </div>
          <p className="text-sm text-slate-500">
            Visualize as etapas que compõem o processo da aeronave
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

          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setReorderMode((prev) => !prev)
                setOpenMenuId(null)
              }}
              className={cn(
                "h-10 gap-2 rounded-full px-4 text-xs uppercase tracking-[0.25em] shadow-sm transition",
                reorderMode
                  ? "border-rose-300 bg-rose-50 text-rose-600 hover:border-rose-400 hover:bg-rose-100"
                  : "border-slate-300 text-slate-700 hover:border-[#1ab0b7]/50 hover:bg-[#f0fbfb]"
              )}
            >
              {reorderMode ? (
                <>
                  <X className="h-4 w-4" />
                  Cancelar mudança
                </>
              ) : (
                <>
                  <GripVertical className="h-4 w-4" />
                  Mudar ordem
                </>
              )}
            </Button>

            {reorderMode ? (
              <Button
                type="button"
                onClick={() => setReorderMode(false)}
                className="h-10 gap-2 rounded-full bg-[#1ab0b7] px-4 text-xs uppercase tracking-[0.25em] text-white shadow-[0_12px_24px_rgba(26,176,183,0.25)] transition hover:bg-[#27c0c6]"
              >
                <Check className="h-4 w-4" />
                Aplicar mudança
              </Button>
            ) : (
              <Button
                type="button"
                onClick={() => setCadastroOpen(true)}
                className="h-10 gap-2 rounded-full bg-[#1ab0b7] px-4 text-xs uppercase tracking-[0.25em] text-white shadow-[0_12px_24px_rgba(26,176,183,0.25)] transition hover:bg-[#27c0c6]"
              >
                <Plus className="h-4 w-4" />
                Nova etapa
              </Button>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-visible rounded-2xl border border-slate-200 bg-white">
          {/* Header */}
          <div
            className="grid gap-4 border-b border-slate-200 px-6 py-3 text-xs uppercase tracking-[0.3em] text-slate-500"
            style={{ gridTemplateColumns: colTemplate }}
          >
            {reorderMode && <span />}
            <span>Ordem</span>
            <span>Nome</span>
            <span>Status</span>
            <span>Prazo</span>
            <span className="text-right">Ações</span>
          </div>

          {/* Rows */}
          <div className="divide-y divide-slate-200">
            {rows.map((row, index) => {
              const isDraggedOver = dragOverIndex === index
              const isDragging = dragIndexRef.current === index

              return (
                <div
                  key={row.id}
                  draggable={reorderMode}
                  onDragStart={reorderMode ? (e) => handleDragStart(e, index) : undefined}
                  onDragOver={reorderMode ? (e) => handleDragOver(e, index) : undefined}
                  onDrop={reorderMode ? () => handleDrop(index) : undefined}
                  onDragEnd={reorderMode ? handleDragEnd : undefined}
                  className={cn(
                    "grid items-center gap-4 px-6 py-4 text-sm text-slate-700 transition-colors",
                    reorderMode && "cursor-grab active:cursor-grabbing",
                    isDraggedOver && "bg-[#f0fbfb] ring-2 ring-inset ring-[#1ab0b7]/40",
                    isDragging && "opacity-40"
                  )}
                  style={{ gridTemplateColumns: colTemplate }}
                >
                  {reorderMode && (
                    <span className="-ml-1 flex items-center justify-start text-slate-400">
                      <GripVertical className="h-5 w-5" />
                    </span>
                  )}

                  <span className="font-semibold text-slate-900">{row.ordem}</span>
                  <span className="font-medium text-slate-900">{row.nome}</span>

                  <div className="flex items-center">
                    <StatusBadge status={row.status} />
                  </div>

                  <span className="text-slate-600">{row.prazo}</span>

                  {/* Actions */}
                  <div className="flex items-center justify-end">
                    <button
                      ref={(el) => {
                        buttonRefs.current[row.id] = el
                      }}
                      type="button"
                      onClick={() => !reorderMode && setOpenMenuId((prev) =>
                        prev === row.id ? null : row.id
                      )}
                      disabled={reorderMode}
                      className={cn(
                        "inline-flex size-9 items-center justify-center rounded-full border text-slate-600 transition",
                        reorderMode
                          ? "cursor-not-allowed opacity-30 border-slate-200 bg-white"
                          : openMenuId === row.id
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
                        onMudarStatus={() => setStatusModalTarget(row.id)}
                        onVerDetalhes={() => {
                          setEditarTarget(null)
                          setStatusModalTarget(null)
                          setVisualizarTarget(row.id)
                        }}
                        onEditar={() => {
                          setVisualizarTarget(null)
                          setStatusModalTarget(null)
                          setEditarTarget(row.id)
                        }}
                      />
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Modals ── */}

      {cadastroOpen && (
        <CadastrarEtapaModal
          onClose={() => setCadastroOpen(false)}
          onSave={handleSaveEtapa}
        />
      )}

      {visualizarTarget && visualizarRow && (
        <VisualizarEtapaModal
          etapa={visualizarRow}
          onClose={() => setVisualizarTarget(null)}
          onEdit={() => {
            setVisualizarTarget(null)
            setEditarTarget(visualizarRow.id)
          }}
        />
      )}

      {editarTarget && editarRow && (
        <EditarEtapaModal
          etapa={editarRow}
          onClose={() => setEditarTarget(null)}
          onSave={(data) => handleUpdateEtapa(editarRow.id, data)}
          onView={() => {
            setEditarTarget(null)
            setVisualizarTarget(editarRow.id)
          }}
        />
      )}

      {statusModalTarget && statusModalRow && (
        <MudarStatusModal
          currentStatus={statusModalRow.status}
          onClose={() => setStatusModalTarget(null)}
          onConfirm={(newStatus) => {
            handleConfirmStatus(statusModalTarget, newStatus)
            setStatusModalTarget(null)
          }}
        />
      )}
    </>
  )
}

export default Etapas
