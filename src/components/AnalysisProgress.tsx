import { Check, Circle, LoaderCircle } from 'lucide-react'

interface AnalysisProgressProps {
  repo: string
  progress: number
}

const stages = [
  'Connecting to GitHub',
  'Fetching repository',
  'Scanning file structure',
  'Detecting technologies',
  'Mapping architecture',
  'Analyzing code quality',
  'Checking security',
  'Analyzing dependencies',
  'Generating AI insights',
]

export function AnalysisProgress({ repo, progress }: AnalysisProgressProps) {
  return (
    <div className="analysis-progress">
      <div className="analysis-progress__heading">
        <div>
          <p className="eyebrow">Repository analysis</p>
          <h2>Analyzing Repository</h2>
        </div>
        <div className="progress-pill">{progress}%</div>
      </div>

      <div className="repository-label">{repo}</div>

      <div className="progress-bar">
        <div className="progress-bar__fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="stage-list">
        {stages.map((stage, index) => {
          const state = index < 5 ? 'done' : index === 5 ? 'active' : 'pending'

          return (
            <div key={stage} className={`stage-item ${state}`}>
              <span className="stage-item__icon">
                {state === 'done' ? <Check size={12} /> : state === 'active' ? <LoaderCircle className="spin" size={12} /> : <Circle size={12} />}
              </span>
              <span>{stage}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
