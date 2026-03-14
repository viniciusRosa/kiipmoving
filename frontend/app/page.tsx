import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/Button';

export default function DashboardPage() {
  return (
    <>
      <Header />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <nav className="space-y-1">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-3">
                Filtrar Tarefas
              </p>
              
              <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-primary bg-primary/10 dark:bg-primary/20 rounded-lg group">
                <span>Todas as Tarefas</span>
                <span className="ml-auto bg-primary/20 text-primary px-2 py-0.5 rounded-full text-xs">
                  0
                </span>
              </a>
              
              <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg group transition-colors">
                <span>Em Andamento</span>
                <span className="ml-auto bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded-full text-xs">
                  0
                </span>
              </a>
              
              <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg group transition-colors">
                <span>Concluídas</span>
                <span className="ml-auto bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded-full text-xs">
                  0
                </span>
              </a>
            </nav>
          </aside>

          {/* Main Task Area */}
          <section className="flex-1">
            <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center justify-between">
              <div className="relative w-full sm:w-64">
                {/* Search/Filter placeholder */}
              </div>
            </div>

            {/* Empty State */}
            <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl text-center">
              <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-full mb-4">
                <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 text-[48px]">
                  task
                </span>
              </div>
              <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-200">
                Nenhuma tarefa encontrada
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mx-auto mt-1">
                Tente ajustar seus filtros ou crie uma nova tarefa para começar.
              </p>
              <Button className="mt-6">Criar Tarefa</Button>
            </div>
          </section>

        </div>
      </main>
    </>
  );
}
