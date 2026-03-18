"use client"

import { useState } from "react"
import { Plus, Search, AlertTriangle, Phone, MapPin, FileText, Shield, ChevronRight } from "lucide-react"
import { Modal, SuccessScreen, inputClass, Campo, FormFooter } from "../components/Modal"

type Estado = "Activo" | "Inactivo" | "Licencia"
type Guardia = {
    id: string
    nombre: string
    dni: string
    telefono: string
    credencial: string
    vencCredencial: string   // ISO date string
    zona: string
    turnoTipo: string
    estado: Estado
    ingreso: string
    domicilio: string
    foto: string             // initials fallback
}

const HOY = new Date("2026-03-05")
function diasParaVencer(fecha: string) {
    return Math.round((new Date(fecha).getTime() - HOY.getTime()) / 86400000)
}

const GUARDIAS: Guardia[] = [
    { id: "G1", nombre: "Rodrigo Salinas", dni: "32.456.789", telefono: "+54 261 512-3456", credencial: "MZA-2201", vencCredencial: "2026-04-10", zona: "Maipú / Mendoza", turnoTipo: "Nocturno", estado: "Activo", ingreso: "01 Mar 2022", domicilio: "Gral. San Martín 1240, Maipú", foto: "RS" },
    { id: "G2", nombre: "Claudia Moreno", dni: "28.901.234", telefono: "+54 261 543-2100", credencial: "MZA-1987", vencCredencial: "2026-03-20", zona: "Godoy Cruz / Mendoza", turnoTipo: "Diurno", estado: "Activo", ingreso: "15 Jun 2021", domicilio: "Av. San Martín 560, Godoy Cruz", foto: "CM" },
    { id: "G3", nombre: "Tomás Herrera", dni: "35.112.678", telefono: "+54 261 498-7654", credencial: "MZA-2345", vencCredencial: "2027-01-15", zona: "Luján de Cuyo", turnoTipo: "24hs", estado: "Activo", ingreso: "10 Ene 2024", domicilio: "Calle Rivadavia 345, Luján de Cuyo", foto: "TH" },
    { id: "G4", nombre: "Valeria Ríos", dni: "30.567.123", telefono: "+54 261 467-8901", credencial: "MZA-2089", vencCredencial: "2026-03-15", zona: "Mendoza Capital", turnoTipo: "Diurno", estado: "Activo", ingreso: "20 Ago 2022", domicilio: "Lavalle 780, Ciudad, Mendoza", foto: "VR" },
    { id: "G5", nombre: "Facundo Ortega", dni: "33.789.456", telefono: "+54 261 501-2345", credencial: "MZA-2267", vencCredencial: "2026-09-30", zona: "Las Heras / Mendoza", turnoTipo: "Nocturno", estado: "Activo", ingreso: "05 Nov 2023", domicilio: "Av. Mitre 1560, Las Heras", foto: "FO" },
    { id: "G6", nombre: "Natalia Suárez", dni: "27.345.890", telefono: "+54 261 489-6543", credencial: "MZA-1876", vencCredencial: "2026-06-20", zona: "Maipú / Mendoza", turnoTipo: "Diurno", estado: "Licencia", ingreso: "12 May 2020", domicilio: "Urquiza 234, Maipú", foto: "NS" },
    { id: "G7", nombre: "Diego Castillo", dni: "31.234.567", telefono: "+54 261 523-4567", credencial: "MZA-2156", vencCredencial: "2027-03-01", zona: "Guaymallén / Mendoza", turnoTipo: "24hs", estado: "Activo", ingreso: "22 Feb 2023", domicilio: "Sarmiento 890, Guaymallén", foto: "DC" },
    { id: "G8", nombre: "Luciana Pérez", dni: "29.678.012", telefono: "+54 261 478-9012", credencial: "MZA-2034", vencCredencial: "2025-12-01", zona: "San Rafael / Mendoza", turnoTipo: "Nocturno", estado: "Inactivo", ingreso: "08 Jul 2021", domicilio: "Independencia 450, San Rafael", foto: "LP" },
]

const TURNO_COLORS: Record<string, string> = {
    "Diurno": "bg-amber-100 text-amber-700",
    "Nocturno": "bg-slate-200 text-slate-700",
    "24hs": "bg-blue-100 text-blue-700",
}
const ESTADO_COLORS: Record<Estado, string> = {
    "Activo": "bg-emerald-100 text-emerald-700",
    "Inactivo": "bg-red-100 text-red-700",
    "Licencia": "bg-violet-100 text-violet-700",
}

function CredencialBadge({ fecha }: { fecha: string }) {
    const dias = diasParaVencer(fecha)
    if (dias < 0) return <span className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase bg-red-100 text-red-700">Vencida</span>
    if (dias <= 30) return <span className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase bg-amber-100 text-amber-700">Vence en {dias}d</span>
    return <span className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase bg-emerald-100 text-emerald-700">Vigente</span>
}

