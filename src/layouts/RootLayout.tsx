import { useEffect, useRef, useState } from "react"
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom"
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Package,
  Plane,
  Users,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import logo from "@/assets/logo.png"

type RootLayoutProps = {}

type NavigationItem = {
  label: string
  to: string
  icon: LucideIcon
}

type UserProfile = {
  name: string
  role: string
  initials: string
}

type SidebarProps = {
  items: NavigationItem[]
  collapsed: boolean
  showBackButton: boolean
  backTo: string
}

type TopbarProps = {
  user: UserProfile
}

type NavItemProps = {
  item: NavigationItem
  collapsed: boolean
}

type SidebarToggleProps = {
  collapsed: boolean
  onToggle: () => void
}

const navigationItems: NavigationItem[] = [
  { label: "Aeronaves", to: "/aeronaves", icon: Plane },
  { label: "Funcionarios", to: "/funcionarios", icon: Users },
]

const buildAircraftNavigationItems = (
  aircraftId: string
): NavigationItem[] => [
  {
    label: "Dashboard",
    to: `/aeronaves/${aircraftId}/dashboard`,
    icon: LayoutDashboard,
  },
  { label: "Aeronave", to: `/aeronaves/${aircraftId}/aeronave`, icon: Plane },
  { label: "Etapas", to: `/aeronaves/${aircraftId}/etapas`, icon: ListChecks },
  { label: "Pecas", to: `/aeronaves/${aircraftId}/pecas`, icon: Package },
  { label: "Testes", to: `/aeronaves/${aircraftId}/testes`, icon: FlaskConical },
]

const userProfile: UserProfile = {
  name: "Luis Silva",
  role: "Admin",
  initials: "LS",
}

const RootLayout = (_props: RootLayoutProps) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const location = useLocation()
  const sidebarWidth = isSidebarCollapsed ? "5.5rem" : "18rem"
  const aircraftMatch = location.pathname.match(/^\/aeronaves\/([^/]+)/)
  const aircraftId = aircraftMatch?.[1]
  const isAircraftDetail = Boolean(
    aircraftId && location.pathname !== "/aeronaves"
  )
  const sidebarItems = isAircraftDetail && aircraftId
    ? buildAircraftNavigationItems(aircraftId)
    : navigationItems

  const handleToggleSidebar = () => {
    setIsSidebarCollapsed((prev) => !prev)
  }

  return (
    <div
      className="min-h-screen bg-white text-slate-900"
      style={{
        ["--sidebar-width" as string]: sidebarWidth,
      }}
    >
      <div className="relative min-h-screen overflow-hidden border border-slate-200 bg-white">
        <div className="flex min-h-screen">
          <Sidebar
            items={sidebarItems}
            collapsed={isSidebarCollapsed}
            showBackButton={isAircraftDetail}
            backTo="/aeronaves"
          />

          <div className="flex min-h-full flex-1 flex-col">
            <Topbar user={userProfile} />

            <main className="flex-1 bg-white px-8 py-6 text-slate-900">
              <Outlet />
            </main>
          </div>
        </div>

        <SidebarToggle
          collapsed={isSidebarCollapsed}
          onToggle={handleToggleSidebar}
        />
      </div>
    </div>
  )
}

const Sidebar = ({
  items,
  collapsed,
  showBackButton,
  backTo,
}: SidebarProps) => {
  return (
    <aside className="flex w-[var(--sidebar-width)] flex-col border-r border-slate-800 bg-slate-950 px-5 py-6 transition-[width] duration-300">
      <div
        className={cn(
          "rounded-2xl border border-slate-700/60 bg-white px-4 py-6 transition-all",
          collapsed && "px-3 py-4"
        )}
      >
        <img
          src={logo}
          alt="Aerocode"
          className={cn(
            "h-25 w-full object-contain transition-all",
            collapsed && "h-10"
          )}
        />
      </div>

      <div
        className={cn(
          "mt-8 text-[0.7rem] uppercase tracking-[0.35em] text-slate-400",
          collapsed && "sr-only"
        )}
      >
        Menus
      </div>

      <nav className={cn("mt-4 space-y-3", collapsed && "space-y-2")}> 
        {items.map((item) => (
          <NavItem key={item.to} item={item} collapsed={collapsed} />
        ))}
      </nav>

      {showBackButton && (
        <div className={cn("mt-auto pt-6", collapsed && "pt-4")}>
          <NavLink
            to={backTo}
            className={cn(
              "flex items-center gap-3 rounded-xl bg-[#1ab0b7] px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-[0_8px_20px_rgba(26,176,183,0.25)] transition hover:bg-[#27c0c6]",
              collapsed && "justify-center px-2"
            )}
          >
            <ArrowLeft className="h-5 w-5 text-white" />
            <span className={cn("leading-tight", collapsed && "sr-only")}>
              Lista das
              <br />
              Aeronaves
            </span>
          </NavLink>
        </div>
      )}
    </aside>
  )
}

