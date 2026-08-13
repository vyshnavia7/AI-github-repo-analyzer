import { ReportCard } from '../components/ReportCard'

const reportData = [
  { title: 'Repository Analysis Report', generatedAt: 'Aug 13, 2026', healthScore: 87 },
  { title: 'Architecture Review', generatedAt: 'Aug 10, 2026', healthScore: 91 },
  { title: 'Security Audit', generatedAt: 'Aug 08, 2026', healthScore: 82 },
]

export function ReportsPage() {
  return (
    <div className="page-stack">
      <section className="panel-card">
        <div className="section-heading compact">
          <div>
            <p className="eyebrow">Reports</p>
            <h2>Repository Analysis Reports</h2>
          </div>
        </div>

        <div className="report-grid">
          {reportData.map((report) => (
            <ReportCard key={report.title} {...report} />
          ))}
        </div>
      </section>

      <section className="panel-card report-preview">
        <div className="section-heading compact">
          <div>
            <p className="eyebrow">Preview</p>
            <h2>Executive Summary</h2>
          </div>
        </div>

        <div className="report-preview__grid">
          <div className="report-section">
            <h3>Architecture</h3>
            <p>The repository uses a layered architecture that separates rendering, service orchestration, and persistence boundaries, supporting clear ownership and maintainability.</p>
          </div>
          <div className="report-section">
            <h3>Code Quality</h3>
            <p>Modular structure and strong naming patterns are present, with minor refactoring opportunities in validation modules and large utility classes.</p>
          </div>
          <div className="report-section">
            <h3>Security</h3>
            <p>Security posture is above average, but secret lifecycle management and deeper input validation protections should be prioritized.</p>
          </div>
          <div className="report-section">
            <h3>Testing</h3>
            <p>Coverage remains solid, yet a few critical edge behaviors and integration flows still benefit from more explicit automated test coverage.</p>
          </div>
          <div className="report-section">
            <h3>Documentation</h3>
            <p>Developer onboarding is strong but could improve with deeper architecture walkthroughs and more endpoint-level examples.</p>
          </div>
          <div className="report-section">
            <h3>Recommendations</h3>
            <ul>
              <li>Rotate hardcoded tokens and use secure secret storage.</li>
              <li>Consolidate validation rules and schema checks.</li>
              <li>Expand edge-case test coverage and contributor docs.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
