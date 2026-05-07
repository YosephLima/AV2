import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"

import RootLayout from "@/layouts/RootLayout"
import Aeronaves from "@/pages/Home/Home"
import Aeronave from "@/pages/Aeronave/Aeronave"
import Dashboard from "@/pages/Dashboard/Dashboard"
import Etapas from "@/pages/Etapas/Etapas"
import Funcionarios from "@/pages/Funcionarios/Funcionarios"
import Login from "@/pages/Login/Login"
import Pecas from "@/pages/Pecas/Pecas"
import Testes from "@/pages/Testes/Testes"

type AppProps = {}

const App = (_props: AppProps) => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route element={<RootLayout />}>
          <Route path="/aeronaves" element={<Aeronaves />} />
          <Route path="/aeronaves/:id/dashboard" element={<Dashboard />} />
          <Route path="/aeronaves/:id/aeronave" element={<Aeronave />} />
          <Route path="/aeronaves/:id/etapas" element={<Etapas />} />
          <Route path="/aeronaves/:id/pecas" element={<Pecas />} />
          <Route path="/aeronaves/:id/testes" element={<Testes />} />
          <Route path="/funcionarios" element={<Funcionarios />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
