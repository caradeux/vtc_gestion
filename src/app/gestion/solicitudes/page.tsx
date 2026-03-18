"use client"

import { useState } from "react"
import { BadgeCheck, UserCheck, Trash2, MessageSquare, Phone, MapPin, Tag, Shield, ChevronDown } from "lucide-react"
import { Modal, SuccessScreen, inputClass, Campo, FormFooter } from "../components/Modal"

type EstadoSolicitud = "Nueva" | "Contactado" | "Cotizado" | "Convertido" | "Perdido"

type Solicitud = {
    id: string; nombre: string; phone: string; zone: string; segment: string
    service: string; message: string; time: string; status: EstadoSolicitud
}

const STATUS_COLORS: Record<EstadoSolicitud, string> = {
    "Nueva": "bg-blue-100 text-blue-700",
    "Contactado": "bg-violet-100 text-violet-700",
    "Cotizado": "bg-amber-100 text-amber-700",
    "Convertido": "bg-emerald-100 text-emerald-700",
    "Perdido": "bg-slate-100 text-slate-500",
}

const SOLICITUDES_INIT: Solicitud[] = [
    { id: "S-001", nombre: "Juan Pérez", phone: "+54 11 5678-4321", zone: "Caballito, CABA", segment: "Hogar", service: "Monitoreo Alarma", message: "Quisiera una cotización para mi casa, me interesa el kit de 4 sensores con cámara exterior.", time: "Hace 10 min", status: "Nueva" },
    { id: "S-002", nombre: "María José Romero", phone: "+54 11 4234-5678", zone: "Palermo, CABA", segment: "Retail", service: "CCTV", message: "Necesito cámaras para mi local comercial en el shopping. Me interesa el sistema con monitoreo remoto.", time: "Hace 2 horas", status: "Contactado" },
    { id: "S-003", nombre: "Carlos Gutiérrez", phone: "+54 11 4988-7766", zone: "Zona Norte GBA", segment: "Industria", service: "Guardias", message: "Cotización para control de acceso en galpón de 2.000 m2 con 2 entradas y sector de carga.", time: "Ayer", status: "Cotizado" },
    { id: "S-004", nombre: "Andrés Soria", phone: "+54 351 544-3322", zone: "Córdoba Capital", segment: "Hogar", service: "Alarma Perimetral", message: "Tengo una casa de dos plantas y quiero sistema de alarma completo con sensores en todas las ventanas.", time: "Hace 3 días", status: "Nueva" },
]

function ConvertirForm({ solicitud, onClose }: { solicitud: Solicitud, onClose: () => void }) {
    const [ok, setOk] = useState(false)
    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setOk(true)
        setTimeout(() => { setOk(false); onClose() }, 1800)
    }
    if (ok) return <SuccessScreen mensaje="Cliente convertido exitosamente" submensaje={`${solicitud.nombre} ha sido creado como cliente en el sistema.`} />
    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-blue-700">
                Se creará un nuevo cliente a partir de los datos de la solicitud {solicitud.id}.
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                    <Campo label="Nombre del Cliente" required>
                        <input required type="text" defaultValue={solicitud.nombre} className={inputClass} />
                    </Campo>
                </div>
                <Campo label="Teléfono">
                    <input type="tel" defaultValue={solicitud.phone} className={inputClass} />
                </Campo>
                <Campo label="Segmento">
                    <select className={inputClass} defaultValue={solicitud.segment}>
                        <option>Hogar</option>
                        <option>Retail</option>
                        <option>Industria</option>
                        <option>Agro / Rural</option>
                    </select>
                </Campo>
                <Campo label="Zona / Sector">
                    <input type="text" defaultValue={solicitud.zone} className={inputClass} />
                </Campo>
                <Campo label="Nivel de Riesgo">
                    <select className={inputClass}>
                        <option>Bajo</option>
                        <option>Medio</option>
                        <option>Alto</option>
                    </select>
                </Campo>
                <div className="md:col-span-2">
                    <Campo label="Email">
                        <input type="email" placeholder="email@ejemplo.com.ar" className={inputClass} />
                    </Campo>
                </div>
                <div className="md:col-span-2">
                    <Campo label="Servicio de Interés">
                        <input type="text" defaultValue={solicitud.service} className={inputClass} />
                    </Campo>
                </div>
            </div>
            <FormFooter onClose={onClose} label="Convertir a Cliente" />
        </form>
    )
}

