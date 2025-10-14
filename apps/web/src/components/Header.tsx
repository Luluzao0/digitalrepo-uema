import { useNavigate } from 'react-router-dom'
import { LogOut, Bell, Menu, Moon, Sun } from 'lucide-react'
import { useAuthStore } from '../stores/authStore'

interface HeaderProps {
  darkMode: boolean
  onToggleDarkMode: () => void
  onToggleSidebar: () => void
}

export function Header({ darkMode, onToggleDarkMode, onToggleSidebar }: HeaderProps) {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="
      bg-white dark:bg-neutral-900
      border-b border-neutral-200 dark:border-neutral-800
      sticky top-0 z-50
    ">
      <div className="px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Left Section */}
          <div className="flex items-center gap-4">
            <button
              onClick={onToggleSidebar}
              className="
                p-2 rounded-lg
                text-neutral-600 dark:text-neutral-400
                hover:bg-neutral-100 dark:hover:bg-neutral-800
              "
            >
              <Menu size={20} />
            </button>
            
            <h1 className="text-lg font-semibold text-neutral-900 dark:text-white">
              Repositório Digital - UEMA
            </h1>
          </div>

          <div className="flex-1" />
          
          {/* Right Section */}
          <div className="flex items-center gap-2">
            {/* Dark Mode Toggle */}
            <button
              onClick={onToggleDarkMode}
              className="
                p-2 rounded-lg
                text-neutral-600 dark:text-neutral-400
                hover:bg-neutral-100 dark:hover:bg-neutral-800
              "
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Notifications */}
            <button className="
              p-2 rounded-lg
              text-neutral-600 dark:text-neutral-400
              hover:bg-neutral-100 dark:hover:bg-neutral-800
            ">
              <Bell size={18} />
            </button>

            {/* User Menu */}
            <div className="flex items-center gap-3 ml-3 pl-3 border-l border-neutral-200 dark:border-neutral-800">
              <div className="text-right">
                <p className="text-sm font-medium text-neutral-900 dark:text-white">
                  {user?.name || 'Usuário'}
                </p>
                <p className="text-xs text-neutral-500">
                  {user?.sector || 'Setor'}
                </p>
              </div>

              <button
                onClick={handleLogout}
                className="
                  p-2 rounded-lg
                  text-neutral-600 dark:text-neutral-400
                  hover:bg-neutral-100 dark:hover:bg-neutral-800
                "
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
