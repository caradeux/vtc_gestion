"use client"

import { useState } from "react"
import { Search, Plus, ChevronRight, Phone, Mail, MapPin } from "lucide-react"
import { Modal, SuccessScreen, inputClass, Campo, FormFooter } from "../components/Modal"

const CLIENTES = [
    { id: "1", nombre: "Consorcio Torres del Plata", email: "contacto@torresdelplata.com.ar", segmento: "Hogar", zona: "Palermo, CABA", riesgo: "Bajo", servicios: 2, telefono: "+54 11 4567-8901", direccion: "Av. Santa Fe 3456, Palermo, CABA" },
    { id: "2", nombre: "Depósito Central SA", email: "gerencia@depositocentral.com.ar", segmento: "Industria", zona: "Zona Norte GBA", riesgo: "Medio", servicios: 4, telefono: "+54 11 4765-4321", direccion: "Ruta Panamericana Km 32, Tigre, Bs. As." },
    { id: "3", nombre: "Shopping Palermo", email: "administracion@shoppingpalermo.com.ar", segmento: "Retail", zona: "CABA", riesgo: "Alto", servicios: 5, telefono: "+54 11 5988-7766", direccion: "Av. Córdoba 5678, Palermo, CABA" },
    { id: "4", nombre: "Finca Los Álamos", email: "operaciones@fincalosalamos.com.ar", segmento: "Agro", zona: "Mendoza", riesgo: "Bajo", servicios: 3, telefono: "+54 261 423-5678", direccion: "Ruta Provincial 15 Km 8, Luján de Cuyo, Mendoza" },
    { id: "5", nombre: "Residencial Las Heras", email: "admin@lasheras.com.ar", segmento: "Hogar", zona: "Zona Sur GBA", riesgo: "Bajo", servicios: 1, telefono: "+54 11 4234-7890", direccion: "Av. Las Heras 890, Lomas de Zamora, Bs. As." },
    { id: "6", nombre: "Supermercado Mayorista Belgrano", email: "seguridad@mayoristabelgrano.com.ar", segmento: "Retail", zona: "Belgrano, CABA", riesgo: "Alto", servicios: 6, telefono: "+54 11 4867-8901", direccion: "Av. Cabildo 1200, Belgrano, CABA" },
]

type Cliente = typeof CLIENTES[0]

const SERVICIOS_POR_CLIENTE: Record<string, { tipo: string, estado: string, vencimiento: string }[]> = {
    "1": [{ tipo: "Monitoreo Alarma", estado: "Activo", vencimiento: "01 Ene 2027" }, { tipo: "Mantenimiento CCTV", estado: "Por Vencer", vencimiento: "15 Mar 2026" }],
    "2": [{ tipo: "Mantenimiento CCTV", estado: "Por Vencer", vencimiento: "07 Mar 2026" }, { tipo: "Control de Acceso", estado: "Activo", vencimiento: "01 Jun 2026" }, { tipo: "Monitoreo Alarma", estado: "Activo", vencimiento: "01 Ago 2026" }, { tipo: "Patrullaje Móvil", estado: "Activo", vencimiento: "01 Oct 2026" }],
    "3": [{ tipo: "Guardias 24/7", estado: "Activo", vencimiento: "15 Mar 2026" }, { tipo: "CCTV IP", estado: "Activo", vencimiento: "01 Jul 2026" }, { tipo: "Monitoreo Central", estado: "Activo", vencimiento: "01 Dic 2026" }, { tipo: "Control Acceso", estado: "Activo", vencimiento: "01 Dic 2026" }, { tipo: "Alarma Perimetral", estado: "Expirado", vencimiento: "01 Ene 2026" }],
    "4": [{ tipo: "Patrullaje Rural", estado: "Activo", vencimiento: "20 Jun 2026" }, { tipo: "Monitoreo Alarma", estado: "Activo", vencimiento: "01 Sep 2026" }, { tipo: "Guardias Nocturnos", estado: "Activo", vencimiento: "01 Dic 2026" }],
    "5": [{ tipo: "Monitoreo Alarma", estado: "Activo", vencimiento: "05 Mar 2027" }],
    "6": [{ tipo: "Guardias 24/7", estado: "Activo", vencimiento: "01 Jun 2026" }, { tipo: "CCTV 32 canales", estado: "Activo", vencimiento: "01 Sep 2026" }, { tipo: "Control Acceso", estado: "Activo", vencimiento: "01 Sep 2026" }, { tipo: "Monitoreo Central", estado: "Activo", vencimiento: "01 Dic 2026" }, { tipo: "Alarma Perimetral", estado: "Activo", vencimiento: "01 Dic 2026" }, { tipo: "Patrullaje Móvil", estado: "Por Vencer", vencimiento: "10 Mar 2026" }],
}

