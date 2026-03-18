"use client"

import { useState } from "react"
import { Plus, Wrench, AlertTriangle, Truck, ChevronRight, MapPin, User } from "lucide-react"
import { Modal, SuccessScreen, inputClass, Campo, FormFooter } from "../components/Modal"

type EstadoVehiculo = "Operativo" | "En Mantenimiento" | "Fuera de Servicio"

type Vehiculo = {
    id: string; patente: string; marca: string; modelo: string; año: number
    zona: string; conductor: string; estado: EstadoVehiculo
    proxMantenimiento: string; km: number; tipo: string; color: string
}

const HOY = new Date("2026-03-05")
function diasParaMantenimiento(fecha: string) {
    return Math.round((new Date(fecha).getTime() - HOY.getTime()) / 86400000)
}

const FLOTA: Vehiculo[] = [
    { id: "V1", patente: "MZA-412", marca: "Ford", modelo: "Transit 2.2 TDCi", año: 2022, zona: "Maipú / Mendoza", conductor: "Rodrigo Salinas", estado: "Operativo", proxMantenimiento: "2026-04-15", km: 48200, tipo: "Patrullaje", color: "bg-blue-600" },
    { id: "V2", patente: "MZB-087", marca: "Toyota", modelo: "Hilux 4x4 SR", año: 2023, zona: "Luján de Cuyo / Rural", conductor: "Tomás Herrera", estado: "Operativo", proxMantenimiento: "2026-03-20", km: 31500, tipo: "Rural", color: "bg-amber-600" },
    { id: "V3", patente: "MZA-901", marca: "Volkswagen", modelo: "Amarok 2.0 TDI", año: 2021, zona: "San Rafael / Mendoza", conductor: "Facundo Ortega", estado: "En Mantenimiento", proxMantenimiento: "2026-06-01", km: 72300, tipo: "Rural", color: "bg-amber-600" },
    { id: "V4", patente: "MZC-234", marca: "Renault", modelo: "Master Furgón", año: 2023, zona: "Mendoza Capital", conductor: "Claudia Moreno", estado: "Operativo", proxMantenimiento: "2026-05-10", km: 22100, tipo: "Patrullaje", color: "bg-blue-600" },
    { id: "V5", patente: "MZA-556", marca: "Ford", modelo: "Ranger XLS 4x4", año: 2020, zona: "Guaymallén / Mendoza", conductor: "Diego Castillo", estado: "Operativo", proxMantenimiento: "2026-03-25", km: 91400, tipo: "Patrullaje", color: "bg-blue-600" },
    { id: "V6", patente: "MZB-778", marca: "Peugeot", modelo: "Expert Furgón", año: 2022, zona: "Sin asignar", conductor: "—", estado: "Fuera de Servicio", proxMantenimiento: "2026-07-01", km: 58900, tipo: "Traslado", color: "bg-slate-500" },
]

const HISTORIAL = [
    { fecha: "10 Feb 2026", tipo: "Cambio de aceite + filtros", taller: "Taller San Martín", km: 48000 },
    { fecha: "05 Dic 2025", tipo: "Service 40.000 km", taller: "Taller San Martín", km: 40100 },
    { fecha: "15 Sep 2025", tipo: "Cambio de neumáticos (4)", taller: "Neumáticos del Sur", km: 35000 },
]

const ESTADO_COLORS: Record<EstadoVehiculo, string> = {
    "Operativo": "bg-emerald-100 text-emerald-700",
    "En Mantenimiento": "bg-amber-100 text-amber-700",
    "Fuera de Servicio": "bg-red-100 text-red-700",
}

function MantenimientoBadge({ fecha }: { fecha: string }) {
    const dias = diasParaMantenimiento(fecha)
    if (dias < 0) return <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-red-100 text-red-700">Vencido</span>
    if (dias <= 15) return <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-amber-100 text-amber-700">En {dias}d</span>
    return <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-slate-100 text-slate-600">{new Date(fecha).toLocaleDateString("es-AR", { day: "2-digit", month: "short" })}</span>
}

