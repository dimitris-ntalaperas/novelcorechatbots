interface MetricCardProps {
  title: string
  value: string | number
  subtitle?: string
}

export default function MetricCard({ title, value, subtitle }: MetricCardProps) {
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-200">
      <h3 className="text-sm font-medium text-slate-600 mb-2">{title}</h3>
      <div className="text-3xl font-bold text-primary-text mb-1">{value}</div>
      {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
    </div>
  )
}