function RiesgoBadge({ riesgo }: { riesgo: string }) {
    const colors: Record<string, string> = {
        "Bajo": "bg-emerald-100 text-emerald-700",
        "Medio": "bg-amber-100 text-amber-700",
        "Alto": "bg-red-100 text-red-700",
    }
    return <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${colors[riesgo] ?? "bg-slate-100 text-slate-600"}`}>{riesgo}</span>
}

function EstadoBadge({ estado }: { estado: string }) {
    const colors: Record<string, string> = {
        "Activo": "bg-emerald-100 text-emerald-700",
        "Por Vencer": "bg-amber-100 text-amber-700",
        "Expirado": "bg-red-100 text-red-700",
    }
    return <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${colors[estado] ?? "bg-slate-100 text-slate-600"}`}>{estado}</span>
}

function NuevoClienteForm({ onClose }: { onClose: () => void }) {
    const [ok, setOk] = useState(false)
    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setOk(true)
        setTimeout(() => { setOk(false); onClose() }, 1800)
    }
    if (ok) return <SuccessScreen mensaje="Cliente creado exitosamente" submensaje="El cliente ha sido registrado en el sistema." />
    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                    <Campo label="Nombre del Cliente" required>
                        <input required type="text" placeholder="Ej: Residencial Los Olivos" className={inputClass} />
                    </Campo>
                </div>
                <Campo label="Tipo de Segmento" required>
                    <select required className={inputClass}>
                        <option value="">Seleccionar...</option>
                        <option>Hogar</option>
                        <option>Retail</option>
                        <option>Industria</option>
                        <option>Agro / Rural</option>
                    </select>
                </Campo>
                <Campo label="Nivel de Riesgo">
                    <select className={inputClass}>
                        <option>Bajo</option>
                        <option>Medio</option>
                        <option>Alto</option>
                    </select>
                </Campo>
                <Campo label="Zona / Sector" required>
                    <input required type="text" placeholder="Ej: Santiago Norte" className={inputClass} />
                </Campo>
                <Campo label="Dirección">
                    <input type="text" placeholder="Calle y número" className={inputClass} />
                </Campo>
                <Campo label="Teléfono" required>
                    <input required type="tel" placeholder="+54 11 XXXX-XXXX" className={inputClass} />
                </Campo>
                <Campo label="Email" required>
                    <input required type="email" placeholder="contacto@empresa.com.ar" className={inputClass} />
                </Campo>
                <div className="md:col-span-2">
                    <Campo label="Notas internas">
                        <textarea rows={3} placeholder="Información relevante sobre el cliente..." className={inputClass} />
                    </Campo>
                </div>
            </div>
            <FormFooter onClose={onClose} label="Crear Cliente" />
        </form>
    )
}

