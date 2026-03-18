"use client"

import { useState } from "react"
import { Plus, ChevronLeft, ChevronRight, Clock, User, MapPin, CalendarDays } from "lucide-react"
import { Modal, SuccessScreen, inputClass, Campo, FormFooter } from "../components/Modal"

type TipoTurno = "Diurno" | "Nocturno" | "24hs"
type Turno = {
    id: string; guardia: string; guardiaFoto: string; cliente: string
    dia: number   // 0=Lun...6=Dom (de la semana mostrada)
    inicio: string; fin: string; tipo: TipoTurno; zona: string
}

const TIPO_COLORS: Record<TipoTurno, { bg: string; text: string; border: string }> = {
    "Diurno":   { bg: "bg-amber-50",  text: "text-amber-800",  border: "border-amber-200" },
    "Nocturno": { bg: "bg-slate-800", text: "text-slate-100",  border: "border-slate-700" },
    "24hs":     { bg: "bg-blue-600",  text: "text-white",      border: "border-blue-700"  },
}

// Semana: Lun 02 Mar → Dom 08 Mar 2026 (hoy = Jue 05)
const DIAS = [
    { label: "Lun", fecha: "02 Mar" },
    { label: "Mar", fecha: "03 Mar" },
    { label: "Mié", fecha: "04 Mar" },
    { label: "Jue", fecha: "05 Mar" },
    { label: "Vie", fecha: "06 Mar" },
    { label: "Sáb", fecha: "07 Mar" },
    { label: "Dom", fecha: "08 Mar" },
]
const HOY_DIA = 3 // Jueves

const TURNOS: Turno[] = [
    { id: "T01", guardia: "Rodrigo Salinas",  guardiaFoto: "RS", cliente: "Supermercado Mayorista Belgrano", dia: 0, inicio: "07:00", fin: "19:00", tipo: "Diurno",   zona: "Belgrano, CABA" },
    { id: "T02", guardia: "Claudia Moreno",   guardiaFoto: "CM", cliente: "Depósito Central SA",             dia: 0, inicio: "07:00", fin: "19:00", tipo: "Diurno",   zona: "Zona Norte GBA" },
    { id: "T03", guardia: "Diego Castillo",   guardiaFoto: "DC", cliente: "Shopping Palermo",                dia: 0, inicio: "19:00", fin: "07:00", tipo: "Nocturno", zona: "Palermo, CABA" },
    { id: "T04", guardia: "Tomás Herrera",    guardiaFoto: "TH", cliente: "Finca Los Álamos",               dia: 0, inicio: "00:00", fin: "23:59", tipo: "24hs",     zona: "Mendoza" },

    { id: "T05", guardia: "Rodrigo Salinas",  guardiaFoto: "RS", cliente: "Supermercado Mayorista Belgrano", dia: 1, inicio: "07:00", fin: "19:00", tipo: "Diurno",   zona: "Belgrano, CABA" },
    { id: "T06", guardia: "Valeria Ríos",     guardiaFoto: "VR", cliente: "Consorcio Torres del Plata",      dia: 1, inicio: "07:00", fin: "19:00", tipo: "Diurno",   zona: "Palermo, CABA" },
    { id: "T07", guardia: "Facundo Ortega",   guardiaFoto: "FO", cliente: "Depósito Central SA",             dia: 1, inicio: "19:00", fin: "07:00", tipo: "Nocturno", zona: "Zona Norte GBA" },

    { id: "T08", guardia: "Claudia Moreno",   guardiaFoto: "CM", cliente: "Depósito Central SA",             dia: 2, inicio: "07:00", fin: "19:00", tipo: "Diurno",   zona: "Zona Norte GBA" },
    { id: "T09", guardia: "Diego Castillo",   guardiaFoto: "DC", cliente: "Shopping Palermo",                dia: 2, inicio: "19:00", fin: "07:00", tipo: "Nocturno", zona: "Palermo, CABA" },
    { id: "T10", guardia: "Tomás Herrera",    guardiaFoto: "TH", cliente: "Finca Los Álamos",               dia: 2, inicio: "00:00", fin: "23:59", tipo: "24hs",     zona: "Mendoza" },

    { id: "T11", guardia: "Rodrigo Salinas",  guardiaFoto: "RS", cliente: "Supermercado Mayorista Belgrano", dia: 3, inicio: "07:00", fin: "19:00", tipo: "Diurno",   zona: "Belgrano, CABA" },
    { id: "T12", guardia: "Valeria Ríos",     guardiaFoto: "VR", cliente: "Consorcio Torres del Plata",      dia: 3, inicio: "07:00", fin: "19:00", tipo: "Diurno",   zona: "Palermo, CABA" },
    { id: "T13", guardia: "Facundo Ortega",   guardiaFoto: "FO", cliente: "Depósito Central SA",             dia: 3, inicio: "19:00", fin: "07:00", tipo: "Nocturno", zona: "Zona Norte GBA" },
    { id: "T14", guardia: "Diego Castillo",   guardiaFoto: "DC", cliente: "Shopping Palermo",                dia: 3, inicio: "19:00", fin: "07:00", tipo: "Nocturno", zona: "Palermo, CABA" },

    { id: "T15", guardia: "Rodrigo Salinas",  guardiaFoto: "RS", cliente: "Supermercado Mayorista Belgrano", dia: 4, inicio: "07:00", fin: "19:00", tipo: "Diurno",   zona: "Belgrano, CABA" },
    { id: "T16", guardia: "Claudia Moreno",   guardiaFoto: "CM", cliente: "Depósito Central SA",             dia: 4, inicio: "07:00", fin: "19:00", tipo: "Diurno",   zona: "Zona Norte GBA" },
    { id: "T17", guardia: "Tomás Herrera",    guardiaFoto: "TH", cliente: "Finca Los Álamos",               dia: 4, inicio: "00:00", fin: "23:59", tipo: "24hs",     zona: "Mendoza" },

    { id: "T18", guardia: "Facundo Ortega",   guardiaFoto: "FO", cliente: "Depósito Central SA",             dia: 5, inicio: "07:00", fin: "19:00", tipo: "Diurno",   zona: "Zona Norte GBA" },
    { id: "T19", guardia: "Valeria Ríos",     guardiaFoto: "VR", cliente: "Consorcio Torres del Plata",      dia: 5, inicio: "19:00", fin: "07:00", tipo: "Nocturno", zona: "Palermo, CABA" },

    { id: "T20", guardia: "Tomás Herrera",    guardiaFoto: "TH", cliente: "Finca Los Álamos",               dia: 6, inicio: "00:00", fin: "23:59", tipo: "24hs",     zona: "Mendoza" },
    { id: "T21", guardia: "Diego Castillo",   guardiaFoto: "DC", cliente: "Shopping Palermo",                dia: 6, inicio: "19:00", fin: "07:00", tipo: "Nocturno", zona: "Palermo, CABA" },
]

