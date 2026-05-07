# ✈️ Aerocode

Protótipo navegável de uma plataforma web para **cadastro e gerenciamento de aeronaves**, desenvolvido com foco em interface moderna e fluxo de telas completo. Trata-se de um protótipo de frontend — **não há persistência de dados nem backend**; todos os dados são simulados via mock local (estado em memória).

---

## 🚀 Tecnologias

| Camada | Tecnologia |
|---|---|
| **Linguagem** | TypeScript |
| **Biblioteca UI** | React 19 |
| **Bundler / Dev Server** | Vite 8 |
| **Estilização** | Tailwind CSS 4 |
| **Componentes base** | shadcn/ui (Radix UI) |
| **Ícones** | Lucide React |
| **Roteamento** | React Router DOM 7 |

---

## 📋 Pré-requisitos

- [Node.js](https://nodejs.org/) (v18 ou superior recomendado)
- [npm](https://www.npmjs.com/) (incluso com o Node.js)

---

## ⚙️ Como rodar

```bash
# 1. Clone o repositório
git clone https://github.com/YosephLima/AV2.git

# 2. Acesse o diretório do projeto
cd AV2

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:5173` (porta padrão do Vite).

---

## 🗺️ Rotas e Telas

### Área Pública

| Rota | Tela | Descrição |
|---|---|---|
| `/` | **Login** | Tela de autenticação com campos de usuário e senha. Redireciona para a listagem de aeronaves. |

### Área Autenticada (Layout com Sidebar + Topbar)

#### Módulo de Aeronaves

| Rota | Tela | Descrição |
|---|---|---|
| `/aeronaves` | **Lista de Aeronaves** | Listagem de aeronaves cadastradas com status, barra de progresso, botão de relatório (PDF) e acesso ao gerenciamento. Modal para cadastro de nova aeronave. |
| `/aeronaves/:id/dashboard` | **Dashboard** | Visão geral da aeronave selecionada com cards de progresso (peças, etapas, testes), itens pendentes e modal de requisitos para geração do relatório final. |
| `/aeronaves/:id/aeronave` | **Detalhes da Aeronave** | Formulário de visualização/edição dos dados da aeronave (código, modelo, tipo, capacidade, alcance). |
| `/aeronaves/:id/etapas` | **Etapas** | Gerenciamento das etapas de produção da aeronave. Inclui cadastro, edição, visualização de detalhes, alteração de status e reordenação via drag & drop. |
| `/aeronaves/:id/pecas` | **Peças** | Gerenciamento das peças vinculadas à aeronave. Inclui cadastro, edição e alteração de status. |
| `/aeronaves/:id/testes` | **Testes** | Painel dos testes da aeronave (Elétrico, Hidráulico, Aerodinâmico) com ações de aprovar/reprovar. |

#### Módulo de Funcionários

| Rota | Tela | Descrição |
|---|---|---|
| `/funcionarios` | **Funcionários** | Listagem e gerenciamento de funcionários do sistema. Inclui cadastro, visualização de detalhes e edição, com níveis de permissão (Administrador, Engenheiro, Operador). |

### Rota Curinga

| Rota | Comportamento |
|---|---|
| `*` | Redireciona automaticamente para `/` (Login). |

---

## 🏗️ Estrutura do Projeto

```
src/
├── assets/             # Imagens e arquivos estáticos (logo, PDFs)
├── components/
│   ├── shared/         # Componentes reutilizáveis (ex.: StatusBadge)
│   └── ui/             # Componentes base do shadcn/ui (Button, Dialog, etc.)
├── layouts/
│   └── RootLayout.tsx  # Layout principal com Sidebar, Topbar e Outlet
├── lib/                # Utilitários (cn para classes CSS)
├── pages/
│   ├── Aeronave/       # Detalhes/edição da aeronave
│   ├── Dashboard/      # Dashboard de progresso da aeronave
│   ├── Etapas/         # CRUD de etapas com drag & drop
│   ├── Funcionarios/   # CRUD de funcionários
│   ├── Home/           # Listagem de aeronaves
│   ├── Login/          # Tela de login
│   ├── Pecas/          # CRUD de peças
│   └── Testes/         # Painel de testes
├── types/              # Tipos TypeScript (DTOs)
├── App.tsx             # Definição de rotas
├── main.tsx            # Ponto de entrada
└── index.css           # Estilos globais e tokens de tema
```

---

## 🎓 Contexto Acadêmico

Este projeto foi desenvolvido como **atividade avaliativa (AV2)** da disciplina de **Técnicas de Programação** do curso de **Desenvolvimento de Software Multiplataforma (DSM)** na **FATEC São José dos Campos — Prof. Jessen Vidal**.