function Avatar({ initials, size = "sm" }: { initials: string; size?: "sm" | "lg" }) {
    const s = size === "lg" ? "h-14 w-14 text-base" : "h-9 w-9 text-xs"
    return (
        <div className={`${s} rounded-full bg-slate-700 flex items-center justify-center text-white font-bold shrink-0`}>
            {initials}
        </div>
    )
}

function NuevoGuardiaForm({ onClose }: { onClose: () => void }) {
    const [ok, setOk] = useState(false)
    function handleSubmit(e: React.FormEvent) { e.preventDefault(); setOk(true); setTimeout(() => { setOk(false); onClose() }, 1800) }
    if (ok) return <SuccessScreen mensaje="Guardia registrado" submensaje="El legajo ha sido creado en el sistema." />
    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2"><Campo label="Nombre completo" required><input required type="text" placeholder="Ej: Rodrigo Salinas" className={inputClass} /></Campo></div>
                <Campo label="DNI" required><input required type="text" placeholder="XX.XXX.XXX" className={inputClass} /></Campo>
                <Campo label="Teléfono"><input type="tel" placeholder="+54 261 XXX-XXXX" className={inputClass} /></Campo>
                <Campo label="N° Credencial (DFS)" required><input required type="text" placeholder="MZA-XXXX" className={inputClass} /></Campo>
                <Campo label="Vencimiento credencial" required><input required type="date" className={inputClass} /></Campo>
                <Campo label="Zona asignada"><select className={inputClass}><option>Maipú / Mendoza</option><option>Godoy Cruz / Mendoza</option><option>Mendoza Capital</option><option>Las Heras / Mendoza</option><option>Guaymallén / Mendoza</option><option>Luján de Cuyo</option><option>San Rafael / Mendoza</option></select></Campo>
                <Campo label="Tipo de turno"><select className={inputClass}><option>Diurno</option><option>Nocturno</option><option>24hs</option></select></Campo>
                <Campo label="Fecha de ingreso"><input type="date" className={inputClass} /></Campo>
                <Campo label="Estado"><select className={inputClass}><option>Activo</option><option>Inactivo</option><option>Licencia</option></select></Campo>
                <div className="md:col-span-2"><Campo label="Domicilio"><input type="text" placeholder="Calle y número, localidad" className={inputClass} /></Campo></div>
            </div>
            <FormFooter onClose={onClose} label="Registrar Guardia" />
        </form>
    )
}

function LegajoGuardia({ guardia }: { guardia: Guardia }) {
    const dias = diasParaVencer(guardia.vencCredencial)
    return (
        <div className="space-y-5">
            <div className="flex items-center gap-4">
                <Avatar initials={guardia.foto} size="lg" />
                <div>
                    <h3 className="text-xl font-bold text-slate-900">{guardia.nombre}</h3>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${ESTADO_COLORS[guardia.estado]}`}>{guardia.estado}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${TURNO_COLORS[guardia.turnoTipo]}`}>{guardia.turnoTipo}</span>
                    </div>
                </div>
            </div>

            {dias <= 30 && (
                <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-xl p-3">
                    <AlertTriangle size={16} className="text-amber-500 shrink-0" />
                    <p className="text-sm text-amber-700 font-medium">
                        {dias < 0 ? "La credencial DFS está vencida." : `La credencial DFS vence en ${dias} días. Gestionar renovación.`}
                    </p>
                </div>
            )}

            <div className="grid grid-cols-2 gap-3">
                {[
                    { label: "DNI", value: guardia.dni },
                    { label: "Teléfono", value: guardia.telefono },
                    { label: "Zona", value: guardia.zona },
                    { label: "Tipo de turno", value: guardia.turnoTipo },
                    { label: "Ingreso", value: guardia.ingreso },
                    { label: "Domicilio", value: guardia.domicilio },
                ].map(({ label, value }) => (
                    <div key={label} className="bg-slate-50 rounded-lg p-3">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">{label}</p>
                        <p className="text-sm font-medium text-slate-900">{value}</p>
                    </div>
                ))}
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Shield size={16} className="text-blue-500" />
                        <p className="text-sm font-bold text-slate-900">Credencial DFS: {guardia.credencial}</p>
                    </div>
                    <CredencialBadge fecha={guardia.vencCredencial} />
                </div>
                <p className="text-xs text-slate-500">Vencimiento: {new Date(guardia.vencCredencial).toLocaleDateString("es-AR", { day: "2-digit", month: "long", year: "numeric" })}</p>
            </div>

            <div className="flex gap-3">
                <button className="flex-1 bg-blue-600 text-white py-2.5 rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors">Editar Legajo</button>
                <button className="flex-1 border border-slate-200 text-slate-700 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">Ver Turnos</button>
            </div>
        </div>
    )
}

