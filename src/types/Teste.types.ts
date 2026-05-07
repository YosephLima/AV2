export type TesteStatus = "Aprovado" | "Reprovado" | "Pendente"

export interface TesteDTO {
  id: string
  tipo: string
  status: TesteStatus
}
