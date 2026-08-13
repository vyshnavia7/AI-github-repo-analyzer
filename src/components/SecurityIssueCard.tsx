import { ChevronDown, ShieldAlert } from 'lucide-react'
import { useState } from 'react'
import type { SecurityIssue } from '../types'

export function SecurityIssueCard({ issue }: { issue: SecurityIssue }) {
  const [open, setOpen] = useState(false)

  return (
    <div className={`security-card ${issue.severity.toLowerCase()}`}>
      <button type="button" className="security-card__trigger" onClick={() => setOpen((v) => !v)}>
        <div className="security-card__title">
          <ShieldAlert size={16} />
          <span>{issue.title}</span>
        </div>
        <div className="security-card__meta">
          <span className="severity-badge severity--critical">{issue.severity}</span>
          <ChevronDown className={open ? 'rotated' : ''} size={16} />
        </div>
      </button>

      {open && (
        <div className="security-card__body">
          <div className="security-card__detail"><label>File</label><span>{issue.file}</span></div>
          <div className="security-card__detail"><label>Description</label><p>{issue.description}</p></div>
          <div className="security-card__detail"><label>Why it matters</label><p>{issue.whyItMatters}</p></div>
          <div className="security-card__detail"><label>Suggested fix</label><p>{issue.suggestedFix}</p></div>
        </div>
      )}
    </div>
  )
}
