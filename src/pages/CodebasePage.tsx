import { FileExplorer } from '../components/FileExplorer'
import { getRepositoryFiles } from '../services/repositoryService'
import { useEffect, useState } from 'react'
import type { FileItem } from '../types'

export function CodebasePage() {
  const [files, setFiles] = useState<FileItem[]>([])

  useEffect(() => {
    getRepositoryFiles().then(setFiles)
  }, [])

  return (
    <div className="page-stack">
      <section className="panel-card">
        <div className="section-heading compact">
          <div>
            <p className="eyebrow">Codebase</p>
            <h2>Repository Explorer</h2>
          </div>
        </div>

        {files.length > 0 ? <FileExplorer files={files} /> : <div className="empty-state">Loading file tree...</div>}
      </section>
    </div>
  )
}
