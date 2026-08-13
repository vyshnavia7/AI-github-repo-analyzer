import { ArchitectureGraph } from '../components/ArchitectureGraph'

export function ArchitecturePage() {
  return (
    <div className="page-stack">
      <section className="panel-card">
        <div className="section-heading compact">
          <div>
            <p className="eyebrow">Architecture</p>
            <h2>System Architecture</h2>
          </div>
        </div>
        <ArchitectureGraph />
      </section>

      <section className="panel-card">
        <div className="section-heading compact">
          <div>
            <p className="eyebrow">Patterns</p>
            <h2>Detected Architecture Patterns</h2>
          </div>
        </div>
        <div className="tag-list">
          {['Layered Architecture', 'MVC', 'Repository Pattern', 'Service Pattern', 'REST API'].map((pattern) => (
            <span key={pattern} className="tag-pill">{pattern}</span>
          ))}
        </div>
      </section>
    </div>
  )
}
