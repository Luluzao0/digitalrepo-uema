import { BarChart3, FileText, FolderOpen, Users } from 'lucide-react'

export function DashboardPage() {
  const stats = [
    { icon: FileText, label: 'Documentos', value: '1,234', color: 'bg-primary-500' },
    { icon: FolderOpen, label: 'Processos', value: '567', color: 'bg-success-500' },
    { icon: Users, label: 'Usuários', value: '89', color: 'bg-accent-500' },
    { icon: BarChart3, label: 'Setores', value: '6', color: 'bg-warning-500' },
  ]

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-neutral-900 dark:text-white">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white dark:bg-neutral-900 p-5 rounded-lg border border-neutral-200 dark:border-neutral-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">{stat.label}</p>
                <p className="text-2xl font-bold text-neutral-900 dark:text-white mt-1">{stat.value}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg text-white`}>
                <stat.icon size={20} />
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-neutral-900 p-5 rounded-lg border border-neutral-200 dark:border-neutral-800">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">Documentos Recentes</h2>
          <div className="space-y-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded-lg transition-colors">
                <div>
                  <p className="text-sm font-medium text-neutral-900 dark:text-white">Documento {i}</p>
                  <p className="text-xs text-neutral-500">PROGEP • Há 2 horas</p>
                </div>
                <FileText size={18} className="text-neutral-400" />
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white dark:bg-neutral-900 p-5 rounded-lg border border-neutral-200 dark:border-neutral-800">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">Atividades por Setor</h2>
          <div className="space-y-3">
            {['PROGEP', 'PROPLAD', 'Protocolo', 'PROEXAE', 'PPG'].map((sector) => (
              <div key={sector} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-neutral-900 dark:text-white">{sector}</span>
                  <span className="text-neutral-600 dark:text-neutral-400">75%</span>
                </div>
                <div className="w-full bg-neutral-200 dark:bg-neutral-800 rounded-full h-2">
                  <div className="bg-primary-500 h-2 rounded-full" style={{ width: '75%' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
