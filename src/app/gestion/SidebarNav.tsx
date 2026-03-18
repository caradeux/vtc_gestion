"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
    BarChart3, Users, ShieldCheck, Clock, FileText, Mail,
    LayoutDashboard, LogOut, Settings, UserCheck, Truck,
    CalendarDays, ClipboardList
} from "lucide-react"

const navGroups = [
    {
        label: "Comercial",
        items: [
            { href: "/gestion", icon: <LayoutDashboard size={18} />, label: "Dashboard" },
            { href: "/gestion/clientes", icon: <Users size={18} />, label: "Clientes" },
            { href: "/gestion/cotizaciones", icon: <FileText size={18} />, label: "Cotizaciones" },
            { href: "/gestion/relevamiento", icon: <ClipboardList size={18} />, label: "Relevamiento" },
            { href: "/gestion/solicitudes", icon: <Mail size={18} />, label: "Solicitudes Web", badge: 3 },
            { href: "/gestion/renovaciones", icon: <Clock size={18} />, label: "Renovaciones" },
        ],
    },
    {
        label: "Operaciones",
        items: [
            { href: "/gestion/personal", icon: <UserCheck size={18} />, label: "Personal" },
            { href: "/gestion/flota", icon: <Truck size={18} />, label: "Flota" },
            { href: "/gestion/turnos", icon: <CalendarDays size={18} />, label: "Turnos" },
            { href: "/gestion/servicios", icon: <ShieldCheck size={18} />, label: "Servicios" },
        ],
    },
    {
        label: "Análisis",
        items: [
            { href: "/gestion/reportes", icon: <BarChart3 size={18} />, label: "Reportes" },
            { href: "/gestion/configuracion", icon: <Settings size={18} />, label: "Configuración" },
        ],
    },
]

export function SidebarNav() {
    const pathname = usePathname()

    return (
        <>
            <nav className="flex-1 p-3 space-y-5 overflow-y-auto">
                {navGroups.map((group) => (
                    <div key={group.label}>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-600 px-3 mb-1.5">
                            {group.label}
                        </p>
                        <div className="space-y-0.5">
                            {group.items.map((item) => {
                                const isActive = item.href === "/gestion"
                                    ? pathname === "/gestion"
                                    : pathname.startsWith(item.href)
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${isActive
                                            ? "bg-blue-600 text-white"
                                            : "text-slate-400 hover:bg-slate-800 hover:text-white"
                                            }`}
                                    >
                                        <span className={`mr-2.5 shrink-0 ${isActive ? "text-white" : "text-slate-500"}`}>
                                            {item.icon}
                                        </span>
                                        <span className="flex-1">{item.label}</span>
                                        {"badge" in item && item.badge && (
                                            <span className="bg-blue-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                                                {item.badge}
                                            </span>
                                        )}
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                ))}
            </nav>
            <div className="p-3 border-t border-slate-800">
                <button className="flex items-center w-full px-3 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
                    <LogOut size={18} className="mr-2.5" />
                    Cerrar Sesión
                </button>
            </div>
        </>
    )
}
