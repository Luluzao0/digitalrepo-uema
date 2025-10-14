import { FileText, Download, Eye, Trash2, Plus } from 'lucide-react'

export function DocumentsPage() {
  const documents = [
    { id: 1, title: 'Relatório Anual 2024', sector: 'PROGEP', date: '01/10/2024', size: '2.5 MB' },
    { id: 2, title: 'Ata de Reunião - Setembro', sector: 'PROPLAD', date: '28/09/2024', size: '1.2 MB' },
    { id: 3, title: 'Edital de Concurso', sector: 'PROGEP', date: '25/09/2024', size: '890 KB' },
    { id: 4, title: 'Projeto de Extensão', sector: 'PROEXAE', date: '20/09/2024', size: '3.1 MB' },
    { id: 5, title: 'Grade Curricular 2025', sector: 'PROG', date: '15/09/2024', size: '1.8 MB' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-neutral-900 dark:text-white">Documentos</h1>
        <button className="bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors flex items-center gap-2">
          <Plus size={18} />
          <span>Novo Documento</span>
        </button>
      </div>
      
      <div className="bg-white dark:bg-neutral-900 rounded-lg border border-neutral-200 dark:border-neutral-800 overflow-hidden">
        <table className="w-full">
          <thead className="bg-neutral-50 dark:bg-neutral-800">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-neutral-600 dark:text-neutral-400 uppercase">
                Documento
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-neutral-600 dark:text-neutral-400 uppercase">
                Setor
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-neutral-600 dark:text-neutral-400 uppercase">
                Data
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-neutral-600 dark:text-neutral-400 uppercase">
                Tamanho
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-neutral-600 dark:text-neutral-400 uppercase">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
            {documents.map((doc) => (
              <tr key={doc.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-800">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <FileText className="text-neutral-400" size={18} />
                    <span className="text-sm font-medium text-neutral-900 dark:text-white">{doc.title}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-neutral-600 dark:text-neutral-400">{doc.sector}</td>
                <td className="px-6 py-4 text-sm text-neutral-600 dark:text-neutral-400">{doc.date}</td>
                <td className="px-6 py-4 text-sm text-neutral-600 dark:text-neutral-400">{doc.size}</td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button className="p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded" title="Visualizar">
                      <Eye size={16} className="text-primary-600 dark:text-primary-400" />
                    </button>
                    <button className="p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded" title="Download">
                      <Download size={16} className="text-success-600 dark:text-success-400" />
                    </button>
                    <button className="p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded" title="Excluir">
                      <Trash2 size={16} className="text-error-600 dark:text-error-400" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