function TurnoCard({ turno }: { turno: Turno }) {
    const c = TIPO_COLORS[turno.tipo]
    return (
        <div className={`${c.bg} ${c.border} border rounded-lg p-2.5 space-y-1`}>
            <div className="flex items-center gap-1.5">
                <div className={`h-5 w-5 rounded-full bg-white/20 flex items-center justify-center text-[9px] font-bold ${c.text}`}>
                    {turno.guardiaFoto}
                </div>
                <p className={`text-[11px] font-bold truncate ${c.text}`}>{turno.guardia.split(" ")[0]}</p>
            </div>
            <p className={`text-[10px] truncate ${c.text} opacity-80`}>{turno.cliente.split(" ").slice(0, 3).join(" ")}</p>
            <div className={`flex items-center gap-1 text-[10px] ${c.text} opacity-70`}>
                <Clock size={10} />
                <span>{turno.inicio} – {turno.fin}</span>
            </div>
        </div>
    )
}

function NuevoTurnoForm({ onClose }: { onClose: () => void }) {
    const [ok, setOk] = useState(false)
    function handleSubmit(e: React.FormEvent) { e.preventDefault(); setOk(true); setTimeout(() => { setOk(false); onClose() }, 1800) }
    if (ok) return <SuccessScreen mensaje="Turno programado" submensaje="El turno fue agregado a la agenda." />
    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                    <Campo label="Guardia" required>
                        <select required className={inputClass}>
                            <option value="">Seleccionar...</option>
                            <option>Rodrigo Salinas</option>
                            <option>Claudia Moreno</option>
                            <option>Tomás Herrera</option>
                            <option>Valeria Ríos</option>
                            <option>Facundo Ortega</option>
                            <option>Diego Castillo</option>
                        </select>
                    </Campo>
                </div>
                <div className="md:col-span-2">
                    <Campo label="Cliente / Ubicación" required>
                        <select required className={inputClass}>
                            <option value="">Seleccionar...</option>
                            <option>Supermercado Mayorista Belgrano</option>
                            <option>Depósito Central SA</option>
                            <option>Shopping Palermo</option>
                            <option>Finca Los Álamos</option>
                            <option>Consorcio Torres del Plata</option>
                            <option>Residencial Las Heras</option>
                        </select>
                    </Campo>
                </div>
                <Campo label="Fecha" required><input required type="date" className={inputClass} /></Campo>
                <Campo label="Tipo de turno">
                    <select className={inputClass}>
                        <option>Diurno (07:00–19:00)</option>
                        <option>Nocturno (19:00–07:00)</option>
                        <option>24hs (00:00–23:59)</option>
                    </select>
                </Campo>
                <Campo label="Hora inicio"><input type="time" defaultValue="07:00" className={inputClass} /></Campo>
                <Campo label="Hora fin"><input type="time" defaultValue="19:00" className={inputClass} /></Campo>
                <div className="md:col-span-2">
                    <Campo label="Observaciones"><textarea rows={2} placeholder="Instrucciones especiales, equipamiento requerido..." className={inputClass} /></Campo>
                </div>
            </div>
            <FormFooter onClose={onClose} label="Programar Turno" />
        </form>
    )
}

