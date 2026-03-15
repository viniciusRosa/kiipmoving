import { useState } from 'react';
import { Task, TaskStatus } from '../types';
import { taskService } from '../services/taskService';
import { useNotification } from '../context/NotificationContext';

interface UseTaskMutationsProps {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

export function useTaskMutations({ onSuccess, onError }: UseTaskMutationsProps = {}) {
  const [isMutating, setIsMutating] = useState(false);
  const { showNotification } = useNotification();

  const handleCreateTask = async (payload: { title: string; description: string | null; assignee: string }) => {
    try {
      setIsMutating(true);
      const newTask = await taskService.createTask(payload);
      showNotification('Tarefa criada com sucesso!', 'success');
      onSuccess?.();
      return newTask;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to create task');
      showNotification(error.message, 'error');
      onError?.(error);
      throw error;
    } finally {
      setIsMutating(false);
    }
  };

  const handleUpdateTaskStatus = async (id: string, status: TaskStatus) => {
    try {
      setIsMutating(true);
      const updatedTask = await taskService.updateTaskStatus(id, status);
      showNotification('Status da tarefa atualizado!', 'success');
      onSuccess?.();
      return updatedTask;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to update task status');
      showNotification(error.message, 'error');
      onError?.(error);
      throw error;
    } finally {
      setIsMutating(false);
    }
  };

  const handleUpdateTask = async (id: string, payload: Partial<Omit<Task, 'id' | 'createdAt'>>) => {
    try {
      setIsMutating(true);
      const updatedTask = await taskService.updateTask(id, payload);
      showNotification('Tarefa atualizada com sucesso!', 'success');
      onSuccess?.();
      return updatedTask;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to update task');
      showNotification(error.message, 'error');
      onError?.(error);
      throw error;
    } finally {
      setIsMutating(false);
    }
  };

  const handleDeleteTask = async (id: string) => {
    try {
      setIsMutating(true);
      await taskService.deleteTask(id);
      showNotification('Tarefa excluída com sucesso!', 'success');
      onSuccess?.();
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to delete task');
      showNotification(error.message, 'error');
      onError?.(error);
      throw error;
    } finally {
      setIsMutating(false);
    }
  };

  return {
    isMutating,
    handleCreateTask,
    handleUpdateTaskStatus,
    handleUpdateTask,
    handleDeleteTask,
  };
}
