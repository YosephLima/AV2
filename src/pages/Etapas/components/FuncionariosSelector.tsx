import { useState, useRef, useEffect, useId } from "react"
import { X } from "lucide-react"

const FUNCIONARIOS_MOCK = [
  "João Silva",
  "Maria Souza",
  "Carlos Lima",
  "Ana Paula",
  "Roberto Nunes",
]

interface FuncionariosSelectorProps {
  label: string
  value: string[]
  onChange: (value: string[]) => void
  placeholder?: string
}

export const FuncionariosSelector = ({
  label,
  value,
  onChange,
  placeholder = "Buscar funcionário...",
}: FuncionariosSelectorProps) => {
  const inputId = useId()
  const [inputValue, setInputValue] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const filteredFuncionarios = FUNCIONARIOS_MOCK.filter(
    (name) =>
      !value.includes(name) &&
      name.toLowerCase().includes(inputValue.toLowerCase())
  )

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  const addFuncionario = (name: string) => {
    onChange([...value, name])
    setInputValue("")
    setIsOpen(false)
  }

  const removeFuncionario = (name: string) => {
    onChange(value.filter((item) => item !== name))
  }

  return (
    <div className="space-y-1.5" ref={containerRef}>
      <label
        htmlFor={inputId}
        className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-slate-500"
      >
        {label}
      </label>

      <div className="min-h-[2.5rem] w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 transition focus-within:border-[#1ab0b7] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#1ab0b7]/20">
        <div className="flex flex-wrap gap-2">
          {value.map((name) => (
            <span
              key={name}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#1ab0b7]/30 bg-[#f0fbfb] px-3 py-0.5 text-xs font-medium text-[#137a7f]"
            >
              {name}
              <button
                type="button"
                onClick={() => removeFuncionario(name)}
                aria-label={`Remover ${name}`}
                className="rounded-full text-[#1ab0b7] transition hover:text-[#137a7f]"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}

          <input
            id={inputId}
            type="text"
            placeholder={value.length === 0 ? placeholder : ""}
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value)
              setIsOpen(true)
            }}
            onFocus={() => setIsOpen(true)}
            className="min-w-[140px] flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />
        </div>
      </div>

      {isOpen && filteredFuncionarios.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white shadow-lg">
          {filteredFuncionarios.map((name) => (
            <button
              key={name}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault()
                addFuncionario(name)
              }}
              className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-slate-700 transition hover:bg-[#f0fbfb] hover:text-[#137a7f] first:rounded-t-xl last:rounded-b-xl"
            >
              {name}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
