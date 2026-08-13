import { useEffect, useState } from 'react'
import { AIInsightCard } from '../components/AIInsightCard'
import { getAIInsights } from '../services/repositoryService'
import type { AIInsight } from '../types'

export function AIInsightsPage() {
  const [insights, setInsights] = useState<AIInsight[]>([])

  useEffect(() => {
    getAIInsights().then(setInsights)
  }, [])

  return (
    <div className="page-stack">
      <section className="panel-card">
        <div className="section-heading compact">
          <div>
            <p className="eyebrow">AI intelligence</p>
            <h2>AI Insights</h2>
          </div>
        </div>

        <div className="insight-list">
          {insights.length > 0 ? insights.map((insight) => <AIInsightCard key={insight.id} insight={insight} />) : <div className="empty-state">Loading insights...</div>}
        </div>
      </section>
    </div>
  )
}
