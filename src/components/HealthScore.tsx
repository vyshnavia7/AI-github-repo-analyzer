import { RadialBarChart, RadialBar, ResponsiveContainer } from 'recharts'

interface HealthScoreProps {
  score: number
  label?: string
  breakdown?: Array<{ name: string; value: number }>
}

export function HealthScore({ score, label = 'Excellent', breakdown = [] }: HealthScoreProps) {
  const chartData = [{ name: 'score', value: score, fill: '#7c3aed' }]

  return (
    <div className="health-score-card">
      <div className="health-score__dial">
        <ResponsiveContainer width="100%" height={200}>
          <RadialBarChart cx="50%" cy="50%" innerRadius="58%" outerRadius="80%" barSize={18} data={chartData} startAngle={90} endAngle={-270}>
            <RadialBar background dataKey="value" cornerRadius={12} />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="health-score__center">
          <strong>{score}</strong>
          <span>/ 100</span>
        </div>
      </div>
      <div className="health-score__label">{label}</div>

      {breakdown.length > 0 && (
        <div className="score-breakdown">
          {breakdown.map((item) => (
            <div key={item.name} className="score-breakdown__row">
              <span>{item.name}</span>
              <div className="score-breakdown__track">
                <div className="score-breakdown__fill" style={{ width: `${item.value}%` }} />
              </div>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
