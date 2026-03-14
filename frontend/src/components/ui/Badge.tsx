import { twMerge } from 'tailwind-merge';

export type TaskStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';

interface BadgeProps {
  status: TaskStatus;
  className?: string;
  label?: string;
}

const statusConfig: Record<TaskStatus, { label: string; dotClass: string; bgClass: string; textClass: string }> = {
  PENDING: { label: 'Pendente', dotClass: 'bg-amber-400', bgClass: 'bg-amber-100 dark:bg-amber-500/10', textClass: 'text-amber-800 dark:text-amber-400' },
  IN_PROGRESS: { label: 'Em Andamento', dotClass: 'bg-blue-500', bgClass: 'bg-blue-100 dark:bg-blue-500/10', textClass: 'text-blue-800 dark:text-blue-400' },
  COMPLETED: { label: 'Concluída', dotClass: 'bg-emerald-500', bgClass: 'bg-emerald-100 dark:bg-emerald-500/10', textClass: 'text-emerald-800 dark:text-emerald-400' },
};

export const Badge = ({ status, className, label }: BadgeProps) => {
  const config = statusConfig[status];

  return (
    <span
      className={twMerge(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        config.bgClass,
        config.textClass,
        className
      )}
    >
      {label || config.label}
    </span>
  );
};

export const getStatusDotClass = (status: TaskStatus) => statusConfig[status].dotClass;