function NuevoVehiculoForm({ onClose }: { onClose: () => void }) {
    const [ok, setOk] = useState(false)
    function handleSubmit(e: React.FormEvent) { e.preventDefault(); setOk(true); setTimeout(() => { setOk(false); onClose() }, 1800) }
    if (ok) return <SuccessScreen mensaje="Vehículo registrado" submensaje="El móvil fue agregado a la flota." />
    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Campo label="Patente" required><input required type="text" placeholder="MZA-XXX" className={inputClass} /></Campo>
                <Campo label="Tipo"><select className={inputClass}><option>Patrullaje</option><option>Rural</option><option>Traslado</option><option>Supervisión</option></select></Campo>
                <Campo label="Marca" required><input required type="text" placeholder="Ej: Ford" className={inputClass} /></Campo>
                <Campo label="Modelo" required><input required type="text" placeholder="Ej: Transit 2.2" className={inputClass} /></Campo>
                <Campo label="Año"><input type="number" placeholder="2024" min={2000} max={2030} className={inputClass} /></Campo>
                <Campo label="Kilómetros actuales"><input type="number" placeholder="0" min={0} step={100} className={inputClass} /></Campo>
                <Campo label="Zona asignada"><select className={inputClass}><option>Maipú / Mendoza</option><option>Godoy Cruz / Mendoza</option><option>Mendoza Capital</option><option>Luján de Cuyo</option><option>San Rafael / Mendoza</option><option>Guaymallén / Mendoza</option><option>Sin asignar</option></select></Campo>
                <Campo label="Conductor responsable"><select className={inputClass}><option>Rodrigo Salinas</option><option>Tomás Herrera</option><option>Facundo Ortega</option><option>Claudia Moreno</option><option>Diego Castillo</option><option>Sin asignar</option></select></Campo>
                <Campo label="Próximo mantenimiento"><input type="date" className={inputClass} /></Campo>
                <Campo label="Estado"><select className={inputClass}><option>Operativo</option><option>En Mantenimiento</option><option>Fuera de Servicio</option></select></Campo>
            </div>
            <FormFooter onClose={onClose} label="Registrar Vehículo" />
        </form>
    )
}

