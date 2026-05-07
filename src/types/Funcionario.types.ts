export type NivelPermissao = "Administrador" | "Engenheiro" | "Operador"

export interface FuncionarioTypes {
  id: string
  nome: string
  telefone: string
  endereco: string
  usuario: string
  senha: string
  nivel_permissao: NivelPermissao
}

export interface CriarFuncionarioTypes {
  nome: string
  telefone: string
  endereco: string
  usuario: string
  senha: string
  nivel_permissao: NivelPermissao | ""
}

export interface AtualizarFuncionarioTypes {
  nome: string
  telefone: string
  endereco: string
  usuario: string
  senha: string
  nivel_permissao: NivelPermissao
}
