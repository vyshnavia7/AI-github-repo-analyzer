import * as Icons from 'lucide-react'

interface TechnologyBadgeProps {
  name: string
  category: string
  icon: string
}

const iconMap = {
  Type: Icons.Type,
  FileCode2: Icons.FileCode2,
  Palette: Icons.Palette,
  LayoutTemplate: Icons.LayoutTemplate,
  Atom: Icons.Atom,
  Rocket: Icons.Rocket,
  Wand2: Icons.Wand2,
  ServerCog: Icons.ServerCog,
  Server: Icons.Server,
  Database: Icons.Database,
  Container: Icons.Container,
  GitBranch: Icons.GitBranch,
} as const

export function TechnologyBadge({ name, category, icon }: TechnologyBadgeProps) {
  const Icon = iconMap[icon as keyof typeof iconMap] ?? Icons.Code2

  return (
    <div className="technology-badge">
      <span className="technology-badge__icon"><Icon size={13} /></span>
      <span>{name}</span>
      <small>{category}</small>
    </div>
  )
}
