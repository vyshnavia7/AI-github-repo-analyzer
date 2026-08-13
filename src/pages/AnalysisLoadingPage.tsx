import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnalysisProgress } from '../components/AnalysisProgress'

export function AnalysisLoadingPage() {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = window.setTimeout(() => navigate('/analysis/facebook-react'), 2200)
    return () => window.clearTimeout(timer)
  }, [navigate])

  return (
    <div className="page-stack narrow">
      <AnalysisProgress repo="facebook/react" progress={68} />
    </div>
  )
}
