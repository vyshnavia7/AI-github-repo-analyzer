import { BarChart, Bar, CartesianGrid, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts'

const chartData = [
  { name: 'Unit', value: 84 },
  { name: 'Integration', value: 71 },
  { name: 'E2E', value: 62 },
  { name: 'Coverage', value: 76 },
]

export function TestingPage() {
  return (
    <div className="page-stack">
      <section className="panel-card testing-grid">
        <div className="metric-mini">
          <span>Test Files</span>
          <strong>184</strong>
        </div>
        <div className="metric-mini">
          <span>Test Cases</span>
          <strong>2,840</strong>
        </div>
        <div className="metric-mini">
          <span>Coverage</span>
          <strong>76%</strong>
        </div>
        <div className="metric-mini">
          <span>Untested Modules</span>
          <strong>11</strong>
        </div>
      </section>

      <section className="panel-card chart-panel">
        <div className="section-heading compact">
          <div>
            <p className="eyebrow">Test suite</p>
            <h2>Testing Overview</h2>
          </div>
        </div>
        <div className="chart-wrap">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#31363f" vertical={false} />
              <XAxis dataKey="name" stroke="#8b93a7" />
              <YAxis stroke="#8b93a7" />
              <Tooltip />
              <Bar dataKey="value" fill="#7c3aed" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  )
}
