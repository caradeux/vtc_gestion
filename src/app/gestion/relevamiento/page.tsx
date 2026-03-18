"use client"

import { useState } from "react"
import {
    ClipboardList, Home, Store, Factory, Tractor,
    ChevronRight, ChevronLeft, Check, Shield, FileText,
    AlertTriangle, Plus, Trash2
} from "lucide-react"
import { inputClass, Campo } from "../components/Modal"

// ─── Types ───────────────────────────────────────────────────────────────────

type TipoPropiedad = "Hogar / Consorcio" | "Comercio / Retail" | "Industria / Galpón" | "Agro / Rural"

type Datos = {
    // Paso 1
    nombreContacto: string; empresa: string; telefono: string; email: string; zona: string
    // Paso 2
    tipoPropiedad: TipoPropiedad | ""; superficieM2: number; pisos: number
    // Paso 3
    cantAccesos: number; tieneCamaras: boolean; cantCamaras: number; tieneAlarma: boolean
    // Paso 4
    riesgos: string[]
}

type ServicioRecomendado = {
    nombre: string; precio: number; unidad: string; tipo: "mensual" | "unica"; nivel: "recomendado" | "opcional"
}

// ─── Lógica de cálculo ────────────────────────────────────────────────────────

function calcularPropuesta(datos: Datos): ServicioRecomendado[] {
    const { tipoPropiedad, superficieM2, cantAccesos, tieneCamaras, tieneAlarma, riesgos } = datos
    const servicios: ServicioRecomendado[] = []
    const tieneHistorialRobos = riesgos.includes("historial-robos")
    const tieneActivos = riesgos.includes("activos-alto-valor")
    const tieneNocturno = riesgos.includes("jornadas-nocturnas")
    const tienePublico = riesgos.includes("acceso-publico")

    if (tipoPropiedad === "Hogar / Consorcio") {
        if (!tieneAlarma) servicios.push({ nombre: "Instalación Sistema de Alarma", precio: 280000, unidad: "única vez", tipo: "unica", nivel: "recomendado" })
        servicios.push({ nombre: "Monitoreo de Alarma 24/7", precio: 85000, unidad: "mes", tipo: "mensual", nivel: "recomendado" })
        if (!tieneCamaras || cantCamaras(datos) < 2) servicios.push({ nombre: `Instalación CCTV (${superficieM2 > 150 ? 4 : 2} cámaras + NVR)`, precio: superficieM2 > 150 ? 480000 : 280000, unidad: "única vez", tipo: "unica", nivel: "recomendado" })
        if (tieneHistorialRobos) servicios.push({ nombre: "Patrullaje Móvil Nocturno", precio: 320000, unidad: "mes", tipo: "mensual", nivel: "recomendado" })
        if (superficieM2 > 300) servicios.push({ nombre: "Guardia Diurno (8hs)", precio: 320000, unidad: "mes", tipo: "mensual", nivel: "opcional" })
    }

    if (tipoPropiedad === "Comercio / Retail") {
        if (!tieneAlarma) servicios.push({ nombre: "Instalación Sistema de Alarma Comercial", precio: 420000, unidad: "única vez", tipo: "unica", nivel: "recomendado" })
        servicios.push({ nombre: "Monitoreo de Alarma 24/7", precio: 95000, unidad: "mes", tipo: "mensual", nivel: "recomendado" })
        const cantCam = superficieM2 > 500 ? 16 : superficieM2 > 200 ? 8 : 4
        if (!tieneCamaras) servicios.push({ nombre: `Sistema CCTV IP (${cantCam} cámaras + NVR)`, precio: cantCam * 85000, unidad: "única vez", tipo: "unica", nivel: "recomendado" })
        if (cantAccesos > 2 || tienePublico) servicios.push({ nombre: "Control de Acceso Electrónico", precio: 180000, unidad: "mes", tipo: "mensual", nivel: "recomendado" })
        if (superficieM2 > 300) servicios.push({ nombre: "Guardia Diurno (8hs)", precio: 320000, unidad: "mes", tipo: "mensual", nivel: "recomendado" })
        if (tieneNocturno || tieneHistorialRobos) servicios.push({ nombre: "Guardia Nocturno (12hs)", precio: 520000, unidad: "mes", tipo: "mensual", nivel: "recomendado" })
        if (!tieneNocturno && tieneActivos) servicios.push({ nombre: "Patrullaje Móvil", precio: 280000, unidad: "mes", tipo: "mensual", nivel: "opcional" })
    }

    if (tipoPropiedad === "Industria / Galpón") {
        servicios.push({ nombre: "Monitoreo de Alarma 24/7", precio: 120000, unidad: "mes", tipo: "mensual", nivel: "recomendado" })
        const cantCam = superficieM2 > 2000 ? 32 : superficieM2 > 1000 ? 16 : 8
        if (!tieneCamaras) servicios.push({ nombre: `Sistema CCTV Industrial (${cantCam} cámaras + NVR)`, precio: cantCam * 75000, unidad: "única vez", tipo: "unica", nivel: "recomendado" })
        servicios.push({ nombre: "Control de Acceso Electrónico", precio: 180000, unidad: "mes", tipo: "mensual", nivel: "recomendado" })
        servicios.push({ nombre: "Guardia Diurno (8hs)", precio: 320000, unidad: "mes", tipo: "mensual", nivel: "recomendado" })
        if (tieneNocturno || tieneActivos) servicios.push({ nombre: "Guardia Nocturno (12hs)", precio: 520000, unidad: "mes", tipo: "mensual", nivel: "recomendado" })
        if (superficieM2 > 1500) servicios.push({ nombre: "Patrullaje Perimetral", precio: 560000, unidad: "mes", tipo: "mensual", nivel: "recomendado" })
        if (tieneHistorialRobos) servicios.push({ nombre: "Guardias 24/7 (puesto fijo)", precio: 2400000, unidad: "mes", tipo: "mensual", nivel: "opcional" })
    }

    if (tipoPropiedad === "Agro / Rural") {
        if (!tieneAlarma) servicios.push({ nombre: "Alarma Perimetral Rural", precio: 950000, unidad: "única vez", tipo: "unica", nivel: "recomendado" })
        servicios.push({ nombre: "Monitoreo de Alarma 24/7", precio: 120000, unidad: "mes", tipo: "mensual", nivel: "recomendado" })
        servicios.push({ nombre: "Patrullaje Rural (zona)", precio: 680000, unidad: "mes", tipo: "mensual", nivel: "recomendado" })
        if (tieneActivos || tieneHistorialRobos) servicios.push({ nombre: "Guardia Nocturno (12hs)", precio: 520000, unidad: "mes", tipo: "mensual", nivel: "recomendado" })
        if (!tieneCamaras) servicios.push({ nombre: "CCTV con Visión Nocturna (4 cámaras)", precio: 650000, unidad: "única vez", tipo: "unica", nivel: "opcional" })
    }

    return servicios
}

