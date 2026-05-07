import { useId, useState, type ChangeEvent, type FormEvent } from "react"
import { useNavigate } from "react-router-dom"
import {
  Check,
  FileText,
  Plus,
  Search,
  Settings,
  X,
  type LucideIcon,
} from "lucide-react"

import { StatusBadge } from "@/components/shared/StatusBadge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import normaPdf from "@/assets/norma1.pdf"

type AeronavesProps = {}

type AircraftStatus = "Finalizada" | "Em andamento"

type AircraftRow = {
  id: string
  aeronaveId: string
  codigo: string
  status: AircraftStatus
  progress?: number
}

type AircraftFormState = {
  codigo: string
  modelo: string
  tipo: "Comercial" | "Militar"
  capacidade: number
  alcance: number
}

type StatusCellProps = {
  status: AircraftStatus
  progress?: number
}

type IconButtonProps = {
  icon: LucideIcon
  label: string
  onClick?: () => void
  disabled?: boolean
}

const aircraftRows: AircraftRow[] = [
  { id: "row-1", aeronaveId: "1", codigo: "GRD-2345", status: "Finalizada" },
  {
    id: "row-2",
    aeronaveId: "1",
    codigo: "GRD-2345",
    status: "Em andamento",
    progress: 47,
  },
]

const Aeronaves = (_props: AeronavesProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const navigate = useNavigate()
  const codigoId = useId()
  const modeloId = useId()
  const tipoId = useId()
  const capacidadeId = useId()
  const alcanceId = useId()
  const [formState, setFormState] = useState<AircraftFormState>({
    codigo: "",
    modelo: "",
    tipo: "Comercial",
    capacidade: 0,
    alcance: 0,
  })

  const handleOpenModal = () => {
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  const handleManage = (aeronaveId: string) => {
    navigate(`/aeronaves/${aeronaveId}/dashboard`)
  }

  const handleTextChange =
    (field: "codigo" | "modelo") =>
    (event: ChangeEvent<HTMLInputElement>) => {
      setFormState((prev) => ({
        ...prev,
        [field]: event.target.value,
      }))
    }

  const handleNumberChange =
    (field: "capacidade" | "alcance") =>
    (event: ChangeEvent<HTMLInputElement>) => {
      const numericValue = Number(event.target.value)

      setFormState((prev) => ({
        ...prev,
        [field]: Number.isNaN(numericValue) ? 0 : numericValue,
      }))
    }

  const handleTipoChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setFormState((prev) => ({
      ...prev,
      tipo: event.target.value as AircraftFormState["tipo"],
    }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    handleCloseModal()
  }

  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold text-slate-900">
          Bem-vindo ao Aerocode
        </h1>
        <p className="text-sm text-slate-500">
          Gerencie suas aeronaves em um só lugar
        </p>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <label className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar por código..."
            className="h-10 w-full rounded-full border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-[#1ab0b7] focus:ring-2 focus:ring-[#1ab0b7]/20"
          />
        </label>

        <Button
          type="button"
          onClick={handleOpenModal}
          className="h-10 gap-2 rounded-full bg-[#1ab0b7] px-4 text-xs uppercase tracking-[0.25em] text-white shadow-[0_12px_24px_rgba(26,176,183,0.25)] transition hover:bg-[#27c0c6]"
        >
          <Plus className="h-4 w-4" />
          Nova Aeronave
        </Button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="grid grid-cols-[1.2fr_0.8fr_0.8fr_0.6fr] gap-4 border-b border-slate-200 px-6 py-3 text-xs uppercase tracking-[0.3em] text-slate-500">
          <span>Código</span>
          <span>Status</span>
          <span className="mx-auto">Relatório</span>
          <span className="mx-auto">Gerenciar</span>
        </div>
        <div className="divide-y divide-slate-200">
          {aircraftRows.map((row) => (
            <div
              key={row.id}
              className="grid grid-cols-[1.2fr_0.8fr_0.8fr_0.6fr] items-center gap-4 px-6 py-4 text-sm text-slate-700"
            >
              <span className="font-medium text-slate-900">{row.codigo}</span>
              <StatusCell status={row.status} progress={row.progress} />
              <div className="flex justify-center">
                <IconButton
                  icon={FileText}
                  label="Relatório"
                  onClick={
                    row.status === "Finalizada"
                      ? () => window.open(normaPdf, "_blank", "noopener,noreferrer")
                      : undefined
                  }
                  disabled={row.status !== "Finalizada"}
                />
              </div>
              <div className="flex justify-center">
                <IconButton
                  icon={Settings}
                  label="Gerenciar"
                  onClick={() => handleManage(row.aeronaveId)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 backdrop-blur-[2px] p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              handleCloseModal()
            }
          }}
        >
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-[0_32px_64px_rgba(15,23,42,0.18)] animate-in fade-in zoom-in-95 duration-200"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <h2 className="text-base font-semibold uppercase tracking-[0.2em] text-slate-900">
                Cadastrar Aeronave
              </h2>
              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="Fechar modal"
                className="inline-flex size-8 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-5 px-6 py-6">
              <div className="space-y-1.5">
                <label
                  htmlFor={codigoId}
                  className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-slate-500"
                >
                  Código
                </label>
                <input
                  id={codigoId}
                  type="text"
                  value={formState.codigo}
                  onChange={handleTextChange("codigo")}
                  className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#1ab0b7] focus:bg-white focus:ring-2 focus:ring-[#1ab0b7]/20"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor={modeloId}
                  className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-slate-500"
                >
                  Modelo
                </label>
                <input
                  id={modeloId}
                  type="text"
                  value={formState.modelo}
                  onChange={handleTextChange("modelo")}
                  className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#1ab0b7] focus:bg-white focus:ring-2 focus:ring-[#1ab0b7]/20"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor={tipoId}
                  className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-slate-500"
                >
                  Tipo
                </label>
                <select
                  id={tipoId}
                  value={formState.tipo}
                  onChange={handleTipoChange}
                  className="h-10 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition focus:border-[#1ab0b7] focus:bg-white focus:ring-2 focus:ring-[#1ab0b7]/20"
                >
                  <option value="Comercial">Comercial</option>
                  <option value="Militar">Militar</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor={capacidadeId}
                  className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-slate-500"
                >
                  Capacidade
                </label>
                <input
                  id={capacidadeId}
                  type="number"
                  value={formState.capacidade}
                  onChange={handleNumberChange("capacidade")}
                  className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#1ab0b7] focus:bg-white focus:ring-2 focus:ring-[#1ab0b7]/20"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor={alcanceId}
                  className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-slate-500"
                >
                  Alcance
                </label>
                <input
                  id={alcanceId}
                  type="number"
                  value={formState.alcance}
                  onChange={handleNumberChange("alcance")}
                  className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#1ab0b7] focus:bg-white focus:ring-2 focus:ring-[#1ab0b7]/20"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-slate-100 px-6 py-4">
              <Button
                type="button"
                variant="outline"
                onClick={handleCloseModal}
                className="h-10 gap-2 rounded-full border-slate-300 px-5 text-xs uppercase tracking-[0.25em] text-slate-600 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
              >
                <X className="h-3.5 w-3.5" />
                Cancelar
              </Button>
              <Button
                type="submit"
                className="h-10 gap-2 rounded-full bg-[#1ab0b7] px-5 text-xs uppercase tracking-[0.25em] text-white shadow-[0_8px_20px_rgba(26,176,183,0.25)] transition hover:bg-[#27c0c6]"
              >
                <Check className="h-3.5 w-3.5" />
                Cadastrar
              </Button>
            </div>
          </form>
        </div>
      )}
    </section>
  )
}

const StatusCell = ({ status, progress }: StatusCellProps) => {
  if (status === "Finalizada") {
    return (
      <div className="flex items-center">
        <StatusBadge status={status} />
      </div>
    )
  }

  const progressValue = progress ?? 0

  return (
    <div className="flex items-center gap-3">
      <div className="h-2.5 w-28 rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-[#1ab0b7]"
          style={{ width: `${progressValue}%` }}
        />
      </div>
      <span className="text-sm text-slate-600">{progressValue}%</span>
    </div>
  )
}

const IconButton = ({ icon: Icon, label, onClick, disabled }: IconButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition",
        "hover:border-[#1ab0b7]/60 hover:bg-[#f0fbfb]",
        "disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-200 disabled:hover:bg-transparent"
      )}
    >
      <Icon className="h-4 w-4" />
    </button>
  )
}

export default Aeronaves
