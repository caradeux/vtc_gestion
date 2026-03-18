"use client"

import { useState } from "react"
import { Shield, Settings, Plus, ArrowRightLeft, Eye } from "lucide-react"
import { Modal, SuccessScreen, inputClass, Campo, FormFooter } from "../components/Modal"

type Contrato = {
    id: string; cliente: string; tipo: string; inicio: string; renovacion: string; ciclo: string; monto: string; status: "Activo" | "Por Vencer" | "Expirado"
}

const CONTRATOS: Contrato[] = [
    { id: "C-101", cliente: "Consorcio Torres del Plata", tipo: "Monitoreo Alarma", inicio: "01/01/2025", renovacion: "01/01/2026", ciclo: "Mensual", monto: "$85.000/mes", status: "Activo" },
    { id: "C-102", cliente: "Depósito Central SA", tipo: "Mantenimiento CCTV", inicio: "15/02/2025", renovacion: "15/05/2026", ciclo: "Trimestral", monto: "$420.000/trim", status: "Por Vencer" },
    { id: "C-103", cliente: "Shopping Palermo", tipo: "Guardias 24/7", inicio: "10/12/2024", renovacion: "10/12/2026", ciclo: "Mensual", monto: "$2.400.000/mes", status: "Activo" },
    { id: "C-104", cliente: "Finca Los Álamos", tipo: "Patrullaje Rural", inicio: "20/01/2025", renovacion: "20/02/2026", ciclo: "Mensual", monto: "$560.000/mes", status: "Expirado" },
    { id: "C-105", cliente: "Residencial Las Heras", tipo: "Monitoreo Alarma", inicio: "05/03/2025", renovacion: "05/03/2026", ciclo: "Mensual", monto: "$120.000/mes", status: "Activo" },
    { id: "C-106", cliente: "Supermercado Mayorista Belgrano", tipo: "Guardias 24/7", inicio: "01/06/2024", renovacion: "01/06/2026", ciclo: "Anual", monto: "$28.400.000/año", status: "Activo" },
]

const STATUS_COLORS: Record<string, string> = {
    "Activo": "bg-emerald-100 text-emerald-700",
    "Por Vencer": "bg-amber-100 text-amber-700",
    "Expirado": "bg-red-100 text-red-700",
}

function NuevoContratoForm({ onClose }: { onClose: () => void }) {
    const [ok, setOk] = useState(false)
    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setOk(true)
        setTimeout(() => { setOk(false); onClose() }, 1800)
    }
    if (ok) return <SuccessScreen mensaje="Contrato creado exitosamente" submensaje="El servicio ha sido vinculado al cliente." />
    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                    <Campo label="Cliente" required>
                        <select required className={inputClass}>
                            <option value="">Seleccionar cliente...</option>
                            <option>Consorcio Torres del Plata</option>
                            <option>Depósito Central SA</option>
                            <option>Shopping Palermo</option>
                            <option>Finca Los Álamos</option>
                            <option>Residencial Las Heras</option>
                            <option>Supermercado Mayorista Belgrano</option>
                        </select>
                    </Campo>
                </div>
                <div className="md:col-span-2">
                    <Campo label="Tipo de Servicio" required>
                        <select required className={inputClass}>
                            <option value="">Seleccionar servicio...</option>
                            <option>Monitoreo Alarma</option>
                            <option>Mantenimiento CCTV</option>
                            <option>Guardias 24/7</option>
                            <option>Guardias Diurnos</option>
                            <option>Patrullaje Móvil</option>
                            <option>Patrullaje Rural</option>
                            <option>Control de Acceso</option>
                            <option>Alarma Perimetral</option>
                            <option>Monitoreo Central</option>
                        </select>
                    </Campo>
                </div>
                <Campo label="Fecha de Inicio" required>
                    <input required type="date" className={inputClass} />
                </Campo>
                <Campo label="Fecha de Renovación" required>
                    <input required type="date" className={inputClass} />
                </Campo>
                <Campo label="Ciclo de Facturación">
                    <select className={inputClass}>
                        <option>Mensual</option>
                        <option>Trimestral</option>
                        <option>Semestral</option>
                        <option>Anual</option>
                    </select>
                </Campo>
                <Campo label="Monto del Contrato">
                    <input type="number" placeholder="0" min={0} step={1000} className={inputClass} />
                </Campo>
                <div className="md:col-span-2">
                    <Campo label="Notas del contrato">
                        <textarea rows={3} placeholder="Condiciones especiales, equipos incluidos, observaciones..." className={inputClass} />
                    </Campo>
                </div>
            </div>
            <FormFooter onClose={onClose} label="Crear Contrato" />
        </form>
    )
}

function DetalleContrato({ contrato, onClose }: { contrato: Contrato, onClose: () => void }) {
    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{contrato.id}</p>
                    <h3 className="text-xl font-bold text-slate-900 mt-0.5">{contrato.cliente}</h3>
                </div>
                <span className={`text-xs px-3 py-1.5 rounded-full font-bold uppercase ${STATUS_COLORS[contrato.status]}`}>{contrato.status}</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
                {[
                    { label: "Tipo de Servicio", value: contrato.tipo },
                    { label: "Ciclo de Facturación", value: contrato.ciclo },
                    { label: "Fecha de Inicio", value: contrato.inicio },
                    { label: "Fecha de Renovación", value: contrato.renovacion },
                    { label: "Monto", value: contrato.monto },
                    { label: "Estado", value: contrato.status },
                ].map(({ label, value }) => (
                    <div key={label} className="bg-slate-50 rounded-lg p-3">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">{label}</p>
                        <p className="text-sm font-semibold text-slate-900">{value}</p>
                    </div>
                ))}
            </div>
            <div className="flex gap-3">
                <button className="flex-1 bg-blue-600 text-white py-2.5 rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors">
                    Gestionar Renovación
                </button>
                <button className="flex-1 border border-slate-200 text-slate-700 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                    Editar Contrato
                </button>
            </div>
        </div>
    )
}