function cantCamaras(datos: Datos) { return datos.tieneCamaras ? datos.cantCamaras : 0 }

const ICONOS_TIPO: Record<TipoPropiedad, React.ReactNode> = {
    "Hogar / Consorcio": <Home size={28} />,
    "Comercio / Retail": <Store size={28} />,
    "Industria / Galpón": <Factory size={28} />,
    "Agro / Rural": <Tractor size={28} />,
}

const TIPOS_PROPIEDAD: TipoPropiedad[] = ["Hogar / Consorcio", "Comercio / Retail", "Industria / Galpón", "Agro / Rural"]

const RIESGOS_OPCIONES = [
    { id: "historial-robos", label: "Historial de robos o intrusiones" },
    { id: "activos-alto-valor", label: "Activos / mercadería de alto valor" },
    { id: "jornadas-nocturnas", label: "Operaciones o jornadas nocturnas" },
    { id: "acceso-publico", label: "Acceso al público en general" },
    { id: "personal-numeroso", label: "Personal numeroso (>10 personas)" },
    { id: "zona-conflictiva", label: "Zona con alto índice delictivo" },
    { id: "maquinaria-valiosa", label: "Maquinaria o vehículos de valor" },
]

const formatARS = (n: number) => "$" + n.toLocaleString("es-AR")

// ─── Pasos ────────────────────────────────────────────────────────────────────

const PASOS = ["Contacto", "Propiedad", "Características", "Riesgos", "Propuesta"]

