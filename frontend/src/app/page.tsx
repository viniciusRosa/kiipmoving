'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/Button';
import { useTasks } from '@/hooks/useTasks';
import { CreateTaskModal } from '@/components/forms/CreateTaskModal';
import { EditTaskModal } from '@/components/forms/EditTaskModal';
import { Task } from '@/types';

export default function DashboardPage() {
  const { 
    filteredTasks, 
    tasksByStatus, 
    isLoading, 
    filterOptions, 
    setStatusFilter,
    refreshTasks
  } = useTasks();

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  return (
    <>
      <Header onNewTask={() => setIsCreateModalOpen(true)} />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <nav className="space-y-1">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-3">
                Filtrar Tarefas
              </p>
              
              <button 
                onClick={() => setStatusFilter(undefined)}
                className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg group transition-colors ${!filterOptions.status ? 'text-primary bg-primary/10 dark:bg-primary/20' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
              >
                <span>Todas as Tarefas</span>
                <span className={`ml-auto px-2 py-0.5 rounded-full text-xs ${!filterOptions.status ? 'bg-primary/20 text-primary' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                  {tasksByStatus.all}
                </span>
              </button>
              
              <button 
                onClick={() => setStatusFilter('in-progress')}
                className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg group transition-colors ${filterOptions.status === 'in-progress' ? 'text-primary bg-primary/10 dark:bg-primary/20' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
              >
                <span>Em Andamento</span>
                <span className={`ml-auto px-2 py-0.5 rounded-full text-xs ${filterOptions.status === 'in-progress' ? 'bg-primary/20 text-primary' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                  {tasksByStatus['in-progress']}
                </span>
              </button>
              
              <button 
                onClick={() => setStatusFilter('completed')}
                className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg group transition-colors ${filterOptions.status === 'completed' ? 'text-primary bg-primary/10 dark:bg-primary/20' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
              >
                <span>Concluídas</span>
                <span className={`ml-auto px-2 py-0.5 rounded-full text-xs ${filterOptions.status === 'completed' ? 'bg-primary/20 text-primary' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                  {tasksByStatus.completed}
                </span>
              </button>
            </nav>
          </aside>

          {/* Main Task Area */}
          <section className="flex-1">
            <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center justify-between">
              <div className="relative w-full sm:w-64">
                {/* Search/Filter placeholder */}
              </div>
            </div>

            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="animate-pulse bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex gap-4">
                    <div className="h-5 w-5 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/3"></div>
                      <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredTasks.length > 0 ? (
              <div className="space-y-4">
                {filteredTasks.map(task => (
                  <div 
                    key={task.id} 
                    onClick={() => setEditingTask(task)}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row gap-4 hover:shadow-sm transition-shadow cursor-pointer group"
                  >
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors">{task.title}</h4>
                        <span className={`text-xs px-2 py-1 rounded-full whitespace-nowrap ${
                          task.status === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                          task.status === 'in-progress' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' :
                          'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-400'
                        }`}>
                          {task.status === 'completed' ? 'Concluída' : task.status === 'in-progress' ? 'Em Andamento' : 'Pendente'}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
                        {task.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* Empty State */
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
                <Button className="mt-6" onClick={() => setIsCreateModalOpen(true)}>Criar Tarefa</Button>
              </div>
            )}
          </section>

        </div>
      </main>

      <CreateTaskModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)} 
        onSuccess={refreshTasks}
      />

      {editingTask && (
        <EditTaskModal 
          isOpen={!!editingTask} 
          onClose={() => setEditingTask(null)} 
          onSuccess={refreshTasks}
          task={editingTask}
        />
      )}
    </>
  );
}

