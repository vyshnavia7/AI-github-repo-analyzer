import { useMemo, useState } from 'react'
import ReactFlow, { Background, MiniMap, Position, type Node, type Edge } from 'reactflow'
import 'reactflow/dist/style.css'

const initialNodes: Node[] = [
  { id: 'ui', position: { x: 160, y: 100 }, data: { label: 'React UI' }, sourcePosition: Position.Right, targetPosition: Position.Left },
  { id: 'api', position: { x: 420, y: 100 }, data: { label: 'API Layer' }, sourcePosition: Position.Right, targetPosition: Position.Left },
  { id: 'services', position: { x: 680, y: 100 }, data: { label: 'Services' }, sourcePosition: Position.Right, targetPosition: Position.Left },
  { id: 'db', position: { x: 940, y: 100 }, data: { label: 'Database' }, sourcePosition: Position.Right, targetPosition: Position.Left },
]

const initialEdges: Edge[] = [
  { id: 'e1', source: 'ui', target: 'api', animated: true },
  { id: 'e2', source: 'api', target: 'services', animated: true },
  { id: 'e3', source: 'services', target: 'db', animated: true },
]

export function ArchitectureGraph() {
  const [selectedNode, setSelectedNode] = useState<string>('ui')

  const details = useMemo(() => ({
    ui: {
      name: 'React UI',
      purpose: 'Component rendering and state orchestration',
      files: ['src/components', 'src/pages', 'src/hooks'],
      dependencies: ['React renderer', 'State management', 'Router'],
      responsibilities: ['Stateful screens', 'User flows', 'Interaction handling'],
    },
    api: {
      name: 'API Layer',
      purpose: 'Boundary between external clients and internal services',
      files: ['src/services', 'src/api', 'src/routes'],
      dependencies: ['HTTP clients', 'Auth middleware', 'Validation'],
      responsibilities: ['Request normalization', 'Authentication', 'Validation'],
    },
    services: {
      name: 'Services',
      purpose: 'Business logic orchestration and domain operations',
      files: ['src/services', 'src/domain', 'src/validators'],
      dependencies: ['API layer', 'Database layer'],
      responsibilities: ['Business workflows', 'Domain logic', 'Shared operations'],
    },
    db: {
      name: 'Database',
      purpose: 'Persistence and query coordination',
      files: ['src/db', 'src/repositories', 'src/migrations'],
      dependencies: ['PostgreSQL', 'ORM', 'Primitives'],
      responsibilities: ['Data access', 'Transactions', 'Schema integrity'],
    },
  }), [])

  const nodeInfo = details[selectedNode as keyof typeof details]

  return (
    <div className="architecture-layout">
      <div className="architecture-graph">
        <ReactFlow
          fitView
          nodes={initialNodes.map((node) => ({
            ...node,
            data: { ...node.data, onClick: () => setSelectedNode(node.id) },
            className: selectedNode === node.id ? 'selected-node' : '',
          }))}
          edges={initialEdges}
          onNodeClick={(_, node) => setSelectedNode(node.id)}
          proOptions={{ hideAttribution: true }}
        >
          <MiniMap pannable />
          <Background color="#2b2f38" gap={16} />
        </ReactFlow>
      </div>

      <div className="architecture-inspector">
        <h3>{nodeInfo.name}</h3>
        <p>{nodeInfo.purpose}</p>

        <div className="inspector-section">
          <label>Files</label>
          <ul>{nodeInfo.files.map((file) => <li key={file}>{file}</li>)}</ul>
        </div>

        <div className="inspector-section">
          <label>Dependencies</label>
          <ul>{nodeInfo.dependencies.map((dep) => <li key={dep}>{dep}</li>)}</ul>
        </div>

        <div className="inspector-section">
          <label>Responsibilities</label>
          <ul>{nodeInfo.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}</ul>
        </div>
      </div>
    </div>
  )
}
