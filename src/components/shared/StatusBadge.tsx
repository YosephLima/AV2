import { cn } from "@/lib/utils"

type StatusBadgeStatus =
  | "Finalizada"
  | "Em andamento"
  | "Pendente"
  | "Aprovado"
  | "Reprovado"
  | "Em produção"
  | "Em transporte"
  | "Pronta"

const statusStyles: Record<StatusBadgeStatus, { className: string; dot: string }> = {
  Finalizada: {
    className:
      "border-status-success/40 bg-status-success-bg text-status-success-foreground",
    dot: "bg-status-success",
  },
  "Em andamento": {
    className:
      "border-status-info/30 bg-status-info-bg text-status-info-foreground",
    dot: "bg-status-info-dot",
  },
  Pendente: {
    className:
      "border-status-warning/40 bg-status-warning-bg text-status-warning-foreground",
    dot: "bg-status-warning",
  },
  Aprovado: {
    className:
      "border-status-success/40 bg-status-success-bg text-status-success-foreground",
    dot: "bg-status-success",
  },
  Reprovado: {
    className: "border-destructive/30 bg-destructive/10 text-destructive",
    dot: "bg-destructive",
  },
  "Em produção": {
    className:
      "border-status-warning/40 bg-status-warning-bg text-status-warning-foreground",
    dot: "bg-status-warning",
  },
  "Em transporte": {
    className:
      "border-status-info/30 bg-status-info-bg text-status-info-foreground",
    dot: "bg-status-info-dot",
  },
  Pronta: {
    className:
      "border-status-success/40 bg-status-success-bg text-status-success-foreground",
    dot: "bg-status-success",
  },
}

interface StatusBadgeProps {
  status: StatusBadgeStatus
  className?: string
}

export const StatusBadge = ({ status, className }: StatusBadgeProps) => {
  const style = statusStyles[status]

  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.3em]",
        style.className,
        className
      )}
    >
      <span className={cn("h-2 w-2 shrink-0 rounded-full", style.dot)} />
      {status}
    </span>
  )
}
