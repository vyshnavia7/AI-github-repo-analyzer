import { ShieldCheck, Sparkles, LockKeyhole, Database, TestTube2, BookOpenText, BrainCircuit } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { RepositoryInput } from '../components/RepositoryInput'

const capabilities = [
  { title: 'Architecture Analysis', icon: Sparkles },
  { title: 'Code Quality', icon: ShieldCheck },
  { title: 'Security', icon: LockKeyhole },
  { title: 'Dependencies', icon: Database },
  { title: 'Testing', icon: TestTube2 },
  { title: 'Documentation', icon: BookOpenText },
  { title: 'AI Insights', icon: BrainCircuit },
]

export function AnalyzePage() {
  const navigate = useNavigate()

  return (
    <div className="page-stack narrow">
      <section className="panel-card analyze-card">
        <p className="eyebrow">Repository intelligence</p>
        <h1>Analyze Repository</h1>
        <p className="subtitle">Enter a GitHub repository URL to generate a comprehensive AI-powered codebase analysis.</p>

        <RepositoryInput buttonLabel="Start Analysis" compact onSubmit={() => navigate('/loading')} />

        <div className="capability-grid">
          {capabilities.map(({ title, icon: Icon }) => (
            <div key={title} className="capability-card">
              <div className="capability-icon"><Icon size={16} /></div>
              <span>{title}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
