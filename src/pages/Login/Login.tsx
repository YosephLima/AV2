import { useState } from "react"
import { useNavigate } from "react-router-dom"

import { Button } from "@/components/ui/button"
import logo from "@/assets/logo.png"

type LoginProps = {}

const Login = (_props: LoginProps) => {
  const [usuario, setUsuario] = useState("")
  const [senha, setSenha] = useState("")
  const navigate = useNavigate()

  const handleEnter = () => {
    navigate("/aeronaves")
  }

  return (
    <div
      className="flex min-h-screen items-center justify-center px-6 py-6"
      style={{
        background:
          "radial-gradient(1200px 600px at 15% -10%, rgba(45,212,191,0.18), rgba(2,6,23,0) 60%), radial-gradient(900px 500px at 85% 110%, rgba(56,189,248,0.16), rgba(2,6,23,0) 65%), linear-gradient(180deg, #0b0f16 0%, #050608 100%)",
      }}
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-700/60 bg-slate-950/70 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.55)] backdrop-blur">
        <div className="mb-4 flex flex-col items-center">
          <div className="mb-3 flex w-full items-center justify-center rounded-xl border border-slate-300/60 bg-white px-4 py-4">
            <img
              src={logo}
              alt="Aerocode"
              className="h-28 w-auto object-contain"
            />
          </div>
          <p className="mt-2 text-center text-sm text-[#1ab0b7]">
            Faça o seu login com seus dados de cadastro
          </p>
        </div>

        <div className="space-y-5">
          <label className="block text-sm text-slate-200">
            Usuário
            <input
              type="text"
              value={usuario}
              onChange={(event) => setUsuario(event.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-700/70 bg-slate-950/70 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-teal-400/60 focus:ring-2 focus:ring-teal-400/15"
            />
          </label>

          <label className="block text-sm text-slate-200">
            Senha
            <input
              type="password"
              value={senha}
              onChange={(event) => setSenha(event.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-700/70 bg-slate-950/70 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-teal-400/60 focus:ring-2 focus:ring-teal-400/15"
            />
          </label>
        </div>

        <div className="mt-6 flex justify-center">
          <Button
            type="button"
            size="lg"
            onClick={handleEnter}
            className="h-12 w-44 bg-[#1ab0b7] text-base uppercase tracking-[0.25em] text-white shadow-[0_18px_40px_rgba(26,176,183,0.35)] transition hover:bg-[#27c0c6] hover:text-white focus-visible:ring-2 focus-visible:ring-[#1ab0b7]/60"
          >
            Entrar
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Login
