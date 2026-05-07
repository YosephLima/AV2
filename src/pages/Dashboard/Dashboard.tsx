import { useState, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { useParams } from "react-router-dom"
import { AlertTriangle, Check, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type DashboardProps = {}

type StatCard = {
  title: string
  value: string
  subtitle: string
}

type PendingSection = {
  title: string
  items: string[]
}

type ReportRequirement = {
  id: string
  title: string
  description: string
  done: boolean
}

const statCards: StatCard[] = [
  {
    title: "Progresso Total",
    value: "40%",
    subtitle: "2/4 Itens Efetuados",
  },
  {
    title: "Peças Concluídas",
    value: "70%",
    subtitle: "7/10 Concluídas",
  },
  {
    title: "Etapas Finalizadas",
    value: "45%",
    subtitle: "4/10 Finalizadas",
  },
  {
    title: "Testes Realizados",
    value: "66%",
    subtitle: "2/3 Realizados",
  },
]

const pendingSections: PendingSection[] = [
  {
    title: "Peças Restantes (3)",
    items: ["Fuselagem dianteira", "Cabine de comando", "Asa esquerda"],
  },
  {
    title: "Testes Não Realizados (1)",
    items: ["Teste de pressurização", "Checklist elétrico"],
  },
  {
    title: "Etapas em Andamento (6)",
    items: ["Montagem do trem", "Pintura externa", "Inspeção final"],
  },
]

const reportRequirements: ReportRequirement[] = [
  {
    id: "req-1",
    title: "Etapas concluídas",
    description:
      "Todas as etapas de produção devem estar com status CONCLUÍDA.",
    done: true,
  },
  {
    id: "req-2",
    title: "Ordem lógica",
    description:
      "O avanço das etapas deve respeitar a ordem lógica do cadastro.",
    done: false,
  },
  {
    id: "req-3",
    title: "Peças associadas",
    description: "A aeronave precisa ter peças associadas.",
    done: false,
  },
  {
    id: "req-4",
    title: "Testes registrados",
    description:
      "A aeronave precisa ter os 3 tipos de teste registrados (ELÉTRICO, HIDRÁULICO e AERODINÂMICO), com apenas 1 por tipo.",
    done: true,
  },
]

const ModalBackdrop = ({
  onClose,
  children,
}: {
  onClose: () => void
  children: ReactNode
}) =>
  createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 backdrop-blur-[2px] p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      {children}
    </div>,
    document.body
  )

const Dashboard = (_props: DashboardProps) => {
  const { id } = useParams()
  const [requirementsOpen, setRequirementsOpen] = useState(false)
  const aircraftCodeById: Record<string, string> = {
    "1": "GRD-2345",
  }
  const aircraftCode = aircraftCodeById[id ?? ""] ?? "GRD-2345"
  const completedRequirements = reportRequirements.filter((item) => item.done).length

  return (
    <section className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-semibold uppercase tracking-[0.2em] text-slate-900">
              Aeronave
            </h1>
            <span className="rounded-full border border-[#1ab0b7]/40 bg-[#f0fbfb] px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-[#137a7f]">
               {aircraftCode}
            </span>
          </div>
          <p className="text-sm text-slate-500">
            Veja um resumo sobre essa aeronave
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => setRequirementsOpen(true)}
          className="h-10 rounded-xl border-slate-300 bg-white px-5 text-xs uppercase tracking-[0.25em] text-slate-700 shadow-sm transition hover:border-[#1ab0b7]/50 hover:bg-[#f0fbfb]"
        >
          Gerar Relatório Final
        </Button>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <div
            key={card.title}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_12px_30px_rgba(15,23,42,0.05)]"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
              {card.title}
            </p>
            <p className="mt-3 text-2xl font-semibold text-[#1ab0b7]">
              {card.value}
            </p>
            <p className="mt-1 text-xs text-slate-500">{card.subtitle}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
        <div className="flex items-center gap-3 text-sm text-slate-600">
          <span className="flex size-8 items-center justify-center rounded-full bg-[#f0fbfb] text-[#1ab0b7]">
            <AlertTriangle className="h-4 w-4" />
          </span>
          <span>
            Status: Faltam 2 dos 4 requisitos para a geração do Relatório
          </span>
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() => setRequirementsOpen(true)}
          className="h-9 rounded-full border-slate-300 px-4 text-xs uppercase tracking-[0.25em] text-slate-700 hover:border-[#1ab0b7]/50 hover:bg-[#f0fbfb]"
        >
          Ver Requisitos
        </Button>
      </div>

      <div className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
          Itens Pendentes
        </h2>

        <div className="grid gap-4 lg:grid-cols-3">
          {pendingSections.map((section) => (
            <div
              key={section.title}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_12px_30px_rgba(15,23,42,0.04)]"
            >
              <p className="text-sm font-semibold text-slate-900">
                {section.title}
              </p>
              <ul className="mt-3 space-y-2">
                {section.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-slate-600"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#1ab0b7]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {requirementsOpen && (
        <ModalBackdrop onClose={() => setRequirementsOpen(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-requisitos-title"
            className="flex w-full max-h-[calc(100vh-2rem)] max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_32px_64px_rgba(15,23,42,0.18)] animate-in fade-in zoom-in-95 duration-200"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div className="space-y-1">
                <h2
                  id="modal-requisitos-title"
                  className="text-base font-semibold uppercase tracking-[0.2em] text-slate-900"
                >
                  Requisitos do Relatório Final
                </h2>
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                  {completedRequirements}/{reportRequirements.length} requisitos atendidos
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRequirementsOpen(false)}
                aria-label="Fechar modal"
                className="inline-flex size-8 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[calc(100vh-12rem)] space-y-4 overflow-y-auto px-6 py-6">
              {reportRequirements.map((item, index) => (
                <div
                  key={item.id}
                  className={cn(
                    "flex flex-wrap items-center gap-4 rounded-2xl border px-4 py-4",
                    item.done
                      ? "border-status-success/40 bg-status-success-bg"
                      : "border-status-warning/40 bg-status-warning-bg"
                  )}
                >
                  <span
                    className={cn(
                      "flex size-10 items-center justify-center rounded-full",
                      item.done
                        ? "bg-status-success/20 text-status-success-foreground"
                        : "bg-status-warning/20 text-status-warning-foreground"
                    )}
                  >
                    {item.done ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <AlertTriangle className="h-4 w-4" />
                    )}
                  </span>
                  <div className="min-w-[220px] flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-slate-500">
                        Requisito {index + 1}
                      </span>
                      <span
                        className={cn(
                          "rounded-full border px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.25em]",
                          item.done
                            ? "border-status-success/40 bg-status-success-bg text-status-success-foreground"
                            : "border-status-warning/40 bg-status-warning-bg text-status-warning-foreground"
                        )}
                      >
                        {item.done ? "Concluído" : "Pendente"}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </p>
                    <p className="text-sm text-slate-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-slate-100 px-6 py-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setRequirementsOpen(false)}
                className="h-10 gap-2 rounded-full border-slate-300 px-5 text-xs uppercase tracking-[0.25em] text-slate-600 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
              >
                <X className="h-3.5 w-3.5" />
                Fechar
              </Button>
            </div>
          </div>
        </ModalBackdrop>
      )}
    </section>
  )
}

export default Dashboard
