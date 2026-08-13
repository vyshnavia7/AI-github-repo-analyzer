import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import type { AIInsight } from '../types'

export function AIInsightCard({ insight }: { insight: AIInsight }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="ai-insight-card">
      <button type="button" className="ai-insight-card__trigger" onClick={() => setOpen((value) => !value)}>
        <div>
          <div className="insight-meta">
            <span>{insight.category}</span>
            <span className="severity-badge severity--medium">{insight.severity}</span>
          </div>
          <h4>{insight.title}</h4>
        </div>
        <ChevronDown className={open ? 'rotated' : ''} size={16} />
      </button>

      {open && (
        <div className="ai-insight-card__body">
          <p>{insight.description}</p>
          <div className="insight-grid">
            <div><label>Impact</label><strong>{insight.impact}</strong></div>
            <div><label>Recommendation</label><strong>{insight.recommendation}</strong></div>
          </div>
        </div>
      )}
    </div>
  )
}
