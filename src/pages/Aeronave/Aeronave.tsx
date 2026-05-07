import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from "react"
import { useParams } from "react-router-dom"
import { Pencil, Save, X } from "lucide-react"

import { Button } from "@/components/ui/button"

type AeronaveProps = {}

type AeronaveFormState = {
  codigo: string
  modelo: string
  tipo: "Comercial" | "Militar"
  capacidade: number
  alcance: number
}

const Aeronave = (_props: AeronaveProps) => {
  const { id } = useParams()
  const formId = "aeronave-form"
  const initialData = useMemo<AeronaveFormState>(() => {
    const mockData: Record<string, AeronaveFormState> = {
      "1": {
        codigo: "GRD-2345",
        modelo: "C-900 Sky",
        tipo: "Comercial",
        capacidade: 210,
        alcance: 8600,
      },
    }

    return (
      mockData[id ?? ""] ?? {
        codigo: "GRD-0000",
        modelo: "Prot-Alpha",
        tipo: "Militar",
        capacidade: 4,
        alcance: 1200,
      }
    )
  }, [id])

  const [formState, setFormState] = useState<AeronaveFormState>(initialData)
  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    setFormState(initialData)
    setIsEditing(false)
  }, [initialData])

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
      tipo: event.target.value as AeronaveFormState["tipo"],
    }))
  }

  const handleEnableEdit = () => {
    setIsEditing(true)
  }

  const handleCancel = () => {
    setFormState(initialData)
    setIsEditing(false)
  }

  const handleSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsEditing(false)
  }

  return (
    <section className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-semibold uppercase tracking-[0.2em] text-slate-900">
              Aeronave
            </h1>
            <span className="rounded-full border border-[#1ab0b7]/40 bg-[#f0fbfb] px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-[#137a7f]">
              {formState.codigo}
            </span>
          </div>
          <p className="text-sm text-slate-500">
            Visualize (e edite se necessário) os dados de sua aeronave
          </p>
        </div>

        {!isEditing ? (
          <Button
            type="button"
            onClick={handleEnableEdit}
            className="h-10 gap-2 rounded-xl bg-[#1ab0b7] px-4 text-xs uppercase tracking-[0.25em] text-white shadow-[0_12px_24px_rgba(26,176,183,0.25)] transition hover:bg-[#27c0c6]"
          >
            <Pencil className="h-4 w-4" />
            Habilitar Edição
          </Button>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="submit"
              form={formId}
              className="h-10 gap-2 rounded-xl bg-[#1ab0b7] px-4 text-xs uppercase tracking-[0.25em] text-white shadow-[0_12px_24px_rgba(26,176,183,0.25)] transition hover:bg-[#27c0c6]"
            >
              <Save className="h-4 w-4" />
              Salvar Alterações
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              className="h-10 gap-2 rounded-xl border-slate-300 px-4 text-xs uppercase tracking-[0.25em]"
            >
              <X className="h-4 w-4" />
              Cancelar
            </Button>
          </div>
        )}
      </header>

      <form id={formId} onSubmit={handleSave} className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block text-xs uppercase tracking-[0.3em] text-slate-500">
            Código
            <input
              type="text"
              value={formState.codigo}
              onChange={handleTextChange("codigo")}
              readOnly={!isEditing}
              className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none transition focus:border-[#1ab0b7] focus:ring-2 focus:ring-[#1ab0b7]/20"
            />
          </label>

          <label className="block text-xs uppercase tracking-[0.3em] text-slate-500">
            Modelo
            <input
              type="text"
              value={formState.modelo}
              onChange={handleTextChange("modelo")}
              readOnly={!isEditing}
              className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none transition focus:border-[#1ab0b7] focus:ring-2 focus:ring-[#1ab0b7]/20"
            />
          </label>

          <label className="block text-xs uppercase tracking-[0.3em] text-slate-500">
            Tipo
            <select
              value={formState.tipo}
              onChange={handleTipoChange}
              disabled={!isEditing}
              className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none transition focus:border-[#1ab0b7] focus:ring-2 focus:ring-[#1ab0b7]/20 disabled:cursor-default disabled:opacity-100"
            >
              <option value="Comercial">Comercial</option>
              <option value="Militar">Militar</option>
            </select>
          </label>

          <label className="block text-xs uppercase tracking-[0.3em] text-slate-500">
            Capacidade
            <input
              type="number"
              value={formState.capacidade}
              onChange={handleNumberChange("capacidade")}
              readOnly={!isEditing}
              className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none transition focus:border-[#1ab0b7] focus:ring-2 focus:ring-[#1ab0b7]/20"
            />
          </label>

          <label className="block text-xs uppercase tracking-[0.3em] text-slate-500">
            Alcance
            <input
              type="number"
              value={formState.alcance}
              onChange={handleNumberChange("alcance")}
              readOnly={!isEditing}
              className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none transition focus:border-[#1ab0b7] focus:ring-2 focus:ring-[#1ab0b7]/20"
            />
          </label>
        </div>
      </form>
    </section>
  )
}

export default Aeronave
