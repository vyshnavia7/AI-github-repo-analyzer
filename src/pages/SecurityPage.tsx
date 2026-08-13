import { useEffect, useState } from 'react'
import { SecurityIssueCard } from '../components/SecurityIssueCard'
import { getSecurityIssues } from '../services/repositoryService'
import type { SecurityIssue } from '../types'

export function SecurityPage() {
  const [issues, setIssues] = useState<SecurityIssue[]>([])

  useEffect(() => {
    getSecurityIssues().then(setIssues)
  }, [])

  return (
    <div className="page-stack">
      <section className="panel-card overview-grid compact-grid">
        <div>
          <p className="eyebrow">Security</p>
          <h2>Security Score: 82 / 100</h2>
        </div>
        <div className="issue-summary">
          <span>Critical 2</span>
          <span>High 5</span>
          <span>Medium 12</span>
          <span>Low 8</span>
        </div>
      </section>

      <section className="panel-card">
        <div className="security-list">
          {issues.length > 0 ? issues.map((issue) => <SecurityIssueCard key={issue.id} issue={issue} />) : <div className="empty-state">Loading security findings...</div>}
        </div>
      </section>
    </div>
  )
}
