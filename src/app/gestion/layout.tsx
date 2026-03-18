import { SidebarNav } from "./SidebarNav"

export default function GestionLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex h-screen bg-slate-50">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 text-white flex flex-col">
                <div className="p-6 border-b border-slate-800">
                    <h1 className="text-xl font-bold tracking-tight text-blue-400">VTC SEGURIDAD</h1>
                    <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider">Gestión Operativa</p>
                </div>
                <SidebarNav />
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden">
                <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8">
                    <div className="flex items-center space-x-2">
                        <div className="h-2 w-2 rounded-full bg-emerald-400"></div>
                        <span className="text-sm font-medium text-slate-500">Sistema en línea</span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <span className="text-sm text-slate-500">Administrador</span>
                        <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
                            AD
                        </div>
                    </div>
                </header>

                <section className="flex-1 overflow-y-auto p-8">
                    {children}
                </section>
            </main>
        </div>
    )
}
