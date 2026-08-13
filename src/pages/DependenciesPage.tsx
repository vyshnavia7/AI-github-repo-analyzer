import { DependencyTable } from '../components/DependencyTable'
import { getDependencies } from '../services/repositoryService'
import { useEffect, useState } from 'react'
import type { DependencyItem } from '../types'

export function DependenciesPage() {
  const [items, setItems] = useState<DependencyItem[]>([])

  useEffect(() => {
    getDependencies().then(setItems)
  }, [])

  return (
    <div className="page-stack">
      <section className="panel-card">
        <div className="section-heading compact">
          <div>
            <p className="eyebrow">Dependencies</p>
            <h2>Dependency Overview</h2>
          </div>
        </div>
        {items.length > 0 ? <DependencyTable data={items} /> : <div className="empty-state">Loading dependencies...</div>}
      </section>
    </div>
  )
}
