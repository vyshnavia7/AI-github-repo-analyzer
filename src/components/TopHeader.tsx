import { Bell, Search } from 'lucide-react'

export function TopHeader() {
  return (
    <header className="top-header">
      <div className="top-header__search">
        <Search size={15} />
        <input type="text" placeholder="Search repositories, files, insights..." />
      </div>
      <div className="top-header__actions">
        <button type="button" className="icon-button" aria-label="Notifications">
          <Bell size={16} />
        </button>
      </div>
    </header>
  )
}
