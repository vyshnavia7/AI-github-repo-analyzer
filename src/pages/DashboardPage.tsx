import { ArrowRight, GitBranch, ShieldCheck, Sparkles } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { MetricCard } from '../components/MetricCard'
import { RepositoryInput } from '../components/RepositoryInput'
import { dashboardMetrics, recentRepositories } from '../mocks/repositoryData'

export function DashboardPage() {
  const navigate = useNavigate()

  return (
    <div className="page-stack">
      <section className="hero-panel">
        <div className="hero-panel__content">
          <div className="eyebrow">AI-powered repository intelligence</div>
          <h1>Understand Any Codebase in Minutes.</h1>
          <p className="hero-panel__subtitle">
            AI-powered repository analysis that turns complex codebases into clear technical insights.
          </p>

          <RepositoryInput value="https://github.com/username/repository" onSubmit={() => navigate('/loading')} />

          <div className="hero-meta">
            <span className="meta-icon"><ShieldCheck size={14} /></span>
            Public GitHub repositories supported
          </div>
        </div>
      </section>

      <section className="metrics-grid">
        {dashboardMetrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </section>

      <section className="panel-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Recent activity</p>
            <h2>Recent Repository Analyses</h2>
          </div>
          <Link to="/reports" className="text-link">View all <ArrowRight size={16} /></Link>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Repository</th>
                <th>Language</th>
                <th>Files</th>
                <th>Health Score</th>
                <th>Status</th>
                <th>Last Analyzed</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {recentRepositories.map((repo) => (
                <tr key={repo.id}>
                  <td>
                    <div className="repo-cell">
                      <div className="tiny-icon"><GitBranch size={14} /></div>
                      {repo.fullName}
                    </div>
                  </td>
                  <td>{repo.language}</td>
                  <td>{repo.files.toLocaleString()}</td>
                  <td><span className="score-badge">{repo.healthScore}</span></td>
                  <td><span className={`status-badge ${repo.status.toLowerCase()}`}>{repo.status}</span></td>
                  <td>{repo.lastAnalyzed}</td>
                  <td><Link to={`/analysis/${repo.id}`} className="text-link">View Analysis <ArrowRight size={14} /></Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="feature-rail">
        <div className="mini-feature">
          <Sparkles size={18} />
          <div>
            <strong>Architecture Analysis</strong>
            <span>Map service boundaries and module flow</span>
          </div>
        </div>
        <div className="mini-feature">
          <ShieldCheck size={18} />
          <div>
            <strong>Security Review</strong>
            <span>Find high-risk issues and remediation gaps</span>
          </div>
        </div>
      </section>
    </div>
  )
}
