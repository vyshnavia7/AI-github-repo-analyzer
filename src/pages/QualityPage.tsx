import { useEffect, useState } from 'react'
import type { QualityIssue } from '../types'
import { getRepositoryAnalysis } from '../services/repositoryService'

export function QualityPage() {
  const [issues, setIssues] = useState<QualityIssue[]>([])

  useEffect(() => {
    getRepositoryAnalysis('facebook-react').then((analysis) => setIssues(analysis.qualityIssues))
  }, [])

  return (
    <div className="page-stack">
      <section className="panel-card quality-grid">
        <div className="quality-card">
          <span>Code Smells</span>
          <strong>12</strong>
        </div>
        <div className="quality-card">
          <span>Duplicate Code</span>
          <strong>4</strong>
        </div>
        <div className="quality-card">
          <span>Complex Functions</span>
          <strong>7</strong>
        </div>
        <div className="quality-card">
          <span>Large Files</span>
          <strong>9</strong>
        </div>
        <div className="quality-card">
          <span>Maintainability</span>
          <strong>90</strong>
        </div>
        <div className="quality-card">
          <span>Technical Debt</span>
          <strong>14d</strong>
        </div>
      </section>

      <section className="panel-card">
        <div className="section-heading compact">
          <div>
            <p className="eyebrow">Prioritized issues</p>
            <h2>Code Quality Findings</h2>
          </div>
        </div>

        <div className="issue-list">
          {issues.map((issue) => (
            <div key={issue.id} className="issue-item">
              <div className="issue-item__header">
                <span className={`severity-pill ${issue.severity.toLowerCase()}`}>{issue.severity}</span>
                <strong>{issue.title}</strong>
              </div>
              <div className="issue-item__row"><label>Problem</label><span>{issue.title}</span></div>
              <div className="issue-item__row"><label>Impact</label><span>{issue.impact}</span></div>
              <div className="issue-item__row"><label>Recommendation</label><span>{issue.recommendation}</span></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
