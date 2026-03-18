"use client"

import { useState } from "react"
import {
    Building2, Users, Bell, ShieldCheck,
    Plus, Pencil, Trash2, Save, Camera,
    Mail, Phone, Globe, MapPin, FileText,
    Check, X, ChevronDown
} from "lucide-react"
import { Modal, SuccessScreen, inputClass, Campo, FormFooter } from "../components/Modal"

// ─── Types ───────────────────────────────────────────────────────────────────

type Tab = "empresa" | "usuarios" | "notificaciones" | "servicios"

type Usuario = {
    id: string; nombre: string; email: string; rol: "ADMIN" | "COMERCIAL" | "OPERADOR"
    estado: "Activo" | "Inactivo"; creado: string
}

type ServicioCatalogo = {
    id: string; nombre: string; categoria: string; precioBase: number; unidad: string; activo: boolean
}

// ─── Mock data ────────────────────────────────────────────────────────────────

const USUARIOS_INIT: Usuario[] = [
    { id: "U1", nombre: "Administrador VTC", email: "admin@vtcseguridad.com.ar", rol: "ADMIN", estado: "Activo", creado: "01 Ene 2025" },
    { id: "U2", nombre: "Lucía Fernández", email: "lucia.fernandez@vtcseguridad.com.ar", rol: "COMERCIAL", estado: "Activo", creado: "15 Feb 2025" },
    { id: "U3", nombre: "Martín Gómez", email: "martin.gomez@vtcseguridad.com.ar", rol: "OPERADOR", estado: "Activo", creado: "01 Mar 2025" },
    { id: "U4", nombre: "Paula Ríos", email: "paula.rios@vtcseguridad.com.ar", rol: "OPERADOR", estado: "Inactivo", creado: "10 Mar 2025" },
]

const SERVICIOS_INIT: ServicioCatalogo[] = [
    { id: "S1", nombre: "Monitoreo de Alarma", categoria: "Monitoreo", precioBase: 85000, unidad: "mes", activo: true },
    { id: "S2", nombre: "Mantenimiento CCTV", categoria: "Mantenimiento", precioBase: 420000, unidad: "trimestre", activo: true },
    { id: "S3", nombre: "Guardia Diurno (8hs)", categoria: "Guardias", precioBase: 320000, unidad: "mes", activo: true },
    { id: "S4", nombre: "Guardia Nocturno (12hs)", categoria: "Guardias", precioBase: 520000, unidad: "mes", activo: true },
    { id: "S5", nombre: "Guardia 24/7", categoria: "Guardias", precioBase: 2400000, unidad: "mes", activo: true },
    { id: "S6", nombre: "Patrullaje Móvil", categoria: "Patrullaje", precioBase: 560000, unidad: "mes", activo: true },
    { id: "S7", nombre: "Patrullaje Rural", categoria: "Patrullaje", precioBase: 680000, unidad: "mes", activo: true },
    { id: "S8", nombre: "Control de Acceso", categoria: "Control", precioBase: 180000, unidad: "mes", activo: true },
    { id: "S9", nombre: "Alarma Perimetral", categoria: "Instalación", precioBase: 950000, unidad: "única vez", activo: false },
    { id: "S10", nombre: "Instalación CCTV (4 cámaras)", categoria: "Instalación", precioBase: 480000, unidad: "única vez", activo: true },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────

const ROL_COLORS: Record<string, string> = {
    "ADMIN": "bg-red-100 text-red-700",
    "COMERCIAL": "bg-blue-100 text-blue-700",
    "OPERADOR": "bg-slate-100 text-slate-700",
}

const formatARS = (n: number) => "$" + n.toLocaleString("es-AR")

// ─── Toggle switch ────────────────────────────────────────────────────────────

function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
    return (
        <button
            type="button"
            onClick={() => onChange(!value)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${value ? "bg-blue-600" : "bg-slate-200"}`}
        >
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${value ? "translate-x-6" : "translate-x-1"}`} />
        </button>
    )
}

// ─── Tab: Empresa ─────────────────────────────────────────────────────────────

