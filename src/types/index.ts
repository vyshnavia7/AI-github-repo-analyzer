export type ThemeMode = 'light' | 'dark' | 'system'

export type RepoStatus = 'Completed' | 'Analyzing' | 'Failed'

export type Severity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'

export interface Repository {
  id: string
  name: string
  fullName: string
  owner: string
  description: string
  language: string
  stars: number
  forks: number
  issues: number
  license: string
  healthScore: number
  status: RepoStatus
  lastAnalyzed: string
  files: number
  url: string
  defaultBranch: string
}

export interface MetricCardItem {
  label: string
  value: string
  delta: string
  icon: string
}

export interface Technology {
  name: string
  category: 'Languages' | 'Frontend' | 'Backend' | 'Database' | 'Infrastructure'
  icon: string
}

export interface FileItem {
  id: string
  name: string
  path: string
  language: string
  lines: number
  functions: number
  classes: number
  imports: string[]
  complexity: number
  content: string
}

export interface DependencyItem {
  name: string
  current: string
  latest: string
  type: 'Production' | 'Development'
  risk: 'Low' | 'Medium' | 'High'
  status: 'Up to date' | 'Outdated' | 'Vulnerable'
}

export interface SecurityIssue {
  id: string
  title: string
  severity: Severity
  file: string
  description: string
  whyItMatters: string
  suggestedFix: string
}

export interface QualityIssue {
  id: string
  title: string
  severity: 'Critical' | 'High' | 'Medium' | 'Low'
  impact: string
  recommendation: string
}

export interface AIInsight {
  id: string
  category: string
  severity: Severity
  title: string
  description: string
  impact: string
  recommendation: string
}

export interface ArchitectureNodeData {
  name: string
  purpose: string
  files: string[]
  dependencies: string[]
  responsibilities: string[]
}

export interface ArchitecturePattern {
  name: string
}

export interface AnalysisSummary {
  repoId: string
  repoName: string
  overview: string
  summary: string
  healthScore: number
  healthLabel: string
  scoreBreakdown: Array<{ name: string; value: number; color: string }>
  technologies: Technology[]
  architecturePatterns: ArchitecturePattern[]
  architectureNodes: Array<{
    id: string
    label: string
    x: number
    y: number
    data: ArchitectureNodeData
  }>
  aiInsights: AIInsight[]
  securityIssues: SecurityIssue[]
  dependencies: DependencyItem[]
  qualityIssues: QualityIssue[]
  repoFiles: FileItem[]
  report: Report
}

export interface Report {
  id: string
  title: string
  generatedAt: string
  healthScore: number
  executiveSummary: string
  architecture: string
  codeQuality: string
  security: string
  dependencies: string
  testing: string
  documentation: string
  recommendations: string[]
}

export interface ChatMessage {
  id: string
  role: 'assistant' | 'user'
  text: string
  fileRefs?: string[]
}
