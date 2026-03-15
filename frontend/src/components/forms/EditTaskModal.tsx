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
      description: task.description || '',
      status: task.status,
      assignee: task.assignee,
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
            <span className="material-symbols-outlined mr-2">delete</span>
            Excluir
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
        <Input 
          label="Título"
          {...register('title')} 
          placeholder="Ex: Refaturar banco de dados" 
          error={errors.title?.message}
        />

        <Textarea 
          label="Descrição"
          {...register('description')} 
          placeholder="Descreva o que precisa ser feito..." 
          rows={4}
          error={errors.description?.message}
        />

        <div className="grid grid-cols-2 gap-4 items-end">
          <Input 
            label="Responsável"
            {...register('assignee')} 
            placeholder="Ex: João Silva" 
            error={errors.assignee?.message}
            autoComplete="off"
          />
          <Select 
            label="Status"
            {...register('status')} 
            options={[
              { label: 'Pendente', value: 'pending' },
              { label: 'Em Andamento', value: 'in_progress' },
              { label: 'Concluída', value: 'done' },
            ]}
          />
        </div>
      </form>
    </Modal>
  );
}
