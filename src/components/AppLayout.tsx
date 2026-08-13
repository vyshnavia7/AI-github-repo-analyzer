import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { TopHeader } from './TopHeader'

export function AppLayout() {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="content-shell">
        <TopHeader />
        <main className="page-shell">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
