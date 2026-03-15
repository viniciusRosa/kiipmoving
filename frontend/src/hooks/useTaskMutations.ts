'use client';

import { useState } from 'react';
import { Task } from '../types';
import { taskService } from '../services/taskService';

interface UseTaskMutationsProps {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

export function useTaskMutations({ onSuccess, onError }: UseTaskMutationsProps = {}) {
  const [isMutating, setIsMutating] = useState(false);

  const handleCreateTask = async (payload: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      setIsMutating(true);
      const newTask = await taskService.createTask(payload);
      onSuccess?.();
      return newTask;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to create task');
      onError?.(error);
      throw error;
    } finally {
      setIsMutating(false);
    }
  };

  const handleUpdateTask = async (id: string, payload: Partial<Task>) => {
    try {
      setIsMutating(true);
      const updatedTask = await taskService.updateTask(id, payload);
      onSuccess?.();
      return updatedTask;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to update task');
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
      onSuccess?.();
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to delete task');
      onError?.(error);
      throw error;
    } finally {
      setIsMutating(false);
    }
  };

  return {
    isMutating,
    handleCreateTask,
    handleUpdateTask,
    handleDeleteTask,
  };
}