function TabEmpresa() {
    const [guardado, setGuardado] = useState(false)

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setGuardado(true)
        setTimeout(() => setGuardado(false), 2500)
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-8 max-w-3xl">
            {/* Logo */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
                <h3 className="font-bold text-slate-900">Identidad de la Empresa</h3>
                <div className="flex items-center gap-6">
                    <div className="h-20 w-20 rounded-2xl bg-slate-900 flex items-center justify-center text-blue-400 font-extrabold text-2xl shrink-0">
                        VTC
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-700 mb-1">Logotipo de la empresa</p>
                        <p className="text-xs text-slate-400 mb-3">PNG o JPG recomendado. Máximo 2MB.</p>
                        <button type="button" className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                            <Camera size={16} /> Cambiar logo
                        </button>
                    </div>
                </div>
            </div>

            {/* Datos generales */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
                <h3 className="font-bold text-slate-900">Datos de la Empresa</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                        <Campo label="Razón Social">
                            <input type="text" defaultValue="VTC Seguridad SRL" className={inputClass} />
                        </Campo>
                    </div>
                    <Campo label="CUIT">
                        <input type="text" defaultValue="30-71234567-9" placeholder="XX-XXXXXXXX-X" className={inputClass} />
                    </Campo>
                    <Campo label="Condición IVA">
                        <select className={inputClass} defaultValue="Responsable Inscripto">
                            <option>Responsable Inscripto</option>
                            <option>Monotributista</option>
                            <option>Exento</option>
                        </select>
                    </Campo>
                    <Campo label="Alícuota IVA">
                        <select className={inputClass} defaultValue="21">
                            <option value="21">21% (General)</option>
                            <option value="10.5">10.5% (Diferencial)</option>
                            <option value="0">0% (Exento)</option>
                        </select>
                    </Campo>
                    <Campo label="Moneda">
                        <select className={inputClass} defaultValue="ARS">
                            <option value="ARS">ARS — Peso Argentino</option>
                            <option value="USD">USD — Dólar estadounidense</option>
                        </select>
                    </Campo>
                </div>
            </div>

            {/* Contacto */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
                <h3 className="font-bold text-slate-900">Contacto y Ubicación</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Campo label="Teléfono principal">
                        <div className="relative">
                            <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input type="tel" defaultValue="+54 11 4800-0000" className={inputClass + " pl-9"} />
                        </div>
                    </Campo>
                    <Campo label="Email de contacto">
                        <div className="relative">
                            <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input type="email" defaultValue="info@vtcseguridad.com.ar" className={inputClass + " pl-9"} />
                        </div>
                    </Campo>
                    <Campo label="Sitio web">
                        <div className="relative">
                            <Globe size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input type="url" defaultValue="https://www.vtcseguridad.com.ar" className={inputClass + " pl-9"} />
                        </div>
                    </Campo>
                    <Campo label="Provincia">
                        <select className={inputClass} defaultValue="Buenos Aires">
                            {["Buenos Aires", "CABA", "Córdoba", "Santa Fe", "Mendoza", "Tucumán", "Salta", "Neuquén", "Río Negro", "Chubut"].map(p => (
                                <option key={p}>{p}</option>
                            ))}
                        </select>
                    </Campo>
                    <div className="md:col-span-2">
                        <Campo label="Dirección">
                            <div className="relative">
                                <MapPin size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input type="text" defaultValue="Av. Corrientes 1234, Piso 4, CABA" className={inputClass + " pl-9"} />
                            </div>
                        </Campo>
                    </div>
                </div>
            </div>

            {/* Cotizaciones */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
                <h3 className="font-bold text-slate-900">Configuración de Cotizaciones</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Campo label="Prefijo de numeración">
                        <input type="text" defaultValue="PRO-" className={inputClass} />
                    </Campo>
                    <Campo label="Próximo número">
                        <input type="number" defaultValue={2407} className={inputClass} />
                    </Campo>
                    <Campo label="Validez por defecto">
                        <select className={inputClass}>
                            <option>15 días</option>
                            <option selected>30 días</option>
                            <option>60 días</option>
                        </select>
                    </Campo>
                    <Campo label="Condición de pago por defecto">
                        <select className={inputClass}>
                            <option>Contado</option>
                            <option>30 días</option>
                            <option>60 días</option>
                        </select>
                    </Campo>
                    <div className="md:col-span-2">
                        <Campo label="Pie de página / Condiciones generales">
                            <textarea rows={3} defaultValue="Los precios indicados no incluyen IVA. Validez de la oferta sujeta a disponibilidad de personal y equipamiento. Garantía de 6 meses en instalaciones." className={inputClass} />
                        </Campo>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button type="submit" className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors">
                    <Save size={16} /> Guardar Cambios
                </button>
                {guardado && (
                    <div className="flex items-center gap-2 text-emerald-600 text-sm font-semibold">
                        <Check size={16} /> Cambios guardados correctamente
                    </div>
                )}
            </div>
        </form>
    )
}

// ─── Tab: Usuarios ────────────────────────────────────────────────────────────

function NuevoUsuarioForm({ onClose }: { onClose: () => void }) {
    const [ok, setOk] = useState(false)
    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setOk(true)
        setTimeout(() => { setOk(false); onClose() }, 1800)
    }
    if (ok) return <SuccessScreen mensaje="Usuario creado" submensaje="Se envió el email de bienvenida con las credenciales." />
    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                    <Campo label="Nombre completo" required>
                        <input required type="text" placeholder="Ej: Lucía Fernández" className={inputClass} />
                    </Campo>
                </div>
                <Campo label="Email" required>
                    <input required type="email" placeholder="usuario@vtcseguridad.com.ar" className={inputClass} />
                </Campo>
                <Campo label="Rol">
                    <select className={inputClass}>
                        <option value="ADMIN">Administrador</option>
                        <option value="COMERCIAL">Comercial</option>
                        <option value="OPERADOR" selected>Operador</option>
                    </select>
                </Campo>
                <Campo label="Contraseña temporal" required>
                    <input required type="password" placeholder="Mínimo 8 caracteres" className={inputClass} />
                </Campo>
                <Campo label="Confirmar contraseña" required>
                    <input required type="password" placeholder="Repetir contraseña" className={inputClass} />
                </Campo>
            </div>
            <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg border border-blue-100">
                <input type="checkbox" id="enviar-email" defaultChecked className="rounded" />
                <label htmlFor="enviar-email" className="text-sm text-blue-700 font-medium">
                    Enviar email de bienvenida con credenciales
                </label>
            </div>
            <FormFooter onClose={onClose} label="Crear Usuario" />
        </form>
    )
}

function TabUsuarios() {
    const [usuarios, setUsuarios] = useState<Usuario[]>(USUARIOS_INIT)
    const [mostrarNuevo, setMostrarNuevo] = useState(false)

    function toggleEstado(id: string) {
        setUsuarios(prev => prev.map(u => u.id === id
            ? { ...u, estado: u.estado === "Activo" ? "Inactivo" : "Activo" }
            : u
        ))
    }

    function eliminar(id: string) {
        setUsuarios(prev => prev.filter(u => u.id !== id))
    }

    return (
        <div className="space-y-6 max-w-4xl">
            <div className="flex justify-between items-center">
                <div>
                    <p className="text-sm text-slate-500">{usuarios.filter(u => u.estado === "Activo").length} usuarios activos de {usuarios.length} totales</p>
                </div>
                <button onClick={() => setMostrarNuevo(true)} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors">
                    <Plus size={16} /> Nuevo Usuario
                </button>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                        <tr>
                            <th className="px-6 py-4 text-left">Usuario</th>
                            <th className="px-6 py-4 text-left">Rol</th>
                            <th className="px-6 py-4 text-left">Creado</th>
                            <th className="px-6 py-4 text-center">Estado</th>
                            <th className="px-6 py-4 text-right">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {usuarios.map(u => (
                            <tr key={u.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-9 w-9 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-xs shrink-0">
                                            {u.nombre.split(" ").map(n => n[0]).join("").slice(0, 2)}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-900">{u.nombre}</p>
                                            <p className="text-xs text-slate-500">{u.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${ROL_COLORS[u.rol]}`}>{u.rol}</span>
                                </td>
                                <td className="px-6 py-4 text-slate-500">{u.creado}</td>
                                <td className="px-6 py-4 text-center">
                                    <div className="flex justify-center">
                                        <Toggle value={u.estado === "Activo"} onChange={() => toggleEstado(u.id)} />
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-1">
                                        <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                                            <Pencil size={15} />
                                        </button>
                                        {u.rol !== "ADMIN" && (
                                            <button onClick={() => eliminar(u.id)} className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                                                <Trash2 size={15} />
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {mostrarNuevo && (
                <Modal title="Nuevo Usuario" onClose={() => setMostrarNuevo(false)} size="md">
                    <NuevoUsuarioForm onClose={() => setMostrarNuevo(false)} />
                </Modal>
            )}
        </div>
    )
}

// ─── Tab: Notificaciones ──────────────────────────────────────────────────────

type NotifConfig = {
    id: string; label: string; descripcion: string; valor: boolean; categoria: string
}

const NOTIF_INIT: NotifConfig[] = [
    { id: "n1", label: "Contratos por vencer (7 días)", descripcion: "Alerta cuando un contrato vence en menos de 7 días", valor: true, categoria: "Renovaciones" },
    { id: "n2", label: "Contratos por vencer (30 días)", descripcion: "Resumen semanal de contratos próximos a vencer", valor: true, categoria: "Renovaciones" },
    { id: "n3", label: "Contrato vencido sin renovar", descripcion: "Notifica cuando un contrato expiró sin gestión", valor: true, categoria: "Renovaciones" },
    { id: "n4", label: "Nueva solicitud web", descripcion: "Alerta inmediata cuando llega una consulta desde el sitio", valor: true, categoria: "Solicitudes" },
    { id: "n5", label: "Solicitud sin atender (48hs)", descripcion: "Recordatorio si una solicitud lleva 48hs sin contacto", valor: false, categoria: "Solicitudes" },
    { id: "n6", label: "Cotización aceptada", descripcion: "Notifica cuando un cliente acepta una propuesta", valor: true, categoria: "Cotizaciones" },
    { id: "n7", label: "Cotización rechazada", descripcion: "Notifica cuando un cliente rechaza una propuesta", valor: false, categoria: "Cotizaciones" },
    { id: "n8", label: "Resumen diario de operaciones", descripcion: "Email con el resumen del día a las 18:00 hs", valor: false, categoria: "Reportes" },
    { id: "n9", label: "Reporte mensual automático", descripcion: "Envío automático del reporte ejecutivo el primer día de cada mes", valor: true, categoria: "Reportes" },
]

function TabNotificaciones() {
    const [notifs, setNotifs] = useState<NotifConfig[]>(NOTIF_INIT)
    const [emailDestino, setEmailDestino] = useState("admin@vtcseguridad.com.ar")
    const [guardado, setGuardado] = useState(false)

    function toggle(id: string) {
        setNotifs(prev => prev.map(n => n.id === id ? { ...n, valor: !n.valor } : n))
    }

    function handleGuardar() {
        setGuardado(true)
        setTimeout(() => setGuardado(false), 2500)
    }

    const categorias = [...new Set(notifs.map(n => n.categoria))]

    return (
        <div className="space-y-6 max-w-3xl">
            {/* Email destino */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
                <h3 className="font-bold text-slate-900">Destino de Notificaciones</h3>
                <Campo label="Email principal para alertas">
                    <div className="relative">
                        <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="email"
                            value={emailDestino}
                            onChange={(e) => setEmailDestino(e.target.value)}
                            className={inputClass + " pl-9"}
                        />
                    </div>
                </Campo>
                <p className="text-xs text-slate-400">También podés configurar más destinatarios en cada usuario desde la sección Usuarios.</p>
            </div>

            {/* Toggles por categoría */}
            {categorias.map(cat => (
                <div key={cat} className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
                    <h3 className="font-bold text-slate-900">{cat}</h3>
                    <div className="space-y-4">
                        {notifs.filter(n => n.categoria === cat).map(n => (
                            <div key={n.id} className="flex items-center justify-between gap-4">
                                <div className="flex-1">
                                    <p className="text-sm font-semibold text-slate-900">{n.label}</p>
                                    <p className="text-xs text-slate-500 mt-0.5">{n.descripcion}</p>
                                </div>
                                <Toggle value={n.valor} onChange={() => toggle(n.id)} />
                            </div>
                        ))}
                    </div>
                </div>
            ))}

            <div className="flex items-center gap-4">
                <button onClick={handleGuardar} className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors">
                    <Save size={16} /> Guardar Preferencias
                </button>
                {guardado && (
                    <div className="flex items-center gap-2 text-emerald-600 text-sm font-semibold">
                        <Check size={16} /> Preferencias guardadas
                    </div>
                )}
            </div>
        </div>
    )
}

// ─── Tab: Servicios ───────────────────────────────────────────────────────────

function NuevoServicioForm({ onClose }: { onClose: () => void }) {
    const [ok, setOk] = useState(false)
    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setOk(true)
        setTimeout(() => { setOk(false); onClose() }, 1800)
    }
    if (ok) return <SuccessScreen mensaje="Servicio agregado al catálogo" submensaje="Ya puede usarse al crear cotizaciones y contratos." />
    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                    <Campo label="Nombre del servicio" required>
                        <input required type="text" placeholder="Ej: Monitoreo de Alarma" className={inputClass} />
                    </Campo>
                </div>
                <Campo label="Categoría">
                    <select className={inputClass}>
                        <option>Monitoreo</option>
                        <option>Guardias</option>
                        <option>Patrullaje</option>
                        <option>Mantenimiento</option>
                        <option>Instalación</option>
                        <option>Control</option>
                    </select>
                </Campo>
                <Campo label="Unidad de cobro">
                    <select className={inputClass}>
                        <option>mes</option>
                        <option>trimestre</option>
                        <option>semestre</option>
                        <option>año</option>
                        <option>única vez</option>
                        <option>hora</option>
                    </select>
                </Campo>
                <Campo label="Precio base (ARS, sin IVA)">
                    <input type="number" min={0} step={1000} placeholder="0" className={inputClass} />
                </Campo>
                <Campo label="Estado inicial">
                    <select className={inputClass}>
                        <option>Activo</option>
                        <option>Inactivo</option>
                    </select>
                </Campo>
                <div className="md:col-span-2">
                    <Campo label="Descripción">
                        <textarea rows={2} placeholder="Breve descripción del servicio para cotizaciones..." className={inputClass} />
                    </Campo>
                </div>
            </div>
            <FormFooter onClose={onClose} label="Agregar Servicio" />
        </form>
    )
}

function TabServicios() {
    const [servicios, setServicios] = useState<ServicioCatalogo[]>(SERVICIOS_INIT)
    const [mostrarNuevo, setMostrarNuevo] = useState(false)
    const [filtroCategoria, setFiltroCategoria] = useState("Todos")

    const categorias = ["Todos", ...new Set(servicios.map(s => s.categoria))]

    function toggleActivo(id: string) {
        setServicios(prev => prev.map(s => s.id === id ? { ...s, activo: !s.activo } : s))
    }

    const filtrados = filtroCategoria === "Todos" ? servicios : servicios.filter(s => s.categoria === filtroCategoria)

    return (
        <div className="space-y-6 max-w-4xl">
            <div className="flex justify-between items-center">
                <div className="flex gap-2 flex-wrap">
                    {categorias.map(c => (
                        <button key={c} onClick={() => setFiltroCategoria(c)}
                            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${filtroCategoria === c ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
                            {c}
                        </button>
                    ))}
                </div>
                <button onClick={() => setMostrarNuevo(true)} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors">
                    <Plus size={16} /> Nuevo Servicio
                </button>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                        <tr>
                            <th className="px-6 py-4 text-left">Servicio</th>
                            <th className="px-6 py-4 text-left">Categoría</th>
                            <th className="px-6 py-4 text-right">Precio base</th>
                            <th className="px-6 py-4 text-center">Activo</th>
                            <th className="px-6 py-4 text-right">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {filtrados.map(s => (
                            <tr key={s.id} className={`hover:bg-slate-50/50 transition-colors ${!s.activo ? "opacity-50" : ""}`}>
                                <td className="px-6 py-4 font-medium text-slate-900">{s.nombre}</td>
                                <td className="px-6 py-4">
                                    <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-slate-100 text-slate-600 uppercase">{s.categoria}</span>
                                </td>
                                <td className="px-6 py-4 text-right font-semibold text-slate-900">
                                    {formatARS(s.precioBase)}
                                    <span className="text-xs text-slate-400 font-normal ml-1">/ {s.unidad}</span>
                                </td>
                                <td className="px-6 py-4 text-center">
                                    <div className="flex justify-center">
                                        <Toggle value={s.activo} onChange={() => toggleActivo(s.id)} />
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                                        <Pencil size={15} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="px-6 py-3 border-t border-slate-100">
                    <p className="text-xs text-slate-400">{filtrados.filter(s => s.activo).length} de {filtrados.length} servicios activos</p>
                </div>
            </div>

            {mostrarNuevo && (
                <Modal title="Nuevo Servicio" onClose={() => setMostrarNuevo(false)} size="md">
                    <NuevoServicioForm onClose={() => setMostrarNuevo(false)} />
                </Modal>
            )}
        </div>
    )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

const TABS: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: "empresa", label: "Empresa", icon: <Building2 size={16} /> },
    { key: "usuarios", label: "Usuarios", icon: <Users size={16} /> },
    { key: "notificaciones", label: "Notificaciones", icon: <Bell size={16} /> },
    { key: "servicios", label: "Catálogo de Servicios", icon: <ShieldCheck size={16} /> },
]

export default function ConfiguracionPage() {
    const [activeTab, setActiveTab] = useState<Tab>("empresa")

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-slate-900">Configuración</h2>
                <p className="text-slate-500">Administración general del sistema y preferencias de la empresa.</p>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-fit">
                {TABS.map(({ key, label, icon }) => (
                    <button
                        key={key}
                        onClick={() => setActiveTab(key)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === key
                                ? "bg-white text-slate-900 shadow-sm"
                                : "text-slate-500 hover:text-slate-700"
                            }`}
                    >
                        {icon}
                        {label}
                    </button>
                ))}
            </div>

            {/* Content */}
            {activeTab === "empresa" && <TabEmpresa />}
            {activeTab === "usuarios" && <TabUsuarios />}
            {activeTab === "notificaciones" && <TabNotificaciones />}
            {activeTab === "servicios" && <TabServicios />}
        </div>
    )
}