export default function TurnosPage() {
    const [vista, setVista] = useState<"semana" | "lista">("semana")
    const [mostrarNuevo, setMostrarNuevo] = useState(false)
    const [semanaOffset, setSemanaOffset] = useState(0)

    const turnosPorDia = DIAS.map((_, i) => TURNOS.filter(t => t.dia === i))
    const totalHoy = turnosPorDia[HOY_DIA].length

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Agenda de Turnos</h2>
                    <p className="text-slate-500">Programación semanal del personal de seguridad.</p>
                </div>
                <button onClick={() => setMostrarNuevo(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center hover:bg-blue-700 transition-colors">
                    <Plus size={18} className="mr-2" /> Nuevo Turno
                </button>
            </div>

            {/* Resumen del día */}
            <div className="grid grid-cols-3 gap-4">
                <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
                    <div className="h-10 w-10 bg-blue-50 rounded-lg flex items-center justify-center"><CalendarDays size={20} className="text-blue-600" /></div>
                    <div><p className="text-xs text-slate-400 font-bold uppercase">Turnos hoy</p><p className="text-2xl font-bold text-slate-900">{totalHoy}</p></div>
                </div>
                <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
                    <div className="h-10 w-10 bg-amber-50 rounded-lg flex items-center justify-center"><span className="text-amber-600 font-bold text-xs">D</span></div>
                    <div><p className="text-xs text-slate-400 font-bold uppercase">Diurnos</p><p className="text-2xl font-bold text-slate-900">{TURNOS.filter(t => t.tipo === "Diurno").length}</p></div>
                </div>
                <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
                    <div className="h-10 w-10 bg-slate-100 rounded-lg flex items-center justify-center"><span className="text-slate-600 font-bold text-xs">N</span></div>
                    <div><p className="text-xs text-slate-400 font-bold uppercase">Nocturnos</p><p className="text-2xl font-bold text-slate-900">{TURNOS.filter(t => t.tipo === "Nocturno").length}</p></div>
                </div>
            </div>

            {/* Controles */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <button onClick={() => setSemanaOffset(o => o - 1)} className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"><ChevronLeft size={16} /></button>
                    <span className="text-sm font-bold text-slate-900">
                        {semanaOffset === 0 ? "Semana actual — 02 al 08 de Marzo 2026" : semanaOffset === -1 ? "Semana anterior — 23 Feb al 01 Mar 2026" : "Semana siguiente — 09 al 15 Mar 2026"}
                    </span>
                    <button onClick={() => setSemanaOffset(o => o + 1)} className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"><ChevronRight size={16} /></button>
                    {semanaOffset !== 0 && <button onClick={() => setSemanaOffset(0)} className="text-xs text-blue-600 font-bold hover:underline">Hoy</button>}
                </div>
                <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
                    {(["semana", "lista"] as const).map(v => (
                        <button key={v} onClick={() => setVista(v)}
                            className={`px-3 py-1.5 rounded-md text-xs font-bold capitalize transition-colors ${vista === v ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
                            {v === "semana" ? "Semana" : "Lista"}
                        </button>
                    ))}
                </div>
            </div>

            {/* Leyenda */}
            <div className="flex items-center gap-4 text-xs">
                {(["Diurno", "Nocturno", "24hs"] as const).map(tipo => {
                    const c = TIPO_COLORS[tipo]
                    return (
                        <div key={tipo} className="flex items-center gap-1.5">
                            <div className={`h-3 w-3 rounded ${c.bg} border ${c.border}`} />
                            <span className="text-slate-600 font-medium">{tipo}</span>
                        </div>
                    )
                })}
            </div>

            {/* Vista semana */}
            {vista === "semana" && (
                <div className="grid grid-cols-7 gap-2 overflow-x-auto min-w-0">
                    {DIAS.map((dia, i) => {
                        const isHoy = i === HOY_DIA && semanaOffset === 0
                        const turnos = turnosPorDia[i]
                        return (
                            <div key={i} className={`rounded-xl border ${isHoy ? "border-blue-400 bg-blue-50/30" : "border-slate-200 bg-white"} overflow-hidden`}>
                                <div className={`px-3 py-2 text-center border-b ${isHoy ? "bg-blue-600 border-blue-600" : "bg-slate-50 border-slate-200"}`}>
                                    <p className={`text-[10px] font-bold uppercase ${isHoy ? "text-blue-100" : "text-slate-400"}`}>{dia.label}</p>
                                    <p className={`text-sm font-bold ${isHoy ? "text-white" : "text-slate-700"}`}>{dia.fecha}</p>
                                    {isHoy && <span className="text-[9px] bg-white/20 text-white rounded-full px-2 py-0.5 font-bold">HOY</span>}
                                </div>
                                <div className="p-2 space-y-1.5 min-h-[120px]">
                                    {turnos.length === 0
                                        ? <p className="text-[10px] text-slate-300 text-center pt-4">Sin turnos</p>
                                        : turnos.map(t => <TurnoCard key={t.id} turno={t} />)
                                    }
                                </div>
                                <div className="px-2 pb-2">
                                    <div className={`text-center text-[10px] font-bold rounded-md py-0.5 ${turnos.length > 0 ? "bg-slate-100 text-slate-500" : "text-slate-300"}`}>
                                        {turnos.length} turno{turnos.length !== 1 ? "s" : ""}
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}

            {/* Vista lista */}
            {vista === "lista" && (
                <div className="space-y-6">
                    {DIAS.map((dia, i) => {
                        const isHoy = i === HOY_DIA && semanaOffset === 0
                        const turnos = turnosPorDia[i]
                        if (turnos.length === 0) return null
                        return (
                            <div key={i}>
                                <div className="flex items-center gap-3 mb-3">
                                    <div className={`px-3 py-1 rounded-lg text-sm font-bold ${isHoy ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-700"}`}>
                                        {dia.label} {dia.fecha}
                                    </div>
                                    {isHoy && <span className="text-xs text-blue-600 font-bold">HOY</span>}
                                    <div className="flex-1 h-px bg-slate-200" />
                                    <span className="text-xs text-slate-400">{turnos.length} turno{turnos.length !== 1 ? "s" : ""}</span>
                                </div>
                                <div className="space-y-2">
                                    {turnos.map(t => {
                                        const c = TIPO_COLORS[t.tipo]
                                        return (
                                            <div key={t.id} className={`${c.bg} border ${c.border} rounded-xl p-4 flex items-center gap-4`}>
                                                <div className={`h-10 w-10 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold ${c.text} shrink-0`}>
                                                    {t.guardiaFoto}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className={`font-bold text-sm ${c.text}`}>{t.guardia}</p>
                                                    <p className={`text-xs ${c.text} opacity-80 truncate`}>{t.cliente}</p>
                                                </div>
                                                <div className={`text-right shrink-0 text-xs ${c.text}`}>
                                                    <div className="flex items-center gap-1 justify-end mb-1">
                                                        <Clock size={11} /><span className="font-bold">{t.inicio} – {t.fin}</span>
                                                    </div>
                                                    <div className="flex items-center gap-1 justify-end opacity-70">
                                                        <MapPin size={11} /><span>{t.zona.split(",")[0]}</span>
                                                    </div>
                                                </div>
                                                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold bg-white/20 ${c.text} shrink-0`}>{t.tipo}</span>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}

            {mostrarNuevo && <Modal title="Nuevo Turno" onClose={() => setMostrarNuevo(false)} size="md"><NuevoTurnoForm onClose={() => setMostrarNuevo(false)} /></Modal>}
        </div>
    )
}
