"use client"

import { X } from "lucide-react"
import { useEffect } from "react"

type ModalSize = "sm" | "md" | "lg" | "xl"

const sizeClasses: Record<ModalSize, string> = {
    sm: "max-w-sm",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
}

export function Modal({
    title,
    onClose,
    children,
    size = "md",
}: {
    title: string
    onClose: () => void
    children: React.ReactNode
    size?: ModalSize
}) {
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose() }
        document.addEventListener("keydown", handleKey)
        return () => document.removeEventListener("keydown", handleKey)
    }, [onClose])

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
            <div
                className={`relative bg-white rounded-2xl shadow-2xl w-full ${sizeClasses[size]} max-h-[90vh] flex flex-col`}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 shrink-0">
                    <h2 className="text-lg font-bold text-slate-900">{title}</h2>
                    <button
                        onClick={onClose}
                        className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                    >
                        <X size={18} />
                    </button>
                </div>
                <div className="overflow-y-auto flex-1 p-6">{children}</div>
            </div>
        </div>
    )
}

export function SuccessScreen({ mensaje, submensaje }: { mensaje: string, submensaje?: string }) {
    return (
        <div className="flex flex-col items-center justify-center py-12 gap-3">
            <div className="h-16 w-16 rounded-full bg-emerald-100 flex items-center justify-center">
                <svg className="w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
            </div>
            <p className="text-lg font-bold text-slate-900">{mensaje}</p>
            {submensaje && <p className="text-sm text-slate-500">{submensaje}</p>}
        </div>
    )
}

export const inputClass = "w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-900 bg-white"

export function Campo({ label, children, required }: { label: string, children: React.ReactNode, required?: boolean }) {
    return (
        <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                {label}{required && <span className="text-red-400 ml-1">*</span>}
            </label>
            {children}
        </div>
    )
}

export function FormFooter({ onClose, label = "Guardar" }: { onClose: () => void, label?: string }) {
    return (
        <div className="flex gap-3 pt-4 border-t border-slate-100">
            <button
                type="button"
                onClick={onClose}
                className="flex-1 border border-slate-200 text-slate-600 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors"
            >
                Cancelar
            </button>
            <button
                type="submit"
                className="flex-1 bg-blue-600 text-white py-2.5 rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors"
            >
                {label}
            </button>
        </div>
    )
}
