import { ComponentProps, forwardRef } from 'react';
import { twMerge } from 'tailwind-merge';

export interface TextareaProps extends ComponentProps<'textarea'> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, ...props }, ref) => {
    return (
      <div className="space-y-1.5 w-full">
        {label && (
          <label htmlFor={id} className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={id}
          className={twMerge(
            'w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white focus:ring-2 focus:outline-none transition-all placeholder:text-slate-400 resize-none',
            error
              ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
              : 'border-slate-200 dark:border-slate-700 focus:ring-primary/20 focus:border-primary',
            className
          )}
          {...props}
        />
        {error && <p className="text-xs text-red-500 ml-1 mt-1">{error}</p>}
      </div>
    );
  }
);
Textarea.displayName = 'Textarea';
