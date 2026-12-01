import type { ReactNode } from 'react'

interface ChartCardProps { title: string; description: string; children: ReactNode; className?: string }

export function ChartCard({ title, description, children, className = '' }: ChartCardProps) {
  return (
    <section className={`rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 ${className}`}>
      <header className="mb-3">
        <h2 className="text-base font-semibold text-slate-900">{title}</h2>
        <p className="mt-1 text-xs text-slate-500">{description}</p>
      </header>
      {children}
    </section>
  )
}
