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
  const { handleCreateTask, isMutating } = useTaskMutations({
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
          <Button variant="ghost" onClick={onClose} disabled={isSubmitting || isMutating}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit} isLoading={isSubmitting || isMutating}>
            Criar Tarefa
          </Button>
        </>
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

        <Input 
          label="Responsável"
          {...register('assignee')} 
          placeholder="Ex: João Silva" 
          error={errors.assignee?.message}
          autoComplete="off"
        />
      </form>
    </Modal>
  );
}
