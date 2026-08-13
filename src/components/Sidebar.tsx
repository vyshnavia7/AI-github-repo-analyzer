import { ChevronLeft, ChevronRight, Database, FileText, Gauge, LayoutDashboard, NotebookText, Settings, Sparkles, UserRound } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/analyze', label: 'Analyze Repository', icon: Sparkles },
  { to: '/dashboard', label: 'Recent Analyses', icon: NotebookText },
  { to: '/reports', label: 'Reports', icon: FileText },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside className={collapsed ? 'sidebar collapsed' : 'sidebar'}>
      <div className="sidebar-header">
        <div className="brand-mark">
          <Gauge size={18} />
        </div>
        {!collapsed && <div className="brand-text">RepoLens AI</div>}
        <button type="button" className="collapse-button" onClick={() => setCollapsed((value) => !value)} aria-label="Toggle sidebar">
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink key={label} to={to} className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
            <Icon size={16} />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-card">
          <div className="user-avatar">
            <UserRound size={16} />
          </div>
          {!collapsed && (
            <div className="user-meta">
              <strong>Alex Morgan</strong>
              <small>Product Engineer</small>
            </div>
          )}
        </div>
        {!collapsed && <button className="theme-button" type="button"><Database size={14} /> Dark</button>}
      </div>
    </aside>
  )
}
