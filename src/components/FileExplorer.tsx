import { useState } from 'react'
import { FolderTree, MessageSquareText } from 'lucide-react'
import type { FileItem } from '../types'

interface FileExplorerProps {
  files: FileItem[]
}

export function FileExplorer({ files }: FileExplorerProps) {
  const [selectedFile] = useState<FileItem | null>(files[0] ?? null)

  return (
    <div className="file-explorer">
      <div className="file-explorer__sidebar">
        <div className="explorer-header">
          <FolderTree size={16} />
          <span>src/</span>
        </div>
        <ul className="explorer-tree">
          <li><span>src/</span>
            <ul>
              <li>components/</li>
              <li>pages/</li>
              <li>services/</li>
              <li>hooks/</li>
              <li>utils/</li>
              <li>App.tsx</li>
            </ul>
          </li>
          <li>tests/</li>
          <li>package.json</li>
          <li>README.md</li>
          <li>tsconfig.json</li>
        </ul>
      </div>

      <div className="file-explorer__panel">
        {selectedFile ? (
          <>
            <div className="file-panel-header">
              <div>
                <h3>{selectedFile.name}</h3>
                <p>{selectedFile.path}</p>
              </div>
              <button type="button" className="primary-button small"> <MessageSquareText size={14} /> Explain with AI</button>
            </div>

            <div className="file-metrics">
              <div><span>Language</span><strong>{selectedFile.language}</strong></div>
              <div><span>Lines</span><strong>{selectedFile.lines}</strong></div>
              <div><span>Functions</span><strong>{selectedFile.functions}</strong></div>
              <div><span>Classes</span><strong>{selectedFile.classes}</strong></div>
              <div><span>Imports</span><strong>{selectedFile.imports.length}</strong></div>
              <div><span>Complexity</span><strong>{selectedFile.complexity}</strong></div>
            </div>

            <pre className="file-content">{selectedFile.content}</pre>
          </>
        ) : (
          <div className="empty-state compact">No file selected</div>
        )}
      </div>
    </div>
  )
}