function BarraPasos({ paso }: { paso: number }) {
    return (
        <div className="flex items-center gap-0">
            {PASOS.map((label, i) => (
                <div key={i} className="flex items-center flex-1">
                    <div className="flex flex-col items-center gap-1">
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${i < paso ? "bg-blue-600 text-white" : i === paso ? "bg-blue-600 text-white ring-4 ring-blue-100" : "bg-slate-100 text-slate-400"}`}>
                            {i < paso ? <Check size={14} /> : i + 1}
                        </div>
                        <span className={`text-[10px] font-bold whitespace-nowrap ${i === paso ? "text-blue-600" : i < paso ? "text-slate-600" : "text-slate-300"}`}>{label}</span>
                    </div>
                    {i < PASOS.length - 1 && <div className={`flex-1 h-0.5 mb-4 mx-1 ${i < paso ? "bg-blue-600" : "bg-slate-200"}`} />}
                </div>
            ))}
        </div>
    )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

const DATOS_INIT: Datos = {
    nombreContacto: "", empresa: "", telefono: "", email: "", zona: "",
    tipoPropiedad: "", superficieM2: 100, pisos: 1,
    cantAccesos: 1, tieneCamaras: false, cantCamaras: 0, tieneAlarma: false,
    riesgos: [],
}

export default function RelevamientoPage() {
    const [paso, setPaso] = useState(0)
    const [datos, setDatos] = useState<Datos>(DATOS_INIT)
    const [cotizacionCreada, setCotizacionCreada] = useState(false)

    function set<K extends keyof Datos>(key: K, value: Datos[K]) {
        setDatos(prev => ({ ...prev, [key]: value }))
    }

    function toggleRiesgo(id: string) {
        setDatos(prev => ({
            ...prev,
            riesgos: prev.riesgos.includes(id)
                ? prev.riesgos.filter(r => r !== id)
                : [...prev.riesgos, id]
        }))
    }

    const propuesta = paso === 4 ? calcularPropuesta(datos) : []
    const totalMensual = propuesta.filter(s => s.tipo === "mensual").reduce((a, s) => a + s.precio, 0)
    const totalInstalacion = propuesta.filter(s => s.tipo === "unica").reduce((a, s) => a + s.precio, 0)

    if (cotizacionCreada) {
        return (
            <div className="max-w-lg mx-auto mt-16 text-center space-y-4">
                <div className="h-20 w-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto">
                    <Check size={36} className="text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Propuesta generada</h2>
                <p className="text-slate-500">La cotización fue guardada como borrador y está lista para enviar al cliente.</p>
                <div className="flex gap-3 justify-center mt-6">
                    <button onClick={() => { setPaso(0); setDatos(DATOS_INIT); setCotizacionCreada(false) }}
                        className="px-6 py-2.5 border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                        Nuevo relevamiento
                    </button>
                    <button className="px-6 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors">
                        Ver cotización
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-8 max-w-3xl">
            <div>
                <h2 className="text-2xl font-bold text-slate-900">Relevamiento Digital</h2>
                <p className="text-slate-500">Completá el formulario para generar una propuesta personalizada automáticamente.</p>
            </div>

            <BarraPasos paso={paso} />

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">

                {/* Paso 0 — Contacto */}
                {paso === 0 && (
                    <div className="space-y-5">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900">Datos del Prospecto</h3>
                            <p className="text-sm text-slate-500 mt-1">Información de contacto del cliente o prospecto.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <Campo label="Nombre y apellido" required>
                                    <input type="text" value={datos.nombreContacto} onChange={(e) => set("nombreContacto", e.target.value)} placeholder="Ej: Juan García" className={inputClass} />
                                </Campo>
                            </div>
                            <Campo label="Empresa / Razón social">
                                <input type="text" value={datos.empresa} onChange={(e) => set("empresa", e.target.value)} placeholder="Opcional" className={inputClass} />
                            </Campo>
                            <Campo label="Teléfono">
                                <input type="tel" value={datos.telefono} onChange={(e) => set("telefono", e.target.value)} placeholder="+54 261 XXX-XXXX" className={inputClass} />
                            </Campo>
                            <Campo label="Email">
                                <input type="email" value={datos.email} onChange={(e) => set("email", e.target.value)} placeholder="email@ejemplo.com.ar" className={inputClass} />
                            </Campo>
                            <Campo label="Zona / Localidad">
                                <input type="text" value={datos.zona} onChange={(e) => set("zona", e.target.value)} placeholder="Ej: Maipú, Mendoza" className={inputClass} />
                            </Campo>
                        </div>
                    </div>
                )}

                {/* Paso 1 — Tipo de propiedad */}
                {paso === 1 && (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900">Tipo de Propiedad</h3>
                            <p className="text-sm text-slate-500 mt-1">Seleccioná el tipo que mejor describe el inmueble a proteger.</p>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            {TIPOS_PROPIEDAD.map(tipo => (
                                <button key={tipo} type="button" onClick={() => set("tipoPropiedad", tipo)}
                                    className={`p-5 rounded-xl border-2 text-left transition-all ${datos.tipoPropiedad === tipo ? "border-blue-600 bg-blue-50" : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"}`}>
                                    <div className={`mb-3 ${datos.tipoPropiedad === tipo ? "text-blue-600" : "text-slate-400"}`}>
                                        {ICONOS_TIPO[tipo]}
                                    </div>
                                    <p className={`font-bold text-sm ${datos.tipoPropiedad === tipo ? "text-blue-700" : "text-slate-700"}`}>{tipo}</p>
                                </button>
                            ))}
                        </div>
                        <div className="grid grid-cols-2 gap-4 pt-2">
                            <Campo label="Superficie aproximada (m²)">
                                <input type="number" min={10} step={10} value={datos.superficieM2}
                                    onChange={(e) => set("superficieM2", parseInt(e.target.value) || 0)}
                                    className={inputClass} />
                            </Campo>
                            <Campo label="Número de plantas / pisos">
                                <select value={datos.pisos} onChange={(e) => set("pisos", parseInt(e.target.value))} className={inputClass}>
                                    {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n} planta{n > 1 ? "s" : ""}</option>)}
                                </select>
                            </Campo>
                        </div>
                    </div>
                )}

                {/* Paso 2 — Características */}
                {paso === 2 && (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900">Características de Seguridad Actual</h3>
                            <p className="text-sm text-slate-500 mt-1">Información sobre los sistemas y accesos existentes.</p>
                        </div>
                        <Campo label="Cantidad de accesos (puertas, portones, entradas)">
                            <select value={datos.cantAccesos} onChange={(e) => set("cantAccesos", parseInt(e.target.value))} className={inputClass}>
                                {[1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n} acceso{n > 1 ? "s" : ""}</option>)}
                                <option value={7}>Más de 6</option>
                            </select>
                        </Campo>
                        <div className="space-y-4">
                            <div className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${datos.tieneCamaras ? "border-blue-400 bg-blue-50" : "border-slate-200"}`}
                                onClick={() => set("tieneCamaras", !datos.tieneCamaras)}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-bold text-slate-900">¿Tiene cámaras instaladas?</p>
                                        <p className="text-sm text-slate-500 mt-0.5">Sistema de videovigilancia existente</p>
                                    </div>
                                    <div className={`h-6 w-6 rounded-full border-2 flex items-center justify-center transition-colors ${datos.tieneCamaras ? "border-blue-600 bg-blue-600" : "border-slate-300"}`}>
                                        {datos.tieneCamaras && <Check size={14} className="text-white" />}
                                    </div>
                                </div>
                                {datos.tieneCamaras && (
                                    <div className="mt-3" onClick={(e) => e.stopPropagation()}>
                                        <Campo label="¿Cuántas cámaras?">
                                            <select value={datos.cantCamaras} onChange={(e) => set("cantCamaras", parseInt(e.target.value))} className={inputClass}>
                                                {[1, 2, 4, 8, 16, 32].map(n => <option key={n} value={n}>{n} cámaras</option>)}
                                            </select>
                                        </Campo>
                                    </div>
                                )}
                            </div>
                            <div className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${datos.tieneAlarma ? "border-blue-400 bg-blue-50" : "border-slate-200"}`}
                                onClick={() => set("tieneAlarma", !datos.tieneAlarma)}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-bold text-slate-900">¿Tiene sistema de alarma?</p>
                                        <p className="text-sm text-slate-500 mt-0.5">Panel de alarma con sensores</p>
                                    </div>
                                    <div className={`h-6 w-6 rounded-full border-2 flex items-center justify-center transition-colors ${datos.tieneAlarma ? "border-blue-600 bg-blue-600" : "border-slate-300"}`}>
                                        {datos.tieneAlarma && <Check size={14} className="text-white" />}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Paso 3 — Riesgos */}
                {paso === 3 && (
                    <div className="space-y-5">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900">Factores de Riesgo</h3>
                            <p className="text-sm text-slate-500 mt-1">Seleccioná todos los factores que aplican. Esto nos permite personalizar mejor la propuesta.</p>
                        </div>
                        <div className="space-y-2">
                            {RIESGOS_OPCIONES.map(r => {
                                const activo = datos.riesgos.includes(r.id)
                                return (
                                    <button key={r.id} type="button" onClick={() => toggleRiesgo(r.id)}
                                        className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${activo ? "border-blue-400 bg-blue-50" : "border-slate-200 hover:border-slate-300"}`}>
                                        <div className={`h-5 w-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${activo ? "border-blue-600 bg-blue-600" : "border-slate-300"}`}>
                                            {activo && <Check size={12} className="text-white" />}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {activo && <AlertTriangle size={14} className="text-amber-500 shrink-0" />}
                                            <span className={`font-medium text-sm ${activo ? "text-blue-800" : "text-slate-700"}`}>{r.label}</span>
                                        </div>
                                    </button>
                                )
                            })}
                        </div>
                        {datos.riesgos.length === 0 && (
                            <p className="text-xs text-slate-400 text-center">Si no hay factores de riesgo específicos, continuá sin seleccionar ninguno.</p>
                        )}
                    </div>
                )}

                {/* Paso 4 — Propuesta */}
                {paso === 4 && (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900">Propuesta Personalizada</h3>
                            <p className="text-sm text-slate-500 mt-1">
                                Basada en el relevamiento de <strong>{datos.nombreContacto || "el cliente"}</strong> — {datos.tipoPropiedad} · {datos.superficieM2} m²
                            </p>
                        </div>

                        {/* Resumen del cliente */}
                        <div className="bg-slate-50 rounded-xl p-4 grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                            {[
                                { label: "Tipo", value: datos.tipoPropiedad },
                                { label: "Superficie", value: `${datos.superficieM2} m²` },
                                { label: "Accesos", value: `${datos.cantAccesos}` },
                                { label: "Zona", value: datos.zona || "—" },
                            ].map(({ label, value }) => (
                                <div key={label}><p className="text-[10px] font-bold text-slate-400 uppercase">{label}</p><p className="font-semibold text-slate-900">{value}</p></div>
                            ))}
                        </div>

                        {/* Servicios */}
                        <div className="space-y-2">
                            {propuesta.map((s, i) => (
                                <div key={i} className={`flex items-center justify-between p-4 rounded-xl border ${s.nivel === "recomendado" ? "border-blue-200 bg-blue-50" : "border-slate-200 bg-slate-50"}`}>
                                    <div className="flex items-center gap-3">
                                        <div className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${s.nivel === "recomendado" ? "bg-blue-600" : "bg-slate-300"}`}>
                                            <Shield size={16} className="text-white" />
                                        </div>
                                        <div>
                                            <p className={`font-semibold text-sm ${s.nivel === "recomendado" ? "text-blue-900" : "text-slate-700"}`}>{s.nombre}</p>
                                            <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${s.nivel === "recomendado" ? "bg-blue-200 text-blue-700" : "bg-slate-200 text-slate-600"}`}>
                                                {s.nivel}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="text-right shrink-0 ml-4">
                                        <p className="font-bold text-slate-900">{formatARS(s.precio)}</p>
                                        <p className="text-xs text-slate-500">/ {s.unidad}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Totales */}
                        <div className="border border-slate-200 rounded-xl overflow-hidden">
                            <div className="bg-slate-50 px-5 py-3 space-y-2 text-sm">
                                {totalInstalacion > 0 && (
                                    <div className="flex justify-between text-slate-600">
                                        <span>Instalación / pago único</span>
                                        <span className="font-semibold">{formatARS(totalInstalacion)}</span>
                                    </div>
                                )}
                                <div className="flex justify-between text-slate-600">
                                    <span>Total mensual recurrente</span>
                                    <span className="font-semibold">{formatARS(totalMensual)}</span>
                                </div>
                                <div className="flex justify-between text-slate-600 text-xs">
                                    <span>IVA (21%)</span>
                                    <span>{formatARS(Math.round(totalMensual * 0.21))}</span>
                                </div>
                                <div className="flex justify-between font-bold text-slate-900 text-base border-t border-slate-200 pt-2 mt-1">
                                    <span>Total mensual c/ IVA</span>
                                    <span>{formatARS(Math.round(totalMensual * 1.21))}</span>
                                </div>
                            </div>
                        </div>

                        <button onClick={() => setCotizacionCreada(true)}
                            className="w-full bg-blue-600 text-white py-3 rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                            <FileText size={18} /> Crear Cotización Formal
                        </button>
                    </div>
                )}
            </div>

            {/* Navegación */}
            <div className="flex justify-between">
                <button onClick={() => setPaso(p => p - 1)} disabled={paso === 0}
                    className="flex items-center gap-2 px-5 py-2.5 border border-slate-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
                    <ChevronLeft size={16} /> Anterior
                </button>
                {paso < 4 && (
                    <button
                        onClick={() => setPaso(p => p + 1)}
                        disabled={paso === 1 && !datos.tipoPropiedad}
                        className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
                        {paso === 3 ? "Generar Propuesta" : "Siguiente"} <ChevronRight size={16} />
                    </button>
                )}
            </div>
        </div>
    )
}
