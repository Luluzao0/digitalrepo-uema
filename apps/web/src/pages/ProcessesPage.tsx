import { Plus } from 'lucide-react'

export function ProcessesPage() {
  const processes = [
    { id: '2024-001', title: 'Solicitação de Material', status: 'Em andamento', sector: 'PROPLAD' },
    { id: '2024-002', title: 'Contratação Docente', status: 'Concluído', sector: 'PROGEP' },
    { id: '2024-003', title: 'Projeto de Pesquisa', status: 'Em análise', sector: 'PPG' },
    { id: '2024-004', title: 'Renovação de Bolsa', status: 'Pendente', sector: 'PROEXAE' },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Concluído': return 'bg-success-100 dark:bg-success-900/20 text-success-800 dark:text-success-400'
      case 'Em andamento': return 'bg-primary-100 dark:bg-primary-900/20 text-primary-800 dark:text-primary-400'
      case 'Em análise': return 'bg-warning-100 dark:bg-warning-900/20 text-warning-800 dark:text-warning-400'
      case 'Pendente': return 'bg-error-100 dark:bg-error-900/20 text-error-800 dark:text-error-400'
      default: return 'bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-300'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-neutral-900 dark:text-white">Processos</h1>
        <button className="bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors flex items-center gap-2">
          <Plus size={18} />
          <span>Novo Processo</span>
        </button>
      </div>
      
      <div className="grid gap-4">
        {processes.map((process) => (
          <div key={process.id} className="bg-white dark:bg-neutral-900 p-5 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:border-primary-300 dark:hover:border-primary-700 transition-colors">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-mono text-neutral-500">{process.id}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(process.status)}`}>
                    {process.status}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mt-2">{process.title}</h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">{process.sector}</p>
              </div>
              <button className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium text-sm">
                Ver detalhes →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
