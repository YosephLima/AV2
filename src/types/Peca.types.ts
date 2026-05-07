export type PecaStatus = "Em produção" | "Em transporte" | "Pronta"

export interface PecaDTO {
  id: string
  nome: string
  tipo: string
  fornecedor: string
  status: PecaStatus
}
