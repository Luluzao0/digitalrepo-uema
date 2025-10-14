import { Building2, FileText, Users, FolderOpen } from 'lucide-react'

export function SectorsPage() {
  const sectors = [
    {
      name: 'PROGEP',
      fullName: 'Pró-Reitoria de Gestão de Pessoas',
      documents: 234,
      processes: 45,
      users: 12,
    },
    {
      name: 'PROPLAD',
      fullName: 'Pró-Reitoria de Planejamento e Administração',
      documents: 456,
      processes: 89,
      users: 15,
    },
    {
      name: 'Protocolo',
      fullName: 'Setor de Protocolo',
      documents: 789,
      processes: 123,
      users: 8,
    },
    {
      name: 'PROEXAE',
      fullName: 'Pró-Reitoria de Extensão e Assuntos Estudantis',
      documents: 345,
      processes: 67,
      users: 10,
    },
    {
      name: 'PPG',
      fullName: 'Programa de Pós-Graduação',
      documents: 567,
      processes: 78,
      users: 14,
    },
    {
      name: 'PROG',
      fullName: 'Pró-Reitoria de Graduação',
      documents: 678,
      processes: 90,
      users: 16,
    },
  ]

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-neutral-900 dark:text-white">Setores</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sectors.map((sector) => (
          <div key={sector.name} className="bg-white dark:bg-neutral-900 p-5 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:border-primary-300 dark:hover:border-primary-700 transition-colors">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white">{sector.name}</h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">{sector.fullName}</p>
              </div>
              <Building2 className="text-primary-500" size={28} />
            </div>
            
            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="text-center p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                <FileText className="text-primary-500 mx-auto mb-1" size={20} />
                <p className="text-lg font-bold text-neutral-900 dark:text-white">{sector.documents}</p>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">Documentos</p>
              </div>
              
              <div className="text-center p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                <FolderOpen className="text-success-500 mx-auto mb-1" size={20} />
                <p className="text-lg font-bold text-neutral-900 dark:text-white">{sector.processes}</p>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">Processos</p>
              </div>
              
              <div className="text-center p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                <Users className="text-accent-500 mx-auto mb-1" size={20} />
                <p className="text-lg font-bold text-neutral-900 dark:text-white">{sector.users}</p>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">Usuários</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
