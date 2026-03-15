'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

const taskSchema = z.object({
  title: z.string().min(3, 'O título deve ter pelo menos 3 caracteres').max(100, 'Título muito longo'),
  description: z.string().min(5, 'A descrição deve ter pelo menos 5 caracteres').max(500, 'Descrição muito longa').nullable(),
  status: z.enum(['pending', 'in_progress', 'done'] as const).optional(),
  assignee: z.string().min(1, 'Responsável é obrigatório'),
});

export type TaskFormData = z.infer<typeof taskSchema>;

interface UseTaskFormProps {
  defaultValues?: Partial<TaskFormData>;
  onSubmit: (data: TaskFormData) => Promise<void>;
}

export function useTaskForm({ defaultValues, onSubmit }: UseTaskFormProps) {
  const form = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: '',
      description: '',
      ...defaultValues,
    },
  });

  const handleSubmit = form.handleSubmit(async (data) => {
    try {
      await onSubmit(data);
      form.reset();
    } catch (error) {
      console.error('Form submission error:', error);
      // Error handling can be managed by the parent via useTaskMutations
    }
  });

  return {
    ...form,
    handleSubmit,
    errors: form.formState.errors,
    isSubmitting: form.formState.isSubmitting,
  };
}
