import { repositoryAnalysis, recentRepositories } from '../mocks/repositoryData'
import type { AnalysisSummary, ChatMessage, Repository } from '../types'

export async function analyzeRepository(url: string): Promise<{ repo: Repository; analysis: AnalysisSummary }> {
  await new Promise((resolve) => setTimeout(resolve, 650))

  const repo = recentRepositories[0]

  return {
    repo: {
      ...repo,
      fullName: 'facebook/react',
      url,
      description: 'The library for web and native user interfaces.',
    },
    analysis: repositoryAnalysis,
  }
}

export async function getRepositoryAnalysis(repoId: string): Promise<AnalysisSummary> {
  await new Promise((resolve) => setTimeout(resolve, 300))

  return {
    ...repositoryAnalysis,
    repoId,
    repoName: repoId === 'facebook-react' ? 'facebook/react' : repoId,
  }
}

export async function getRepositoryFiles() {
  await new Promise((resolve) => setTimeout(resolve, 200))
  return repositoryAnalysis.repoFiles
}

export async function getSecurityIssues() {
  await new Promise((resolve) => setTimeout(resolve, 220))
  return repositoryAnalysis.securityIssues
}

export async function getDependencies() {
  await new Promise((resolve) => setTimeout(resolve, 200))
  return repositoryAnalysis.dependencies
}

export async function getAIInsights() {
  await new Promise((resolve) => setTimeout(resolve, 240))
  return repositoryAnalysis.aiInsights
}

export async function askRepositoryAI(prompt: string): Promise<ChatMessage[]> {
  await new Promise((resolve) => setTimeout(resolve, 350))

  const baseReplies: ChatMessage[] = [
    {
      id: 'a1',
      role: 'assistant',
      text: 'I reviewed the repository structure and the relevant runtime boundaries. The request flow starts in the API layer, funnels through the service orchestration, and is then resolved by the render and data-access components.',
      fileRefs: ['src/api/routeHandlers.ts', 'src/services/requestPipeline.ts'],
    },
    {
      id: 'a2',
      role: 'assistant',
      text: 'The main build and state orchestration lives in the React renderer and hook runtime, while the service layer isolates business logic from rendering concerns.',
      fileRefs: ['src/React.ts', 'src/hooks/useMemo.ts'],
    },
  ]

  if (prompt.toLowerCase().includes('database')) {
    return [
      {
        id: 'u1',
        role: 'user',
        text: prompt,
      },
      {
        id: 'a1',
        role: 'assistant',
        text: 'The database connection is initialized in the config and connection pool layer, then consumed by the repository services that handle persistence and transactional boundaries.',
        fileRefs: ['src/db/Database.ts', 'src/repositories/UserRepository.ts'],
      },
    ]
  }

  return [
    {
      id: 'u1',
      role: 'user',
      text: prompt,
    },
    ...baseReplies,
  ]
}
