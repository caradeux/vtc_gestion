import Link from "next/link"
import { Shield, ArrowRight } from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-900 text-white selection:bg-blue-500/30">
      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <div className="mb-8 p-4 bg-blue-600/10 rounded-2xl border border-blue-500/20 animate-pulse">
          <Shield size={48} className="text-blue-500" />
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
          VTC SEGURIDAD
        </h1>

        <p className="max-w-xl text-lg md:text-xl text-slate-400 mb-10 leading-relaxed">
          Sistema de gestión operativa de alta seguridad.
          Control de servicios, contratos y renovaciones en tiempo real.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-20 w-full max-w-md">
          <Link
            href="/gestion"
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition-all transform hover:scale-[1.02] flex items-center justify-center group"
          >
            Acceso Gestión
            <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/login"
            className="flex-1 bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-xl font-bold transition-all border border-slate-700 flex items-center justify-center"
          >
            Iniciar Sesión
          </Link>
        </div>

        {/* Features Preview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-5xl">
          <FeatureCard
            title="Contratos Activos"
            desc="Visualización completa de la cartera de clientes y servicios recurrentes."
          />
          <FeatureCard
            title="Alertas de Renovación"
            desc="Sistema inteligente de notificaciones para contratos por vencer."
          />
          <FeatureCard
            title="Cotizador Técnico"
            desc="Generación de propuestas detalladas para upgrades de seguridad."
          />
        </div>
      </main>

      <footer className="p-8 border-t border-slate-800 text-slate-500 text-sm flex justify-between items-center">
        <span>© 2024 VTC Seguridad. Privado y Confidencial.</span>
        <div className="flex gap-4">
          <span className="hover:text-blue-400 cursor-pointer">Seguridad</span>
          <span className="hover:text-blue-400 cursor-pointer">Soporte</span>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-blue-500/50 transition-colors group">
      <h3 className="text-lg font-bold mb-2 group-hover:text-blue-400 transition-colors">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
    </div>
  )
}
