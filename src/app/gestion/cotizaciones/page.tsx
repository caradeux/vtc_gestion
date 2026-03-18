"use client"

import { useState } from "react"
import { Plus, FileSearch, Send, Download, Trash2 } from "lucide-react"
import { Modal, SuccessScreen, inputClass, Campo, FormFooter } from "../components/Modal"

type LineItem = { descripcion: string; tipo: string; cantidad: number; precioUnitario: number }

type Cotizacion = {
    id: string; cliente: string; items: string; monto: string; fecha: string; status: "Borrador" | "Enviada" | "Aceptada" | "Rechazada"
}

const COTIZACIONES: Cotizacion[] = [
    { id: "PRO-2401", cliente: "Consorcio Torres del Plata", items: "Cámaras Hikvision (x8) + NVR", monto: "$850.000", fecha: "21 Feb 2026", status: "Enviada" },
    { id: "PRO-2402", cliente: "Supermercado Mayorista Belgrano", items: "Guardias Nocturnos (12 meses)", monto: "$14.200.000", fecha: "20 Feb 2026", status: "Borrador" },
    { id: "PRO-2403", cliente: "Depósito Central SA", items: "Sensores de Movimiento (x12)", monto: "$420.000", fecha: "18 Feb 2026", status: "Aceptada" },
    { id: "PRO-2404", cliente: "Shopping Palermo", items: "Sistema CCTV IP 32ch + Monitoreo", monto: "$3.200.000", fecha: "15 Feb 2026", status: "Borrador" },
    { id: "PRO-2405", cliente: "Finca Los Álamos", items: "Guardias Nocturnos + Patrullaje", monto: "$1.800.000", fecha: "10 Feb 2026", status: "Aceptada" },
    { id: "PRO-2406", cliente: "Residencial Las Heras", items: "Alarma Perimetral x4 zonas", monto: "$320.000", fecha: "05 Feb 2026", status: "Rechazada" },
]

const STATUS_COLORS: Record<string, string> = {
    "Borrador": "bg-slate-100 text-slate-500",
    "Enviada": "bg-blue-100 text-blue-700",
    "Aceptada": "bg-emerald-100 text-emerald-700",
    "Rechazada": "bg-red-100 text-red-700",
}

const TIPOS_SERVICIO = ["Cámara IP", "NVR/DVR", "Sensor Movimiento", "Alarma Perimetral", "Control Acceso", "Monitoreo Mensual", "Guardia Diurno", "Guardia Nocturno", "Patrullaje", "Mantenimiento", "Instalación", "Otro"]

const formatARS = (n: number) => n === 0 ? "$0" : "$" + n.toLocaleString("es-AR")

