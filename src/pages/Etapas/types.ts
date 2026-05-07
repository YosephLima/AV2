export type StageStatus = "Finalizada" | "Em andamento" | "Pendente"

export type StageRow = {
  id: string
  ordem: string
  nome: string
  status: StageStatus
  prazo: string
  prazoISO: string
  funcionarios: string[]
}

export type EditarEtapaForm = {
  nome: string
  status: StageStatus
  prazo: string
  funcionarios: string[]
}
