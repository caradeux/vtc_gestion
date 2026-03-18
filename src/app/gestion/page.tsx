import Link from "next/link"
import {
    AlertCircle,
    CheckCircle2,
    Clock,
    FilePlus2,
    TrendingUp,
    UserPlus
} from "lucide-react"

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-900">Vista General Operativa</h2>
                <p className="text-slate-500">Estado de servicios y renovaciones para hoy.</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Expiran en 7 días"
                    value="12"
                    icon={<Clock className="text-amber-500" />}
                    trend="Acción requerida"
                />
                <StatCard
                    title="Servicios Expirados"
                    value="5"
                    icon={<AlertCircle className="text-red-500" />}
                    trend="Crítico"
                />
                <StatCard
                    title="Nuevas Solicitudes"
                    value="8"
                    icon={<UserPlus className="text-blue-500" />}
                    trend="Potenciales"
                />
                <StatCard
                    title="Renovaciones Mes"
                    value="24"
                    icon={<CheckCircle2 className="text-emerald-500" />}
                    trend="+12% vs mes anterior"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Quick Actions */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="font-semibold text-slate-900 mb-4">Acciones Rápidas</h3>
                        <div className="grid grid-cols-1 gap-3">
                            <Link href="/gestion/cotizaciones" className="bg-blue-600 text-white flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity w-full">
                                <FilePlus2 size={18} className="mr-2" /> Crear Propuesta
                            </Link>
                            <Link href="/gestion/clientes" className="bg-slate-800 text-white flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity w-full">
                                <UserPlus size={18} className="mr-2" /> Nuevo Cliente
                            </Link>
                            <Link href="/gestion/reportes" className="bg-slate-100 text-slate-900 flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity w-full">
                                <TrendingUp size={18} className="mr-2" /> Generar Reporte
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Recent Requests / Expiring Table Preview */}
                <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                        <h3 className="font-semibold text-slate-900">Próximos Vencimientos (Próximos 15 días)</h3>
                        <Link href="/gestion/renovaciones" className="text-sm font-medium text-blue-600 hover:underline">Ver todos</Link>
                    </div>
                    <div className="divide-y divide-slate-100">
                        <RenewalRow client="Bodegas Central" service="Mantenimiento CCTV" date="07 Mar 2026" status="Expirado" />
                        <RenewalRow client="Condominio El Rosal" service="Monitoreo Alarma" date="10 Mar 2026" status="Expiring" />
                        <RenewalRow client="Tienda Retail Sur" service="Guardias 24/7" date="15 Mar 2026" status="Expiring" />
                        <RenewalRow client="Viña San Rafael" service="Patrullaje Móvil" date="20 Mar 2026" status="Active" />
                        <RenewalRow client="Supermercado Mayorista" service="Control de Acceso" date="25 Mar 2026" status="Active" />
                    </div>
                </div>
            </div>
        </div>
    )
}

function StatCard({ title, value, icon, trend }: { title: string, value: string, icon: React.ReactNode, trend: string }) {
    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-500">{title}</span>
                <div className="h-8 w-8 bg-slate-50 rounded-lg flex items-center justify-center">
                    {icon}
                </div>
            </div>
            <div className="flex items-end space-x-2">
                <span className="text-3xl font-bold text-slate-900">{value}</span>
            </div>
            <p className="text-xs text-slate-400 mt-2 font-medium">{trend}</p>
        </div>
    )
}

function ActionButton({ icon, label, color, textColor = "text-white" }: { icon: React.ReactNode, label: string, color: string, textColor?: string }) {
    return (
        <button className={`${color} ${textColor} flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity w-full`}>
            <span className="mr-2">{icon}</span>
            {label}
        </button>
    )
}

function RenewalRow({ client, service, date, status }: { client: string, service: string, date: string, status: string }) {
    return (
        <div className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
            <div>
                <p className="text-sm font-semibold text-slate-900">{client}</p>
                <p className="text-xs text-slate-500">{service}</p>
            </div>
            <div className="text-right">
                <p className="text-sm font-medium text-slate-700">{date}</p>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${status === 'Expiring' ? 'bg-amber-100 text-amber-600' :
                        status === 'Expirado' ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'
                    }`}>
                    {status}
                </span>
            </div>
        </div>
    )
}
