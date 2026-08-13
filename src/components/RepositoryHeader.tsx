import { ExternalLink, GitBranch, Star } from 'lucide-react'

interface RepositoryHeaderProps {
  repoName: string
  url: string
  stars: number
  forks: number
  issues: number
  language: string
  license: string
}

export function RepositoryHeader({ repoName, url, stars, forks, issues, language, license }: RepositoryHeaderProps) {
  return (
    <div className="repository-header-card">
      <div className="repository-header-card__main">
        <div className="repo-icon">
          <GitBranch size={18} />
        </div>
        <div>
          <h2>{repoName}</h2>
          <p>{url}</p>
        </div>
      </div>

      <div className="repository-metadata">
        <span><Star size={12} /> {stars.toLocaleString()} Stars</span>
        <span>{forks.toLocaleString()} Forks</span>
        <span>{issues.toLocaleString()} Issues</span>
        <span>{language}</span>
        <span>{license}</span>
      </div>

      <div className="header-actions">
        <button type="button" className="secondary-button">Re-analyze</button>
        <button type="button" className="primary-button"><ExternalLink size={14} /> Export Report</button>
      </div>
    </div>
  )
}
