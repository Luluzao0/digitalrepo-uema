import { NavLink } from 'react-router-dom'
import { Home, FileText, Folder, Building2, Search, Bot, LayoutDashboard } from 'lucide-react'

const menuItems = [
  { icon: Home, label: 'Início', path: '/' },
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: FileText, label: 'Documentos', path: '/documents' },
  { icon: Folder, label: 'Processos', path: '/processes' },
  { icon: Building2, label: 'Setores', path: '/sectors' },
  { icon: Search, label: 'Buscar', path: '/search' },
  { icon: Bot, label: 'Assistente IA', path: '/ai-assistant' },
]

interface SidebarProps {
  isOpen: boolean
}

export function Sidebar({ isOpen }: SidebarProps) {
  if (!isOpen) return null

  return (
    <aside className="
      w-64 
      bg-white dark:bg-neutral-900
      border-r border-neutral-200 dark:border-neutral-800
      fixed h-[calc(100vh-57px)] top-[57px] left-0 
      overflow-y-auto
    ">
      <nav className="p-3">
        {/* Menu Items */}
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `
                    flex items-center gap-3
                    px-3 py-2.5 rounded-lg
                    text-sm font-medium
                    transition-colors
                    ${isActive
                      ? 'bg-primary-500 text-white'
                      : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                    }
                  `
                }
              >
                <item.icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
