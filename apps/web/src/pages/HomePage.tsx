export function HomePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-neutral-900 dark:text-white">
        Bem-vindo ao Repositório Digital UEMA
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-neutral-900 p-5 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:border-primary-300 dark:hover:border-primary-700 transition-colors">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">PROGEP</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Pró-Reitoria de Gestão de Pessoas - Documentos e processos relacionados à gestão de recursos humanos.
          </p>
        </div>
        
        <div className="bg-white dark:bg-neutral-900 p-5 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:border-primary-300 dark:hover:border-primary-700 transition-colors">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">PROPLAD</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Pró-Reitoria de Planejamento e Administração - Gestão administrativa e planejamento institucional.
          </p>
        </div>
        
        <div className="bg-white dark:bg-neutral-900 p-5 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:border-primary-300 dark:hover:border-primary-700 transition-colors">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">Protocolo</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Setor de Protocolo - Registro e tramitação de documentos oficiais.
          </p>
        </div>
        
        <div className="bg-white dark:bg-neutral-900 p-5 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:border-primary-300 dark:hover:border-primary-700 transition-colors">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">PROEXAE</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Pró-Reitoria de Extensão e Assuntos Estudantis - Ações de extensão e apoio estudantil.
          </p>
        </div>
        
        <div className="bg-white dark:bg-neutral-900 p-5 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:border-primary-300 dark:hover:border-primary-700 transition-colors">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">PPG</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Programa de Pós-Graduação - Documentação e processos de pós-graduação.
          </p>
        </div>
        
        <div className="bg-white dark:bg-neutral-900 p-5 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:border-primary-300 dark:hover:border-primary-700 transition-colors">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">PROG</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Pró-Reitoria de Graduação - Processos e documentos de graduação.
          </p>
        </div>
      </div>
    </div>
  )
}
