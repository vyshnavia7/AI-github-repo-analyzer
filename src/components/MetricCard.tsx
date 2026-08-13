import * as Icons from 'lucide-react'

interface MetricCardProps {
  label: string
  value: string
  delta: string
  icon: string
}

const iconMap = {
  FolderGit2: Icons.FolderGit2,
  Files: Icons.Files,
  Code2: Icons.Code2,
  AlertTriangle: Icons.AlertTriangle,
} as const

export function MetricCard({ label, value, delta, icon }: MetricCardProps) {
  const Icon = iconMap[icon as keyof typeof iconMap] ?? Icons.Gauge

  return (
    <div className="metric-card">
      <div className="metric-card__header">
        <div className="metric-card__icon">
          <Icon size={18} />
        </div>
        <span className="metric-card__delta positive">{delta}</span>
      </div>
      <div className="metric-card__value">{value}</div>
      <div className="metric-card__label">{label}</div>
    </div>
  )
}