function NuevaCotizacionForm({ onClose }: { onClose: () => void }) {
    const [ok, setOk] = useState(false)
    const [items, setItems] = useState<LineItem[]>([
        { descripcion: "", tipo: "Cámara IP", cantidad: 1, precioUnitario: 0 }
    ])

    const subtotal = items.reduce((acc, i) => acc + i.cantidad * i.precioUnitario, 0)
    const iva = Math.round(subtotal * 0.21)
    const total = subtotal + iva

    function addItem() {
        setItems([...items, { descripcion: "", tipo: "Cámara IP", cantidad: 1, precioUnitario: 0 }])
    }
    function removeItem(idx: number) {
        if (items.length === 1) return
        setItems(items.filter((_, i) => i !== idx))
    }
    function updateItem(idx: number, field: keyof LineItem, value: string | number) {
        setItems(items.map((item, i) => i === idx ? { ...item, [field]: value } : item))
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setOk(true)
        setTimeout(() => { setOk(false); onClose() }, 1800)
    }

    if (ok) return <SuccessScreen mensaje="Propuesta creada exitosamente" submensaje="La cotización ha sido guardada como borrador." />

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                    <Campo label="Cliente" required>
                        <select required className={inputClass}>
                            <option value="">Seleccionar cliente...</option>
                            <option>Consorcio Torres del Plata</option>
                            <option>Supermercado Mayorista Belgrano</option>
                            <option>Depósito Central SA</option>
                            <option>Shopping Palermo</option>
                            <option>Finca Los Álamos</option>
                            <option>Residencial Las Heras</option>
                            <option>— Nuevo cliente —</option>
                        </select>
                    </Campo>
                </div>
                <Campo label="Fecha">
                    <input type="date" className={inputClass} defaultValue={new Date().toISOString().split("T")[0]} />
                </Campo>
                <Campo label="Validez de la oferta">
                    <select className={inputClass}>
                        <option>15 días</option>
                        <option>30 días</option>
                        <option>60 días</option>
                    </select>
                </Campo>
            </div>

            {/* Line items */}
            <div>
                <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Líneas de Cotización</p>
                    <button type="button" onClick={addItem} className="text-xs text-blue-600 font-bold flex items-center gap-1 hover:text-blue-700">
                        <Plus size={14} /> Agregar ítem
                    </button>
                </div>
                <div className="border border-slate-200 rounded-xl overflow-hidden">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-50 text-[10px] text-slate-500 font-bold uppercase">
                            <tr>
                                <th className="px-3 py-2 text-left">Descripción</th>
                                <th className="px-3 py-2 text-left">Tipo</th>
                                <th className="px-3 py-2 text-center w-16">Cant.</th>
                                <th className="px-3 py-2 text-right w-32">P. Unitario</th>
                                <th className="px-3 py-2 text-right w-28">Total</th>
                                <th className="px-3 py-2 w-8"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {items.map((item, idx) => (
                                <tr key={idx}>
                                    <td className="px-3 py-2">
                                        <input
                                            type="text"
                                            placeholder="Descripción..."
                                            value={item.descripcion}
                                            onChange={(e) => updateItem(idx, "descripcion", e.target.value)}
                                            className="w-full border-0 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400 rounded px-1 py-0.5 text-slate-900"
                                        />
                                    </td>
                                    <td className="px-3 py-2">
                                        <select
                                            value={item.tipo}
                                            onChange={(e) => updateItem(idx, "tipo", e.target.value)}
                                            className="text-xs border-0 focus:outline-none focus:ring-1 focus:ring-blue-400 rounded px-1 py-0.5 bg-transparent text-slate-600"
                                        >
                                            {TIPOS_SERVICIO.map(t => <option key={t}>{t}</option>)}
                                        </select>
                                    </td>
                                    <td className="px-3 py-2 text-center">
                                        <input
                                            type="number"
                                            min={1}
                                            value={item.cantidad}
                                            onChange={(e) => updateItem(idx, "cantidad", parseInt(e.target.value) || 1)}
                                            className="w-12 text-center border border-slate-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-400 py-0.5"
                                        />
                                    </td>
                                    <td className="px-3 py-2 text-right">
                                        <input
                                            type="number"
                                            min={0}
                                            step={1000}
                                            value={item.precioUnitario}
                                            onChange={(e) => updateItem(idx, "precioUnitario", parseInt(e.target.value) || 0)}
                                            className="w-28 text-right border border-slate-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-400 py-0.5 px-2"
                                        />
                                    </td>
                                    <td className="px-3 py-2 text-right text-sm font-semibold text-slate-900 whitespace-nowrap">
                                        {formatARS(item.cantidad * item.precioUnitario)}
                                    </td>
                                    <td className="px-3 py-2 text-center">
                                        <button type="button" onClick={() => removeItem(idx)} disabled={items.length === 1}
                                            className="text-slate-300 hover:text-red-500 transition-colors disabled:opacity-30">
                                            <Trash2 size={14} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="bg-slate-50 px-4 py-3 space-y-1 text-sm border-t border-slate-200">
                        <div className="flex justify-between text-slate-600">
                            <span>Subtotal neto</span><span>{formatARS(subtotal)}</span>
                        </div>
                        <div className="flex justify-between text-slate-600">
                            <span>IVA (21%)</span><span>{formatARS(iva)}</span>
                        </div>
                        <div className="flex justify-between font-bold text-slate-900 text-base border-t border-slate-200 pt-1 mt-1">
                            <span>Total</span><span>{formatARS(total)}</span>
                        </div>
                    </div>
                </div>
            </div>

            <Campo label="Notas / Condiciones">
                <textarea rows={2} placeholder="Condiciones de pago, garantías, observaciones..." className={inputClass} />
            </Campo>

            <div className="flex gap-3 pt-2">
                <button type="button" onClick={onClose} className="flex-1 border border-slate-200 text-slate-600 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">Cancelar</button>
                <button type="submit" className="flex-1 bg-slate-700 text-white py-2.5 rounded-lg text-sm font-bold hover:bg-slate-800 transition-colors">Guardar Borrador</button>
                <button type="submit" className="flex-1 bg-blue-600 text-white py-2.5 rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors">Crear y Enviar</button>
            </div>
        </form>
    )
}

function DetalleCotizacion({ cotizacion, onClose }: { cotizacion: Cotizacion, onClose: () => void }) {
    const [status, setStatus] = useState(cotizacion.status)
    return (
        <div className="space-y-5">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{cotizacion.id}</p>
                    <h3 className="text-xl font-bold text-slate-900">{cotizacion.cliente}</h3>
                    <p className="text-sm text-slate-500 mt-0.5">Emitida el {cotizacion.fecha}</p>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full font-bold uppercase ${STATUS_COLORS[status]}`}>{status}</span>
            </div>

            <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-slate-50 text-[10px] text-slate-500 font-bold uppercase">
                        <tr>
                            <th className="px-4 py-3 text-left">Servicio / Producto</th>
                            <th className="px-4 py-3 text-center">Cant.</th>
                            <th className="px-4 py-3 text-right">P. Unit.</th>
                            <th className="px-4 py-3 text-right">Total</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        <tr>
                            <td className="px-4 py-3 font-medium text-slate-900">{cotizacion.items}</td>
                            <td className="px-4 py-3 text-center text-slate-600">1</td>
                            <td className="px-4 py-3 text-right text-slate-600">{cotizacion.monto}</td>
                            <td className="px-4 py-3 text-right font-bold text-slate-900">{cotizacion.monto}</td>
                        </tr>
                    </tbody>
                </table>
                <div className="bg-slate-50 px-4 py-3 text-sm border-t border-slate-200 flex justify-between font-bold text-slate-900">
                    <span>Total (IVA incluido)</span>
                    <span>{cotizacion.monto}</span>
                </div>
            </div>

            <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Cambiar Estado</p>
                <div className="flex gap-2 flex-wrap">
                    {(["Borrador", "Enviada", "Aceptada", "Rechazada"] as const).map(s => (
                        <button key={s} onClick={() => setStatus(s)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${status === s ? STATUS_COLORS[s] + " ring-2 ring-offset-1 ring-blue-400" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}>
                            {s}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex gap-3">
                <button className="flex-1 flex items-center justify-center gap-2 border border-slate-200 text-slate-700 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                    <Download size={16} /> Descargar PDF
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-2.5 rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors">
                    <Send size={16} /> Enviar al Cliente
                </button>
            </div>
        </div>
    )
}

export default function CotizacionesPage() {
    const [filtroStatus, setFiltroStatus] = useState<string | null>(null)
    const [mostrarNueva, setMostrarNueva] = useState(false)
    const [seleccionada, setSeleccionada] = useState<Cotizacion | null>(null)

    const filtradas = filtroStatus
        ? COTIZACIONES.filter(c => c.status === filtroStatus)
        : COTIZACIONES

    const counts = {
        Borrador: COTIZACIONES.filter(c => c.status === "Borrador").length,
        Enviada: COTIZACIONES.filter(c => c.status === "Enviada").length,
        Aceptada: COTIZACIONES.filter(c => c.status === "Aceptada").length,
        Rechazada: COTIZACIONES.filter(c => c.status === "Rechazada").length,
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Cotizaciones Técnicas</h2>
                    <p className="text-slate-500">Generación de propuestas para servicios de seguridad y equipamiento.</p>
                </div>
                <button onClick={() => setMostrarNueva(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center hover:bg-blue-700 transition-colors">
                    <Plus size={18} className="mr-2" /> Nueva Propuesta
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {([
                    { label: "Borradores", key: "Borrador", color: "bg-slate-100 text-slate-700 hover:bg-slate-200" },
                    { label: "Enviadas", key: "Enviada", color: "bg-blue-50 text-blue-700 hover:bg-blue-100" },
                    { label: "Aceptadas", key: "Aceptada", color: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100" },
                    { label: "Rechazadas", key: "Rechazada", color: "bg-red-50 text-red-700 hover:bg-red-100" },
                ] as const).map(({ label, key, color }) => (
                    <button
                        key={key}
                        onClick={() => setFiltroStatus(filtroStatus === key ? null : key)}
                        className={`${color} p-4 rounded-xl flex justify-between items-center font-bold transition-colors ${filtroStatus === key ? "ring-2 ring-blue-500 ring-offset-1" : ""}`}
                    >
                        <span>{label}</span>
                        <span className="text-2xl">{counts[key]}</span>
                    </button>
                ))}
            </div>

            {filtroStatus && (
                <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-600">Filtrando por: <strong>{filtroStatus}</strong></span>
                    <button onClick={() => setFiltroStatus(null)} className="text-xs text-blue-600 hover:underline">Mostrar todas</button>
                </div>
            )}

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden text-sm">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-400 font-bold uppercase text-[10px] tracking-wider">
                        <tr>
                            <th className="px-6 py-4">ID / Cliente</th>
                            <th className="px-6 py-4">Servicios Incluidos</th>
                            <th className="px-6 py-4">Monto Estimado</th>
                            <th className="px-6 py-4">Fecha</th>
                            <th className="px-6 py-4">Estado</th>
                            <th className="px-6 py-4 text-right">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {filtradas.map(c => (
                            <tr key={c.id} className="hover:bg-slate-50/50 transition-colors cursor-pointer" onClick={() => setSeleccionada(c)}>
                                <td className="px-6 py-4">
                                    <p className="font-bold text-slate-900">{c.id}</p>
                                    <p className="text-slate-500">{c.cliente}</p>
                                </td>
                                <td className="px-6 py-4 text-slate-600 max-w-xs truncate">{c.items}</td>
                                <td className="px-6 py-4 font-semibold text-slate-900">{c.monto}</td>
                                <td className="px-6 py-4 text-slate-500">{c.fecha}</td>
                                <td className="px-6 py-4">
                                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${STATUS_COLORS[c.status]}`}>{c.status}</span>
                                </td>
                                <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                                    <div className="flex justify-end space-x-1">
                                        <button onClick={() => setSeleccionada(c)} className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg"><FileSearch size={16} /></button>
                                        <button className="p-1.5 text-slate-400 hover:text-blue-600 rounded-lg"><Send size={16} /></button>
                                        <button className="p-1.5 text-slate-400 hover:text-slate-900 rounded-lg"><Download size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {mostrarNueva && (
                <Modal title="Nueva Propuesta Técnica" onClose={() => setMostrarNueva(false)} size="xl">
                    <NuevaCotizacionForm onClose={() => setMostrarNueva(false)} />
                </Modal>
            )}
            {seleccionada && (
                <Modal title="Detalle de Cotización" onClose={() => setSeleccionada(null)} size="lg">
                    <DetalleCotizacion cotizacion={seleccionada} onClose={() => setSeleccionada(null)} />
                </Modal>
            )}
        </div>
    )
}
