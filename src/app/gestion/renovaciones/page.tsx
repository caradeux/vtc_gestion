"use client"

import { useState } from "react"
import { History, CalendarClock, RefreshCcw, AlertTriangle, CheckCircle2 } from "lucide-react"
import { Modal, SuccessScreen, inputClass, Campo, FormFooter } from "../components/Modal"

type Renovacion = {
    id: string; cliente: string; servicio: string; expiry: string; daysLeft: number; status: "urgent" | "warning" | "normal"; monto: string
}
type RenovacionCompletada = { cliente: string; servicio: string; fecha: string; monto: string }
type RenovacionExpirada = { cliente: string; servicio: string; expiry: string; diasVencido: number; monto: string }

const POR_VENCER: Renovacion[] = [
    { id: "C-102", cliente: "Depósito Central SA", servicio: "Mantenimiento CCTV", expiry: "07 Mar 2026", daysLeft: 2, status: "urgent", monto: "$420.000" },
    { id: "C-104", cliente: "Residencial Las Heras", servicio: "Monitoreo Alarma", expiry: "10 Mar 2026", daysLeft: 5, status: "urgent", monto: "$120.000" },
    { id: "C-108", cliente: "Shopping Palermo", servicio: "Guardias 24/7", expiry: "15 Mar 2026", daysLeft: 10, status: "warning", monto: "$2.400.000" },
    { id: "C-111", cliente: "Finca Los Álamos", servicio: "Patrullaje Rural", expiry: "22 Mar 2026", daysLeft: 17, status: "warning", monto: "$560.000" },
    { id: "C-115", cliente: "Edificio Catalinas Norte", servicio: "Monitoreo Alarma", expiry: "30 Mar 2026", daysLeft: 25, status: "normal", monto: "$95.000" },
]

const VENCIDOS: RenovacionExpirada[] = [
    { cliente: "Finca Los Álamos", servicio: "Patrullaje Rural", expiry: "20 Feb 2026", diasVencido: 13, monto: "$560.000" },
    { cliente: "Logística del Sur SRL", servicio: "Alarma Perimetral", expiry: "01 Feb 2026", diasVencido: 32, monto: "$185.000" },
]

const COMPLETADOS: RenovacionCompletada[] = [
    { cliente: "Supermercado Mayorista Belgrano", servicio: "Control de Acceso", fecha: "01 Mar 2026", monto: "$840.000" },
    { cliente: "Consorcio Torres del Plata", servicio: "Monitoreo Alarma", fecha: "28 Feb 2026", monto: "$85.000" },
    { cliente: "Depósito Central SA", servicio: "CCTV Mantenimiento", fecha: "25 Feb 2026", monto: "$420.000" },
    { cliente: "Shopping Palermo", servicio: "Guardias Nocturnos", fecha: "20 Feb 2026", monto: "$1.950.000" },
]

const ingresoEnRiesgo = POR_VENCER.reduce((acc, r) => {
    const n = parseInt(r.monto.replace(/\$|\./g, ""))
    return acc + n
}, 0)

function GestionarRenovacionForm({ renovacion, onClose }: { renovacion: Renovacion, onClose: () => void }) {
    const [ok, setOk] = useState(false)
    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setOk(true)
        setTimeout(() => { setOk(false); onClose() }, 1800)
    }
    if (ok) return <SuccessScreen mensaje="Renovación registrada" submensaje={`El contrato de ${renovacion.cliente} ha sido renovado.`} />
    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="bg-slate-50 rounded-xl p-4 space-y-1">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Contrato {renovacion.id}</p>
                <p className="font-bold text-slate-900">{renovacion.cliente}</p>
                <p className="text-sm text-slate-600">{renovacion.servicio}</p>
                <p className="text-sm text-slate-500">Vence: <span className="font-semibold text-red-600">{renovacion.expiry}</span></p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Campo label="Nueva Fecha de Vencimiento" required>
                    <input required type="date" className={inputClass} />
                </Campo>
                <Campo label="Período de Renovación">
                    <select className={inputClass}>
                        <option>1 mes</option>
                        <option>3 meses</option>
                        <option>6 meses</option>
                        <option>1 año</option>
                    </select>
                </Campo>
                <Campo label="Monto de Renovación">
                    <input type="text" defaultValue={renovacion.monto.replace("$", "")} className={inputClass} />
                </Campo>
                <Campo label="Ciclo de Facturación">
                    <select className={inputClass}>
                        <option>Mensual</option>
                        <option>Trimestral</option>
                        <option>Anual</option>
                    </select>
                </Campo>
            </div>
            <Campo label="Observaciones">
                <textarea rows={3} placeholder="Notas sobre la renovación, condiciones especiales..." className={inputClass} />
            </Campo>
            <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg border border-blue-100">
                <input type="checkbox" id="notificar" defaultChecked className="rounded" />
                <label htmlFor="notificar" className="text-sm text-blue-700 font-medium">Notificar al cliente por email</label>
            </div>
            <FormFooter onClose={onClose} label="Confirmar Renovación" />
        </form>
    )
}