function DetalleCliente({ cliente, onClose }: { cliente: Cliente, onClose: () => void }) {
    const servicios = SERVICIOS_POR_CLIENTE[cliente.id] ?? []
    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-2xl bg-blue-600 flex items-center justify-center text-white font-extrabold text-xl shrink-0">
                    {cliente.nombre[0]}
                </div>
                <div>
                    <h3 className="text-lg font-bold text-slate-900">{cliente.nombre}</h3>
                    <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-slate-500">{cliente.segmento}</span>
                        <span className="text-slate-300">·</span>
                        <RiesgoBadge riesgo={cliente.riesgo} />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="flex items-center gap-2 bg-slate-50 rounded-lg p-3">
                    <Phone size={14} className="text-slate-400 shrink-0" />
                    <div><p className="text-[10px] text-slate-400 font-bold uppercase">Teléfono</p><p className="text-sm font-medium text-slate-900">{cliente.telefono}</p></div>
                </div>
                <div className="flex items-center gap-2 bg-slate-50 rounded-lg p-3">
                    <Mail size={14} className="text-slate-400 shrink-0" />
                    <div><p className="text-[10px] text-slate-400 font-bold uppercase">Email</p><p className="text-sm font-medium text-slate-900 truncate">{cliente.email}</p></div>
                </div>
                <div className="flex items-center gap-2 bg-slate-50 rounded-lg p-3">
                    <MapPin size={14} className="text-slate-400 shrink-0" />
                    <div><p className="text-[10px] text-slate-400 font-bold uppercase">Zona</p><p className="text-sm font-medium text-slate-900">{cliente.zona}</p></div>
                </div>
            </div>

            <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Dirección</p>
                <p className="text-sm text-slate-700">{cliente.direccion}</p>
            </div>

            <div>
                <h4 className="font-bold text-slate-900 mb-3 text-sm">Servicios Contratados ({servicios.length})</h4>
                <div className="border border-slate-200 rounded-xl overflow-hidden">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-50 text-[10px] text-slate-500 font-bold uppercase">
                            <tr>
                                <th className="px-4 py-3 text-left">Tipo de Servicio</th>
                                <th className="px-4 py-3 text-left">Estado</th>
                                <th className="px-4 py-3 text-left">Vencimiento</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {servicios.map((s) => (
                                <tr key={s.tipo}>
                                    <td className="px-4 py-3 font-medium text-slate-900">{s.tipo}</td>
                                    <td className="px-4 py-3"><EstadoBadge estado={s.estado} /></td>
                                    <td className="px-4 py-3 text-slate-600">{s.vencimiento}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="flex gap-3">
                <button className="flex-1 bg-blue-600 text-white py-2.5 rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors">
                    Nueva Cotización
                </button>
                <button className="flex-1 border border-slate-200 text-slate-700 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                    Agregar Contrato
                </button>
            </div>
        </div>
    )
}

export default function ClientesPage() {
    const [busqueda, setBusqueda] = useState("")
    const [segmentoFiltro, setSegmentoFiltro] = useState("Todos")
    const [seleccionado, setSeleccionado] = useState<Cliente | null>(null)
    const [mostrarNuevo, setMostrarNuevo] = useState(false)

    const filtrados = CLIENTES.filter(c => {
        const matchBusqueda = [c.nombre, c.email, c.zona].some(v => v.toLowerCase().includes(busqueda.toLowerCase()))
        const matchSegmento = segmentoFiltro === "Todos" || c.segmento === segmentoFiltro
        return matchBusqueda && matchSegmento
    })

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Registro de Clientes</h2>
                    <p className="text-slate-500">Gestión de clientes operativos y registros históricos.</p>
                </div>
                <button onClick={() => setMostrarNuevo(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center hover:bg-blue-700 transition-colors">
                    <Plus size={18} className="mr-2" /> Nuevo Cliente
                </button>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input
                        type="text"
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                        placeholder="Buscar por nombre, email o zona..."
                        className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <select value={segmentoFiltro} onChange={(e) => setSegmentoFiltro(e.target.value)} className="px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 focus:outline-none bg-white">
                    {["Todos", "Hogar", "Retail", "Industria", "Agro"].map(s => <option key={s}>{s}</option>)}
                </select>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                        <tr>
                            <th className="px-6 py-4">Cliente</th>
                            <th className="px-6 py-4">Segmento</th>
                            <th className="px-6 py-4">Zona</th>
                            <th className="px-6 py-4">Riesgo</th>
                            <th className="px-6 py-4">Servicios</th>
                            <th className="px-6 py-4 text-right">Ver</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {filtrados.length === 0 ? (
                            <tr><td colSpan={6} className="px-6 py-12 text-center text-slate-400 text-sm">No se encontraron clientes.</td></tr>
                        ) : filtrados.map(c => (
                            <tr key={c.id} className="hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => setSeleccionado(c)}>
                                <td className="px-6 py-4">
                                    <p className="text-sm font-semibold text-slate-900">{c.nombre}</p>
                                    <p className="text-xs text-slate-500">{c.email}</p>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-600">{c.segmento}</td>
                                <td className="px-6 py-4 text-sm text-slate-600">{c.zona}</td>
                                <td className="px-6 py-4"><RiesgoBadge riesgo={c.riesgo} /></td>
                                <td className="px-6 py-4 text-sm text-slate-600"><span className="font-semibold">{c.servicios}</span> contratos</td>
                                <td className="px-6 py-4 text-right">
                                    <button onClick={(e) => { e.stopPropagation(); setSeleccionado(c) }} className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                                        <ChevronRight size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="px-6 py-3 border-t border-slate-100">
                    <p className="text-xs text-slate-400">{filtrados.length} de {CLIENTES.length} clientes</p>
                </div>
            </div>

            {mostrarNuevo && (
                <Modal title="Nuevo Cliente" onClose={() => setMostrarNuevo(false)} size="lg">
                    <NuevoClienteForm onClose={() => setMostrarNuevo(false)} />
                </Modal>
            )}
            {seleccionado && (
                <Modal title="Detalle del Cliente" onClose={() => setSeleccionado(null)} size="lg">
                    <DetalleCliente cliente={seleccionado} onClose={() => setSeleccionado(null)} />
                </Modal>
            )}
        </div>
    )
}
