'use client';

import React from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Select } from '../ui/Select';
import { useTaskForm } from '../../hooks/useTaskForm';
import { useTaskMutations } from '../../hooks/useTaskMutations';
import { Task } from '../../types';

interface EditTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  task: Task;
}

export function EditTaskModal({ isOpen, onClose, onSuccess, task }: EditTaskModalProps) {
  const { handleUpdateTask, handleDeleteTask, isMutating } = useTaskMutations({
    onSuccess: () => {
      onSuccess();
      onClose();
    }
  });

  const { register, handleSubmit, errors, isSubmitting } = useTaskForm({
    defaultValues: {
      title: task.title,
      description: task.description,
      status: task.status,
    },
    onSubmit: async (data) => {
      await handleUpdateTask(task.id, data);
    }
  });

  const onDelete = async () => {
    if (window.confirm('Tem certeza que deseja excluir esta tarefa?')) {
      await handleDeleteTask(task.id);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Editar Tarefa"
      footer={
        <div className="flex justify-between w-full">
          <Button 
            variant="ghost" 
            className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
            onClick={onDelete}
            disabled={isSubmitting || isMutating}
          >
            <span className="material-symbols-outlined mr-2">Excluir</span>
            
          </Button>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={onClose} disabled={isSubmitting || isMutating}>
              Cancelar
            </Button>
            <Button onClick={handleSubmit} isLoading={isSubmitting || isMutating}>
              Salvar Alterações
            </Button>
          </div>
        </div>
      }
    >
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Título
          </label>
          <Input 
            {...register('title')} 
            placeholder="Ex: Refaturar banco de dados" 
            error={errors.title?.message}
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Descrição
          </label>
          <Textarea 
            {...register('description')} 
            placeholder="Descreva o que precisa ser feito..." 
            rows={4}
            error={errors.description?.message}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <Select 
              label="Status"
              {...register('status')} 
              options={[
                { label: 'Pendente', value: 'pending' },
                { label: 'Em Andamento', value: 'in-progress' },
                { label: 'Concluída', value: 'completed' },
              ]}
            />
          </div>
        </div>
      </form>
    </Modal>
  );
}