function DetalleSolicitud({ solicitud, onClose, onConvertir }: { solicitud: Solicitud, onClose: () => void, onConvertir: () => void }) {
    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{solicitud.id} · {solicitud.time}</p>
                    <h3 className="text-xl font-bold text-slate-900 mt-0.5">{solicitud.nombre}</h3>
                </div>
                <span className={`text-xs px-3 py-1.5 rounded-full font-bold uppercase ${STATUS_COLORS[solicitud.status]}`}>{solicitud.status}</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
                {[
                    { icon: <Phone size={14} />, label: "Teléfono", value: solicitud.phone },
                    { icon: <MapPin size={14} />, label: "Zona", value: solicitud.zone },
                    { icon: <Tag size={14} />, label: "Segmento", value: solicitud.segment },
                    { icon: <Shield size={14} />, label: "Interés", value: solicitud.service },
                ].map(({ icon, label, value }) => (
                    <div key={label} className="flex items-start gap-2 bg-slate-50 rounded-lg p-3">
                        <span className="text-slate-400 mt-0.5 shrink-0">{icon}</span>
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase">{label}</p>
                            <p className="text-sm font-medium text-slate-900">{value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-slate-50 rounded-xl p-4 border-l-4 border-blue-400">
                <p className="text-xs font-bold text-slate-400 uppercase mb-2">Mensaje del cliente</p>
                <p className="text-sm text-slate-700 leading-relaxed">"{solicitud.message}"</p>
            </div>

            <div className="flex flex-col gap-2">
                <button onClick={onConvertir} className="w-full py-3 bg-slate-900 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors">
                    <UserCheck size={18} /> Convertir a Cliente
                </button>
                <div className="grid grid-cols-2 gap-2">
                    <button className="py-2.5 border border-slate-200 text-slate-700 rounded-xl text-sm font-medium flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors">
                        <MessageSquare size={16} /> Contactar
                    </button>
                    <button className="py-2.5 border border-slate-200 text-slate-700 rounded-xl text-sm font-medium flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors">
                        Crear Cotización
                    </button>
                </div>
            </div>
        </div>
    )
}

function InfoBox({ label, value }: { label: string, value: string }) {
    return (
        <div>
            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">{label}</p>
            <p className="text-sm font-medium text-slate-700">{value}</p>
        </div>
    )
}

export default function SolicitudesPage() {
    const [solicitudes, setSolicitudes] = useState<Solicitud[]>(SOLICITUDES_INIT)
    const [seleccionada, setSeleccionada] = useState<Solicitud | null>(null)
    const [mostrarConvertir, setMostrarConvertir] = useState(false)
    const [filtro, setFiltro] = useState<EstadoSolicitud | "Todas">("Todas")

    function cambiarEstado(id: string, nuevoEstado: EstadoSolicitud) {
        setSolicitudes(prev => prev.map(s => s.id === id ? { ...s, status: nuevoEstado } : s))
    }

    const filtradas = filtro === "Todas" ? solicitudes : solicitudes.filter(s => s.status === filtro)
    const nuevas = solicitudes.filter(s => s.status === "Nueva").length

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Solicitudes Web</h2>
                    <p className="text-slate-500">Nuevas consultas recibidas desde el sitio público de VTC Seguridad.</p>
                </div>
                <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-lg text-sm font-bold flex items-center border border-emerald-100">
                    <BadgeCheck size={18} className="mr-2" />
                    {nuevas} nuevas sin atender
                </div>
            </div>

            {/* Filtros de estado */}
            <div className="flex gap-2 flex-wrap">
                {(["Todas", "Nueva", "Contactado", "Cotizado", "Convertido", "Perdido"] as const).map(s => (
                    <button key={s} onClick={() => setFiltro(s)}
                        className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${filtro === s
                            ? "bg-slate-900 text-white"
                            : s === "Todas" ? "bg-slate-100 text-slate-600 hover:bg-slate-200" : STATUS_COLORS[s as EstadoSolicitud] + " hover:opacity-80"
                            }`}>
                        {s}
                    </button>
                ))}
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="divide-y divide-slate-100">
                    {filtradas.length === 0 && (
                        <p className="px-6 py-12 text-center text-slate-400 text-sm">No hay solicitudes con ese estado.</p>
                    )}
                    {filtradas.map((s) => (
                        <div key={s.id} className={`p-6 flex flex-col md:flex-row gap-6 hover:bg-slate-50/50 transition-colors ${s.status === "Nueva" ? "bg-blue-50/30" : ""}`}>
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-3">
                                    <h4 className="text-base font-bold text-slate-900">{s.nombre}</h4>
                                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${STATUS_COLORS[s.status]}`}>{s.status}</span>
                                    <span className="text-xs text-slate-400">{s.time}</span>
                                    <span className="text-xs font-mono text-slate-300">{s.id}</span>
                                </div>
                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                                    <InfoBox label="Teléfono" value={s.phone} />
                                    <InfoBox label="Zona" value={s.zone} />
                                    <InfoBox label="Segmento" value={s.segment} />
                                    <InfoBox label="Interés" value={s.service} />
                                </div>
                                <p className="text-sm text-slate-600 bg-white p-3 rounded-lg border border-slate-100 line-clamp-2">
                                    "{s.message}"
                                </p>
                            </div>

                            <div className="flex md:flex-col gap-2 shrink-0">
                                <button
                                    onClick={() => { setSeleccionada(s); }}
                                    className="flex-1 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-bold flex items-center justify-center hover:bg-slate-800 transition-colors"
                                >
                                    <UserCheck size={16} className="mr-2" /> Ver Detalle
                                </button>
                                <div className="relative group">
                                    <button className="flex-1 w-full px-4 py-2 bg-white text-slate-700 border border-slate-200 rounded-lg text-sm font-medium flex items-center justify-center hover:bg-slate-50 transition-colors gap-1">
                                        Estado <ChevronDown size={14} />
                                    </button>
                                    <div className="hidden group-hover:block absolute right-0 top-full mt-1 bg-white border border-slate-200 rounded-xl shadow-lg z-10 min-w-[140px] overflow-hidden">
                                        {(["Nueva", "Contactado", "Cotizado", "Convertido", "Perdido"] as const).map(estado => (
                                            <button key={estado} onClick={() => cambiarEstado(s.id, estado)}
                                                className={`w-full text-left px-4 py-2.5 text-xs font-bold hover:bg-slate-50 transition-colors ${s.status === estado ? "text-blue-600" : "text-slate-700"}`}>
                                                {estado}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <button onClick={() => setSolicitudes(prev => prev.filter(x => x.id !== s.id))} className="p-2 text-slate-300 hover:text-red-500 rounded-lg transition-colors">
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {seleccionada && !mostrarConvertir && (
                <Modal title={`Solicitud — ${seleccionada.nombre}`} onClose={() => setSeleccionada(null)} size="lg">
                    <DetalleSolicitud
                        solicitud={seleccionada}
                        onClose={() => setSeleccionada(null)}
                        onConvertir={() => setMostrarConvertir(true)}
                    />
                </Modal>
            )}
            {seleccionada && mostrarConvertir && (
                <Modal title="Convertir a Cliente" onClose={() => { setMostrarConvertir(false); setSeleccionada(null) }} size="lg">
                    <ConvertirForm solicitud={seleccionada} onClose={() => { setMostrarConvertir(false); setSeleccionada(null) }} />
                </Modal>
            )}
        </div>
    )
}
