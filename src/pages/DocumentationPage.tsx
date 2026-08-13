export function DocumentationPage() {
  return (
    <div className="page-stack">
      <section className="panel-card">
        <div className="section-heading compact">
          <div>
            <p className="eyebrow">Documentation</p>
            <h2>Documentation Score</h2>
          </div>
        </div>

        <div className="docs-summary">
          <div className="docs-score">79 / 100</div>
          <div className="docs-list">
            <span>README</span>
            <span>Setup instructions</span>
            <span>API documentation</span>
            <span>Contribution guide</span>
            <span>Code comments</span>
          </div>
        </div>

        <div className="ai-recommendation">
          <h3>AI Recommendation</h3>
          <p>Improve contributor onboarding, add architecture diagrams, and expand endpoint-specific examples for new team members.</p>
          <button type="button" className="primary-button">Improve Documentation</button>
        </div>
      </section>
    </div>
  )
}
