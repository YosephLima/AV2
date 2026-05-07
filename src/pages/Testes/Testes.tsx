import { useState } from "react"
import { useParams } from "react-router-dom"
import { Check, X } from "lucide-react"

import { StatusBadge } from "@/components/shared/StatusBadge"
import { Button } from "@/components/ui/button"
import type { TesteDTO, TesteStatus } from "@/types/Teste.types"

const initialTestes: TesteDTO[] = [
  { id: "teste-1", tipo: "Elétrico", status: "Pendente" },
  { id: "teste-2", tipo: "Hidráulico", status: "Aprovado" },
  { id: "teste-3", tipo: "Aerodinâmico", status: "Reprovado" },
]

const Testes = () => {
  const { id } = useParams()
  const aircraftCodeById: Record<string, string> = { "1": "GRD-2345" }
  const aircraftCode = aircraftCodeById[id ?? ""] ?? "GRD-2345"

  const [rows, setRows] = useState<TesteDTO[]>(initialTestes)

  const handleStatusChange = (rowId: string, newStatus: TesteStatus) => {
    setRows((prev) =>
      prev.map((row) => (row.id === rowId ? { ...row, status: newStatus } : row))
    )
  }

  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-semibold uppercase tracking-[0.2em] text-foreground">
            Testes
          </h1>
            <span className="rounded-full border border-[#1ab0b7]/40 bg-[#f0fbfb] px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-[#137a7f]">
             {aircraftCode}
          </span>
        </div>
          <p className="text-sm text-muted-foreground">
            Visualize os testes disponíveis para a aeronave
        </p>
      </header>

      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="grid grid-cols-[1.6fr_1fr] gap-4 border-b border-border px-6 py-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
          <span>Tipo do teste</span>
          <span className="text-center">Ação | Status</span>
        </div>

        <div className="divide-y divide-border">
          {rows.map((row) => (
            <div
              key={row.id}
              className="grid grid-cols-[1.6fr_1fr] items-center gap-4 px-6 py-4 text-sm text-foreground"
            >
              <span className="font-medium text-foreground">{row.tipo}</span>

              <div className="flex flex-wrap items-center justify-center gap-3">
                {row.status === "Pendente" ? (
                  <>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => handleStatusChange(row.id, "Reprovado")}
                      className="h-9 gap-2 rounded-full border-destructive/30 px-4 text-[0.65rem] uppercase tracking-[0.25em] text-destructive transition hover:border-destructive/50 hover:bg-destructive/10"
                    >
                      <X className="h-3.5 w-3.5" />
                      Reprovar
                    </Button>
                    <Button
                      type="button"
                      onClick={() => handleStatusChange(row.id, "Aprovado")}
                      className="h-9 gap-2 rounded-full bg-[#1ab0b7] px-4 text-[0.65rem] uppercase tracking-[0.25em] text-white shadow-[0_12px_24px_rgba(26,176,183,0.25)] transition hover:bg-[#27c0c6]"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Aprovar
                    </Button>
                  </>
                ) : (
                  <StatusBadge status={row.status} />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testes
