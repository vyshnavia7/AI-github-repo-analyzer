import { FileText, FileUp } from 'lucide-react'

interface ReportCardProps {
  title: string
  generatedAt: string
  healthScore: number
}

export function ReportCard({ title, generatedAt, healthScore }: ReportCardProps) {
  return (
    <div className="report-card">
      <div className="report-card__header">
        <FileText size={18} />
        <div>
          <h3>{title}</h3>
          <p>Generated {generatedAt}</p>
        </div>
      </div>
      <div className="report-card__score">{healthScore}/100 Health Score</div>
      <div className="report-card__actions">
        <button type="button" className="secondary-button">View</button>
        <button type="button" className="secondary-button">Generate</button>
        <button type="button" className="primary-button"><FileUp size={14} /> Export</button>
      </div>
    </div>
  )
}