function DetalleVehiculo({ vehiculo }: { vehiculo: Vehiculo }) {
    const diasMant = diasParaMantenimiento(vehiculo.proxMantenimiento)
    return (
        <div className="space-y-5">
            <div className="flex items-center gap-4">
                <div className={`h-14 w-14 ${vehiculo.color} rounded-2xl flex items-center justify-center shrink-0`}>
                    <Truck size={26} className="text-white" />
                </div>
                <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{vehiculo.tipo}</p>
                    <h3 className="text-xl font-bold text-slate-900">{vehiculo.marca} {vehiculo.modelo}</h3>
                    <div className="flex items-center gap-2 mt-1">
                        <span className="font-mono text-sm font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">{vehiculo.patente}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${ESTADO_COLORS[vehiculo.estado]}`}>{vehiculo.estado}</span>
                    </div>
                </div>
            </div>

            {diasMant <= 15 && (
                <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-xl p-3">
                    <Wrench size={16} className="text-amber-500 shrink-0" />
                    <p className="text-sm text-amber-700 font-medium">
                        {diasMant < 0 ? "Mantenimiento vencido. Agendar taller urgente." : `Próximo mantenimiento en ${diasMant} días.`}
                    </p>
                </div>
            )}

            <div className="grid grid-cols-2 gap-3">
                {[
                    { label: "Año", value: vehiculo.año.toString() },
                    { label: "Kilómetros", value: vehiculo.km.toLocaleString("es-AR") + " km" },
                    { label: "Zona", value: vehiculo.zona },
                    { label: "Conductor", value: vehiculo.conductor },
                    { label: "Prox. mantenimiento", value: new Date(vehiculo.proxMantenimiento).toLocaleDateString("es-AR") },
                    { label: "Tipo", value: vehiculo.tipo },
                ].map(({ label, value }) => (
                    <div key={label} className="bg-slate-50 rounded-lg p-3">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">{label}</p>
                        <p className="text-sm font-semibold text-slate-900">{value}</p>
                    </div>
                ))}
            </div>

            <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Historial de mantenimiento</p>
                <div className="space-y-2">
                    {HISTORIAL.map((h, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg text-sm">
                            <div>
                                <p className="font-medium text-slate-900">{h.tipo}</p>
                                <p className="text-xs text-slate-500">{h.taller} · {h.km.toLocaleString("es-AR")} km</p>
                            </div>
                            <span className="text-xs text-slate-500 shrink-0 ml-3">{h.fecha}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex gap-3">
                <button className="flex-1 bg-blue-600 text-white py-2.5 rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors">Registrar Mantenimiento</button>
                <button className="flex-1 border border-slate-200 text-slate-700 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">Editar</button>
            </div>
        </div>
    )
}

export default function FlotaPage() {
    const [mostrarNuevo, setMostrarNuevo] = useState(false)
    const [seleccionado, setSeleccionado] = useState<Vehiculo | null>(null)

    const operativos = FLOTA.filter(v => v.estado === "Operativo").length
    const mantenimiento = FLOTA.filter(v => v.estado === "En Mantenimiento").length
    const alertasMant = FLOTA.filter(v => diasParaMantenimiento(v.proxMantenimiento) <= 15 && v.estado === "Operativo").length

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Flota de Móviles</h2>
                    <p className="text-slate-500">Gestión de vehículos de patrullaje y respuesta.</p>
                </div>
                <button onClick={() => setMostrarNuevo(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center hover:bg-blue-700 transition-colors">
                    <Plus size={18} className="mr-2" /> Nuevo Vehículo
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center gap-4">
                    <div className="h-12 w-12 bg-slate-100 rounded-xl flex items-center justify-center"><Truck size={22} className="text-slate-600" /></div>
                    <div><p className="text-xs font-bold text-slate-400 uppercase">Total flota</p><p className="text-3xl font-bold text-slate-900">{FLOTA.length}</p></div>
                </div>
                <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center gap-4">
                    <div className="h-12 w-12 bg-emerald-50 rounded-xl flex items-center justify-center"><Truck size={22} className="text-emerald-600" /></div>
                    <div><p className="text-xs font-bold text-slate-400 uppercase">Operativos</p><p className="text-3xl font-bold text-slate-900">{operativos}</p></div>
                </div>
                <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center gap-4">
                    <div className="h-12 w-12 bg-amber-50 rounded-xl flex items-center justify-center"><Wrench size={22} className="text-amber-500" /></div>
                    <div><p className="text-xs font-bold text-slate-400 uppercase">En mantenimiento</p><p className="text-3xl font-bold text-slate-900">{mantenimiento}</p></div>
                </div>
                <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center gap-4">
                    <div className="h-12 w-12 bg-red-50 rounded-xl flex items-center justify-center"><AlertTriangle size={22} className="text-red-500" /></div>
                    <div><p className="text-xs font-bold text-slate-400 uppercase">Alertas próx. service</p><p className="text-3xl font-bold text-slate-900">{alertasMant}</p></div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {FLOTA.map(v => {
                    const dias = diasParaMantenimiento(v.proxMantenimiento)
                    const alertaMant = dias <= 15 && v.estado === "Operativo"
                    return (
                        <div key={v.id} onClick={() => setSeleccionado(v)}
                            className={`bg-white rounded-xl border ${alertaMant ? "border-amber-200" : "border-slate-200"} shadow-sm p-5 cursor-pointer hover:shadow-md transition-shadow`}>
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className={`h-10 w-10 ${v.color} rounded-xl flex items-center justify-center`}>
                                        <Truck size={18} className="text-white" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900 text-sm">{v.marca} {v.modelo}</p>
                                        <p className="font-mono text-xs text-slate-500">{v.patente} · {v.año}</p>
                                    </div>
                                </div>
                                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase shrink-0 ${ESTADO_COLORS[v.estado]}`}>{v.estado}</span>
                            </div>
                            <div className="space-y-2 text-xs text-slate-600">
                                <div className="flex items-center gap-2"><MapPin size={12} className="text-slate-400" />{v.zona}</div>
                                <div className="flex items-center gap-2"><User size={12} className="text-slate-400" />{v.conductor}</div>
                                <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                                    <span className="text-slate-500">{v.km.toLocaleString("es-AR")} km · Prox. service:</span>
                                    <MantenimientoBadge fecha={v.proxMantenimiento} />
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>

            {mostrarNuevo && <Modal title="Nuevo Vehículo" onClose={() => setMostrarNuevo(false)} size="lg"><NuevoVehiculoForm onClose={() => setMostrarNuevo(false)} /></Modal>}
            {seleccionado && <Modal title="Detalle del Vehículo" onClose={() => setSeleccionado(null)} size="lg"><DetalleVehiculo vehiculo={seleccionado} /></Modal>}
        </div>
    )
}