export default function PersonalPage() {
    const [busqueda, setBusqueda] = useState("")
    const [mostrarNuevo, setMostrarNuevo] = useState(false)
    const [seleccionado, setSeleccionado] = useState<Guardia | null>(null)

    const alertas = GUARDIAS.filter(g => g.estado === "Activo" && diasParaVencer(g.vencCredencial) <= 30)
    const activos = GUARDIAS.filter(g => g.estado === "Activo").length

    const filtrados = GUARDIAS.filter(g =>
        [g.nombre, g.dni, g.zona, g.credencial].some(v => v.toLowerCase().includes(busqueda.toLowerCase()))
    )

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Personal de Seguridad</h2>
                    <p className="text-slate-500">Legajos, credenciales y asignaciones del equipo operativo.</p>
                </div>
                <button onClick={() => setMostrarNuevo(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center hover:bg-blue-700 transition-colors">
                    <Plus size={18} className="mr-2" /> Nuevo Guardia
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center gap-4">
                    <div className="h-12 w-12 bg-blue-50 rounded-xl flex items-center justify-center"><Shield size={22} className="text-blue-600" /></div>
                    <div><p className="text-xs font-bold text-slate-400 uppercase">Personal activo</p><p className="text-3xl font-bold text-slate-900">{activos}</p></div>
                </div>
                <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center gap-4">
                    <div className="h-12 w-12 bg-amber-50 rounded-xl flex items-center justify-center"><AlertTriangle size={22} className="text-amber-500" /></div>
                    <div><p className="text-xs font-bold text-slate-400 uppercase">Credenciales por vencer</p><p className="text-3xl font-bold text-slate-900">{alertas.length}</p></div>
                </div>
                <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center gap-4">
                    <div className="h-12 w-12 bg-slate-100 rounded-xl flex items-center justify-center"><FileText size={22} className="text-slate-500" /></div>
                    <div><p className="text-xs font-bold text-slate-400 uppercase">Total legajos</p><p className="text-3xl font-bold text-slate-900">{GUARDIAS.length}</p></div>
                </div>
            </div>

            {/* Alertas */}
            {alertas.length > 0 && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2">
                    <div className="flex items-center gap-2 mb-1">
                        <AlertTriangle size={16} className="text-amber-600" />
                        <p className="text-sm font-bold text-amber-800">Credenciales DFS próximas a vencer</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {alertas.map(g => (
                            <button key={g.id} onClick={() => setSeleccionado(g)}
                                className="flex items-center gap-2 bg-white border border-amber-200 rounded-lg px-3 py-1.5 text-xs font-medium text-amber-800 hover:bg-amber-50 transition-colors">
                                <Avatar initials={g.foto} />
                                {g.nombre} — {diasParaVencer(g.vencCredencial) < 0 ? "VENCIDA" : `${diasParaVencer(g.vencCredencial)}d`}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Search */}
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input type="text" value={busqueda} onChange={(e) => setBusqueda(e.target.value)}
                    placeholder="Buscar por nombre, DNI, zona o credencial..."
                    className="w-full pl-9 pr-4 py-2.5 border border-slate-200 bg-white rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm" />
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                        <tr>
                            <th className="px-6 py-4 text-left">Guardia</th>
                            <th className="px-6 py-4 text-left">DNI</th>
                            <th className="px-6 py-4 text-left">Credencial DFS</th>
                            <th className="px-6 py-4 text-left">Zona</th>
                            <th className="px-6 py-4 text-left">Turno</th>
                            <th className="px-6 py-4 text-center">Estado</th>
                            <th className="px-6 py-4 text-right">Ver</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {filtrados.map(g => (
                            <tr key={g.id} className="hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => setSeleccionado(g)}>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <Avatar initials={g.foto} />
                                        <p className="font-semibold text-slate-900">{g.nombre}</p>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-slate-600 font-mono">{g.dni}</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <span className="font-mono text-slate-700">{g.credencial}</span>
                                        <CredencialBadge fecha={g.vencCredencial} />
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-slate-600">{g.zona}</td>
                                <td className="px-6 py-4"><span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${TURNO_COLORS[g.turnoTipo]}`}>{g.turnoTipo}</span></td>
                                <td className="px-6 py-4 text-center"><span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${ESTADO_COLORS[g.estado]}`}>{g.estado}</span></td>
                                <td className="px-6 py-4 text-right">
                                    <button onClick={(e) => { e.stopPropagation(); setSeleccionado(g) }} className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                                        <ChevronRight size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="px-6 py-3 border-t border-slate-100">
                    <p className="text-xs text-slate-400">{filtrados.length} guardias encontrados</p>
                </div>
            </div>

            {mostrarNuevo && <Modal title="Nuevo Guardia" onClose={() => setMostrarNuevo(false)} size="lg"><NuevoGuardiaForm onClose={() => setMostrarNuevo(false)} /></Modal>}
            {seleccionado && <Modal title="Legajo del Guardia" onClose={() => setSeleccionado(null)} size="md"><LegajoGuardia guardia={seleccionado} /></Modal>}
        </div>
    )
}
