'use client';

import React from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Select } from '../ui/Select';
import { useTaskForm } from '../../hooks/useTaskForm';
import { useTaskMutations } from '../../hooks/useTaskMutations';

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function CreateTaskModal({ isOpen, onClose, onSuccess }: CreateTaskModalProps) {
  const { handleCreateTask } = useTaskMutations({
    onSuccess: () => {
      onSuccess();
      onClose();
    }
  });

  const { register, handleSubmit, errors, isSubmitting } = useTaskForm({
    onSubmit: async (data) => {
      await handleCreateTask(data);
    }
  });

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Nova Tarefa"
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={isSubmitting}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit} isLoading={isSubmitting}>
            Criar Tarefa
          </Button>
        </>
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
