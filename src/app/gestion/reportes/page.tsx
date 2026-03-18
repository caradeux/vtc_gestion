import {
    TrendingUp,
    TrendingDown,
    Users,
    ShieldCheck,
    DollarSign,
    RefreshCcw,
    Download
} from "lucide-react"

const kpis = [
    { label: "Ingresos Recurrentes (MRR)", value: "$16.480.000", change: "+12%", up: true, icon: DollarSign },
    { label: "Contratos Activos", value: "225", change: "+5 este mes", up: true, icon: ShieldCheck },
    { label: "Tasa de Renovación", value: "91%", change: "+3% vs mes anterior", up: true, icon: RefreshCcw },
    { label: "Clientes Perdidos", value: "4", change: "-2 vs mes anterior", up: false, icon: Users },
]

const renovacionesPorMes = [
    { mes: "Oct", total: 18 },
    { mes: "Nov", total: 22 },
    { mes: "Dic", total: 15 },
    { mes: "Ene", total: 20 },
    { mes: "Feb", total: 24 },
    { mes: "Mar", total: 28 },
]

const maxRenovaciones = Math.max(...renovacionesPorMes.map(r => r.total))

const serviciosMasVendidos = [
    { nombre: "Monitoreo Alarma", contratos: 124, porcentaje: 55 },
    { nombre: "Mantenimiento CCTV", contratos: 86, porcentaje: 38 },
    { nombre: "Guardias 24/7", contratos: 15, porcentaje: 7 },
]

const segmentos = [
    { nombre: "Hogar / Consorcio", color: "bg-blue-500", porcentaje: 42 },
    { nombre: "Retail / Comercio", color: "bg-violet-500", porcentaje: 28 },
    { nombre: "Industria / Logística", color: "bg-amber-500", porcentaje: 20 },
    { nombre: "Agro / Rural", color: "bg-emerald-500", porcentaje: 10 },
]

export default function ReportesPage() {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Reportes Operativos</h2>
                    <p className="text-slate-500">Resumen ejecutivo — Marzo 2026 · Moneda: ARS</p>
                </div>
                <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
                    <Download size={16} />
                    Exportar PDF
                </button>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {kpis.map((kpi) => (
                    <div key={kpi.label} className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                        <div className="flex items-center justify-between mb-3">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{kpi.label}</p>
                            <div className="h-8 w-8 bg-slate-50 rounded-lg flex items-center justify-center">
                                <kpi.icon size={18} className="text-slate-500" />
                            </div>
                        </div>
                        <p className="text-3xl font-bold text-slate-900 mb-1">{kpi.value}</p>
                        <div className="flex items-center gap-1">
                            {kpi.up ? (
                                <TrendingUp size={14} className="text-emerald-500" />
                            ) : (
                                <TrendingDown size={14} className="text-red-500" />
                            )}
                            <span className={`text-xs font-semibold ${kpi.up ? "text-emerald-600" : "text-red-500"}`}>
                                {kpi.change}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Renovaciones por mes */}
                <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                    <h3 className="font-bold text-slate-900 mb-6">Renovaciones por Mes</h3>
                    <div className="flex items-end gap-3 h-40">
                        {renovacionesPorMes.map((r) => (
                            <div key={r.mes} className="flex-1 flex flex-col items-center gap-2">
                                <span className="text-xs font-bold text-slate-500">{r.total}</span>
                                <div
                                    className="w-full bg-blue-600 rounded-t-md transition-all"
                                    style={{ height: `${(r.total / maxRenovaciones) * 100}%` }}
                                />
                                <span className="text-[10px] text-slate-400 font-medium">{r.mes}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Distribución por segmento */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                    <h3 className="font-bold text-slate-900 mb-6">Clientes por Segmento</h3>
                    <div className="space-y-4">
                        {segmentos.map((s) => (
                            <div key={s.nombre}>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="font-medium text-slate-700">{s.nombre}</span>
                                    <span className="font-bold text-slate-900">{s.porcentaje}%</span>
                                </div>
                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <div className={`h-full ${s.color} rounded-full`} style={{ width: `${s.porcentaje}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Servicios más contratados */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="font-bold text-slate-900 mb-6">Servicios más Contratados</h3>
                <div className="space-y-5">
                    {serviciosMasVendidos.map((s) => (
                        <div key={s.nombre} className="flex items-center gap-4">
                            <span className="w-44 text-sm font-medium text-slate-700 shrink-0">{s.nombre}</span>
                            <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-slate-900 rounded-full" style={{ width: `${s.porcentaje}%` }} />
                            </div>
                            <span className="text-sm font-bold text-slate-900 w-10 text-right">{s.contratos}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