export default function ServiciosPage() {
    const [mostrarNuevo, setMostrarNuevo] = useState(false)
    const [seleccionado, setSeleccionado] = useState<Contrato | null>(null)

    const totales = {
        "Monitoreo Alarma": CONTRATOS.filter(c => c.tipo === "Monitoreo Alarma").length,
        "Mantenimiento CCTV": CONTRATOS.filter(c => c.tipo === "Mantenimiento CCTV").length,
        "Guardias 24/7": CONTRATOS.filter(c => c.tipo === "Guardias 24/7").length,
    }
    const porVencer = {
        "Monitoreo Alarma": CONTRATOS.filter(c => c.tipo === "Monitoreo Alarma" && c.status === "Por Vencer").length,
        "Mantenimiento CCTV": CONTRATOS.filter(c => c.tipo === "Mantenimiento CCTV" && c.status === "Por Vencer").length,
        "Guardias 24/7": CONTRATOS.filter(c => c.tipo === "Guardias 24/7" && c.status === "Por Vencer").length,
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Servicios y Contratos</h2>
                    <p className="text-slate-500">Administración de servicios activos por cliente.</p>
                </div>
                <div className="flex gap-2">
                    <button className="bg-white text-slate-700 border border-slate-200 px-4 py-2 rounded-lg text-sm font-medium flex items-center hover:bg-slate-50 transition-colors">
                        <ArrowRightLeft size={18} className="mr-2" /> Vincular Existente
                    </button>
                    <button onClick={() => setMostrarNuevo(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center hover:bg-blue-700 transition-colors">
                        <Plus size={18} className="mr-2" /> Nuevo Contrato
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
                    <div className="h-12 w-12 bg-blue-50 rounded-lg flex items-center justify-center"><Shield className="text-blue-500" size={22} /></div>
                    <div>
                        <h3 className="text-sm font-semibold text-slate-900">Monitoreo Alarma</h3>
                        <p className="text-2xl font-bold text-slate-900">{totales["Monitoreo Alarma"]}</p>
                        {porVencer["Monitoreo Alarma"] > 0 && <p className="text-xs text-amber-600 font-medium">{porVencer["Monitoreo Alarma"]} por vencer</p>}
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
                    <div className="h-12 w-12 bg-slate-100 rounded-lg flex items-center justify-center"><Settings className="text-slate-500" size={22} /></div>
                    <div>
                        <h3 className="text-sm font-semibold text-slate-900">Mantenimiento CCTV</h3>
                        <p className="text-2xl font-bold text-slate-900">{totales["Mantenimiento CCTV"]}</p>
                        {porVencer["Mantenimiento CCTV"] > 0 && <p className="text-xs text-amber-600 font-medium">{porVencer["Mantenimiento CCTV"]} por vencer</p>}
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
                    <div className="h-12 w-12 bg-amber-50 rounded-lg flex items-center justify-center"><Shield className="text-amber-500" size={22} /></div>
                    <div>
                        <h3 className="text-sm font-semibold text-slate-900">Guardias 24/7</h3>
                        <p className="text-2xl font-bold text-slate-900">{totales["Guardias 24/7"]}</p>
                        {porVencer["Guardias 24/7"] > 0 && <p className="text-xs text-amber-600 font-medium">{porVencer["Guardias 24/7"]} por vencer</p>}
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <span className="text-sm font-bold text-slate-700 uppercase tracking-tight">Todos los Contratos</span>
                    <span className="text-xs text-slate-400">{CONTRATOS.length} registros</span>
                </div>
                <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                        <tr>
                            <th className="px-6 py-3">ID</th>
                            <th className="px-6 py-3">Cliente</th>
                            <th className="px-6 py-3">Tipo de Servicio</th>
                            <th className="px-6 py-3">Inicio</th>
                            <th className="px-6 py-3">Renovación</th>
                            <th className="px-6 py-3">Monto</th>
                            <th className="px-6 py-3">Estado</th>
                            <th className="px-6 py-3 text-right">Ver</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 text-sm">
                        {CONTRATOS.map(c => (
                            <tr key={c.id} className="hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => setSeleccionado(c)}>
                                <td className="px-6 py-4 font-mono text-xs text-slate-400">{c.id}</td>
                                <td className="px-6 py-4 font-medium text-slate-900">{c.cliente}</td>
                                <td className="px-6 py-4 text-slate-600">{c.tipo}</td>
                                <td className="px-6 py-4 text-slate-500">{c.inicio}</td>
                                <td className="px-6 py-4 font-semibold text-slate-900">{c.renovacion}</td>
                                <td className="px-6 py-4 text-slate-700 font-medium">{c.monto}</td>
                                <td className="px-6 py-4">
                                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${STATUS_COLORS[c.status]}`}>{c.status}</span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button onClick={(e) => { e.stopPropagation(); setSeleccionado(c) }} className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                                        <Eye size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {mostrarNuevo && (
                <Modal title="Nuevo Contrato de Servicio" onClose={() => setMostrarNuevo(false)} size="lg">
                    <NuevoContratoForm onClose={() => setMostrarNuevo(false)} />
                </Modal>
            )}
            {seleccionado && (
                <Modal title="Detalle del Contrato" onClose={() => setSeleccionado(null)} size="md">
                    <DetalleContrato contrato={seleccionado} onClose={() => setSeleccionado(null)} />
                </Modal>
            )}
        </div>
    )
}