const Topbar = ({ user }: TopbarProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const profileRef = useRef<HTMLDivElement | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!isOpen) return
      if (profileRef.current?.contains(event.target as Node)) return
      setIsOpen(false)
    }

    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [isOpen])

  return (
    <header className="flex h-16 items-center justify-end border-b border-slate-800 bg-slate-950 px-6">
      <div className="relative" ref={profileRef}>
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-haspopup="menu"
          aria-expanded={isOpen}
          className="flex items-center gap-3 rounded-full border border-slate-700 bg-slate-900 px-3 py-[0.4rem] shadow-sm transition hover:border-[#1ab0b7]/50 hover:bg-slate-800"
        >
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1ab0b7]/70 bg-slate-950 text-xs font-semibold text-[#1ab0b7]">
          {user.initials}
        </div>
        <div className="leading-tight">
          <p className="text-sm font-semibold text-slate-100">{user.name}</p>
          <p className="text-[0.65rem] uppercase tracking-[0.3em] text-slate-400">
            {user.role}
          </p>
        </div>
        </button>

        {isOpen && (
          <div
            role="menu"
            className="absolute left-0 right-0 top-[calc(100%+0.6rem)] z-20 rounded-xl border border-slate-700 bg-slate-900 p-2 shadow-[0_18px_40px_rgba(0,0,0,0.4)]"
          >
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setIsOpen(false)
                navigate("/")
              }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs uppercase tracking-[0.25em] text-slate-300 transition hover:bg-slate-800 hover:text-[#1ab0b7]"
            >
              <LogOut className="h-4 w-4" />
              Sair
            </button>
          </div>
        )}
      </div>
    </header>
  )
}

const NavItem = ({ item, collapsed }: NavItemProps) => {
  const Icon = item.icon

  return (
    <NavLink
      to={item.to}
      className={({ isActive }) =>
        cn(
          "group flex items-center gap-3 rounded-lg border px-3 py-2 text-[0.7rem] uppercase tracking-[0.35em] transition",
          collapsed && "justify-center px-2",
          isActive
            ? "border-[#1ab0b7]/50 bg-[#1ab0b7]/15 text-[#1ab0b7] shadow-[0_10px_30px_rgba(26,176,183,0.12)]"
            : "border-slate-700/50 bg-slate-900/50 text-slate-300 hover:border-[#1ab0b7]/50 hover:bg-[#1ab0b7]/10 hover:text-[#1ab0b7]"
        )
      }
    >
      <Icon className="h-4 w-4 text-current" />
      <span className={cn("whitespace-nowrap", collapsed && "sr-only")}>
        {item.label}
      </span>
    </NavLink>
  )
}

const SidebarToggle = ({ collapsed, onToggle }: SidebarToggleProps) => {
  const Icon = collapsed ? ChevronRight : ChevronLeft

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={collapsed ? "Expandir sidebar" : "Encolher sidebar"}
      className="absolute left-[var(--sidebar-width)] top-4 z-20 flex size-9 -translate-x-1/2 items-center justify-center rounded-md border border-slate-700 bg-slate-900 text-[#1ab0b7] shadow-sm transition-[left,background-color,border-color,color,box-shadow] duration-300 hover:border-[#1ab0b7]/60 hover:bg-slate-800"
    >
      <Icon className="h-4 w-4" />
    </button>
  )
}

export default RootLayout
