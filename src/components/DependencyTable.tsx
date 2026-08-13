import { useMemo, useState } from 'react'
import type { DependencyItem } from '../types'

interface DependencyTableProps {
  data: DependencyItem[]
}

const filterOptions = ['All', 'Production', 'Development', 'Vulnerable', 'Outdated'] as const

export function DependencyTable({ data }: DependencyTableProps) {
  const [filter, setFilter] = useState<(typeof filterOptions)[number]>('All')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    return data.filter((item) => {
      const matchesFilter =
        filter === 'All' ||
        (filter === 'Production' && item.type === 'Production') ||
        (filter === 'Development' && item.type === 'Development') ||
        (filter === 'Vulnerable' && item.status === 'Vulnerable') ||
        (filter === 'Outdated' && item.status === 'Outdated')

      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase())
      return matchesFilter && matchesSearch
    })
  }, [data, filter, search])

  return (
    <div className="dependency-table-card">
      <div className="table-toolbar">
        <div className="filter-group">
          {filterOptions.map((option) => (
            <button
              key={option}
              type="button"
              className={filter === option ? 'filter-pill active' : 'filter-pill'}
              onClick={() => setFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search packages" className="search-input" />
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Package</th>
              <th>Current</th>
              <th>Latest</th>
              <th>Type</th>
              <th>Risk</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.name}>
                <td>{item.name}</td>
                <td>{item.current}</td>
                <td>{item.latest}</td>
                <td>{item.type}</td>
                <td><span className={`risk-badge ${item.risk.toLowerCase()}`}>{item.risk}</span></td>
                <td><span className={`status-badge ${item.status.toLowerCase().replace(/\s+/g, '-')}`}>{item.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