export default function RenovacionesPage() {
    const [activeTab, setActiveTab] = useState<"vencer" | "vencidos" | "completados">("vencer")
    const [seleccionada, setSeleccionada] = useState<Renovacion | null>(null)

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Panel de Renovaciones</h2>
                    <p className="text-slate-500">Supervisión de contratos próximos a vencer y gestión de renovaciones.</p>
                </div>
                <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center hover:bg-slate-800 transition-colors">
                    <History size={18} className="mr-2" /> Ver Historial
                </button>
            </div>

            <div className="flex space-x-1 border-b border-slate-200">
                {([
                    { key: "vencer", label: `Por Vencer (${POR_VENCER.length})` },
                    { key: "vencidos", label: `Vencidos (${VENCIDOS.length})` },
                    { key: "completados", label: `Completados este Mes (${COMPLETADOS.length})` },
                ] as const).map(({ key, label }) => (
                    <button key={key} onClick={() => setActiveTab(key)}
                        className={`px-6 py-3 text-sm font-bold transition-colors ${activeTab === key ? "text-blue-600 border-b-2 border-blue-600" : "text-slate-500 hover:text-slate-700"}`}>
                        {label}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-3 space-y-4">
                    {activeTab === "vencer" && POR_VENCER.map((r) => {
                        const isUrgent = r.status === "urgent"
                        const isWarning = r.status === "warning"
                        return (
                            <div key={r.id} className={`bg-white p-6 rounded-xl border ${isUrgent ? "border-red-200" : isWarning ? "border-amber-200" : "border-slate-200"} shadow-sm flex flex-col md:flex-row justify-between items-center gap-4 hover:shadow-md transition-shadow`}>
                                <div className="flex items-center space-x-4 w-full">
                                    <div className={`h-12 w-12 rounded-full flex items-center justify-center shrink-0 ${isUrgent ? "bg-red-50 text-red-500" : isWarning ? "bg-amber-50 text-amber-500" : "bg-slate-50 text-slate-500"}`}>
                                        {isUrgent ? <AlertTriangle size={22} /> : <CalendarClock size={22} />}
                                    </div>
                                    <div>
                                        <p className="font-mono text-[10px] text-slate-400">{r.id}</p>
                                        <h4 className="text-base font-bold text-slate-900 leading-tight">{r.cliente}</h4>
                                        <p className="text-sm text-slate-500">{r.servicio}</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-6 w-full md:w-auto justify-between md:justify-end">
                                    <div className="text-right">
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Vence en</p>
                                        <p className={`text-xl font-bold ${isUrgent ? "text-red-600" : "text-slate-900"}`}>{r.daysLeft} días</p>
                                        <p className="text-xs text-slate-500">{r.expiry}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Monto</p>
                                        <p className="text-base font-bold text-slate-900">{r.monto}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button onClick={() => setSeleccionada(r)} className="p-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-colors shadow-sm">
                                            <RefreshCcw size={18} />
                                        </button>
                                        <button onClick={() => setSeleccionada(r)} className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold shadow-sm hover:bg-blue-700 transition-colors">
                                            Gestionar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )
                    })}

                    {activeTab === "vencidos" && VENCIDOS.map((r) => (
                        <div key={r.cliente} className="bg-white p-6 rounded-xl border border-red-200 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
                            <div className="flex items-center space-x-4 w-full">
                                <div className="h-12 w-12 rounded-full bg-red-50 text-red-500 flex items-center justify-center shrink-0">
                                    <AlertTriangle size={22} />
                                </div>
                                <div>
                                    <h4 className="text-base font-bold text-slate-900">{r.cliente}</h4>
                                    <p className="text-sm text-slate-500">{r.servicio}</p>
                                    <p className="text-xs text-red-500 font-semibold">Venció el {r.expiry} · hace {r.diasVencido} días</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <p className="text-base font-bold text-slate-900">{r.monto}</p>
                                <button className="px-4 py-2 bg-red-600 text-white rounded-xl text-sm font-bold hover:bg-red-700 transition-colors">
                                    Reactivar
                                </button>
                            </div>
                        </div>
                    ))}

                    {activeTab === "completados" && COMPLETADOS.map((r) => (
                        <div key={r.cliente + r.fecha} className="bg-white p-6 rounded-xl border border-emerald-200 shadow-sm flex justify-between items-center">
                            <div className="flex items-center space-x-4">
                                <div className="h-12 w-12 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center">
                                    <CheckCircle2 size={22} />
                                </div>
                                <div>
                                    <h4 className="text-base font-bold text-slate-900">{r.cliente}</h4>
                                    <p className="text-sm text-slate-500">{r.servicio}</p>
                                    <p className="text-xs text-emerald-600 font-semibold">Renovado el {r.fecha}</p>
                                </div>
                            </div>
                            <p className="text-base font-bold text-emerald-700">{r.monto}</p>
                        </div>
                    ))}
                </div>

                <div className="lg:col-span-1">
                    <div className="bg-blue-600 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
                        <CalendarClock className="absolute -right-4 -bottom-4 text-blue-500 opacity-20" size={100} />
                        <h3 className="text-lg font-bold mb-4">Resumen de Impacto</h3>
                        <div className="space-y-4 relative z-10">
                            <div>
                                <p className="text-blue-100 text-xs uppercase font-bold tracking-wider">Ingreso en Riesgo</p>
                                <p className="text-2xl font-bold">${ingresoEnRiesgo.toLocaleString("es-AR")}</p>
                            </div>
                            <div>
                                <p className="text-blue-100 text-xs uppercase font-bold tracking-wider">Por Vencer (30d)</p>
                                <p className="text-2xl font-bold">{POR_VENCER.length} contratos</p>
                            </div>
                            <div>
                                <p className="text-blue-100 text-xs uppercase font-bold tracking-wider">Urgentes (≤7 días)</p>
                                <p className="text-2xl font-bold text-red-300">{POR_VENCER.filter(r => r.daysLeft <= 7).length} contratos</p>
                            </div>
                            <button className="w-full bg-white text-blue-600 py-2 rounded-lg text-sm font-bold mt-2 hover:bg-blue-50 transition-colors">
                                Descargar Lista
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {seleccionada && (
                <Modal title="Gestionar Renovación" onClose={() => setSeleccionada(null)} size="md">
                    <GestionarRenovacionForm renovacion={seleccionada} onClose={() => setSeleccionada(null)} />
                </Modal>
            )}
        </div>
    )
}
