import { NavLink } from 'react-router-dom'

const tabs = [
  { label: 'Overview', to: '' },
  { label: 'Architecture', to: 'architecture' },
  { label: 'Codebase', to: 'codebase' },
  { label: 'Dependencies', to: 'dependencies' },
  { label: 'Security', to: 'security' },
  { label: 'Quality', to: 'quality' },
  { label: 'Testing', to: 'testing' },
  { label: 'Documentation', to: 'documentation' },
  { label: 'AI Insights', to: 'ai-insights' },
]

export function AnalysisTabs({ repoId }: { repoId: string }) {
  return (
    <div className="analysis-tabs">
      {tabs.map(({ label, to }) => {
        const path = to ? `/analysis/${repoId}/${to}` : `/analysis/${repoId}`
        return (
          <NavLink key={label} to={path} className={({ isActive }) => (isActive ? 'tab active' : 'tab')}>
            {label}
          </NavLink>
        )
      })}
    </div>
  )
}
