import { Button } from '@/components/ui/Button';

interface HeaderProps {
  onNewTask?: () => void;
}

export const Header = ({ onNewTask }: HeaderProps) => {
  return (
    <header className="bg-white border-b border-slate-200 dark:bg-slate-900 dark:border-slate-800 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            {/* <div className="bg-primary p-2 rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-[20px]">
                account_tree
              </span>
            </div> */}
            <h1 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white font-display">
              KiipMoving
            </h1>
          </div>

          {/* Global Actions */}
          <div className="flex items-center gap-4">
            <Button 
              className="hidden sm:flex" 
              variant="primary"
              onClick={onNewTask}
            >
              Nova Tarefa
            </Button>
            <div className="h-9 w-9 rounded-full bg-slate-200 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 overflow-hidden flex items-center justify-center">
              <span className="material-symbols-outlined text-slate-500 dark:text-slate-400">
                person
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
