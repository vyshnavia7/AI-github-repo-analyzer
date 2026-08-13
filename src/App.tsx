import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import { AppLayout } from './components/AppLayout'
import { AIInsightsPage } from './pages/AIInsightsPage'
import { AnalyzePage } from './pages/AnalyzePage'
import { AnalysisLoadingPage } from './pages/AnalysisLoadingPage'
import { ArchitecturePage } from './pages/ArchitecturePage'
import { CodebasePage } from './pages/CodebasePage'
import { DashboardPage } from './pages/DashboardPage'
import { DependenciesPage } from './pages/DependenciesPage'
import { DocumentationPage } from './pages/DocumentationPage'
import { QualityPage } from './pages/QualityPage'
import { RepositoryOverviewPage } from './pages/RepositoryOverviewPage'
import { ReportsPage } from './pages/ReportsPage'
import { SecurityPage } from './pages/SecurityPage'
import { SettingsPage } from './pages/SettingsPage'
import { TestingPage } from './pages/TestingPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/analyze" element={<AnalyzePage />} />
          <Route path="/analysis/:repoId" element={<RepositoryOverviewPage />} />
          <Route path="/analysis/:repoId/architecture" element={<ArchitecturePage />} />
          <Route path="/analysis/:repoId/codebase" element={<CodebasePage />} />
          <Route path="/analysis/:repoId/dependencies" element={<DependenciesPage />} />
          <Route path="/analysis/:repoId/security" element={<SecurityPage />} />
          <Route path="/analysis/:repoId/quality" element={<QualityPage />} />
          <Route path="/analysis/:repoId/testing" element={<TestingPage />} />
          <Route path="/analysis/:repoId/documentation" element={<DocumentationPage />} />
          <Route path="/analysis/:repoId/ai-insights" element={<AIInsightsPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
        <Route path="/loading" element={<AnalysisLoadingPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
