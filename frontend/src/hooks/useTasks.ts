'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Task, FilterOptions, TaskStatus } from '../types';
import { taskService } from '../services/taskService';

export function useTasks(initialFilters?: FilterOptions) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  
  const [filterOptions, setFilterOptions] = useState<FilterOptions>(initialFilters || {});

  const fetchTasks = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await taskService.getAllTasks();
      setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch tasks'));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    // Filter by status
    if (filterOptions.status) {
      result = result.filter(task => task.status === filterOptions.status);
    }

    // Filter by search term
    if (filterOptions.searchTerm) {
      const term = filterOptions.searchTerm.toLowerCase();
      result = result.filter(task => 
        task.title.toLowerCase().includes(term) || 
        (task.description?.toLowerCase().includes(term) ?? false)
      );
    }

    // Apply sorting
    if (filterOptions.sortBy) {
      result.sort((a, b) => {
        let valA = a[filterOptions.sortBy as keyof Task];
        let valB = b[filterOptions.sortBy as keyof Task];
        
        // Handle undefined/null values
        if (valA === null || valA === undefined) valA = '';
        if (valB === null || valB === undefined) valB = '';

        if (valA! < valB!) return filterOptions.order === 'desc' ? 1 : -1;
        if (valA! > valB!) return filterOptions.order === 'desc' ? -1 : 1;
        return 0;
      });
    }

    return result;
  }, [tasks, filterOptions]);

  const tasksByStatus = useMemo(() => {
    return {
      all: tasks.length,
      pending: tasks.filter(t => t.status === 'pending').length,
      in_progress: tasks.filter(t => t.status === 'in_progress').length,
      done: tasks.filter(t => t.status === 'done').length,
    };
  }, [tasks]);

  const setSearchTerm = useCallback((term: string) => {
    setFilterOptions(prev => ({ ...prev, searchTerm: term }));
  }, []);

  const setStatusFilter = useCallback((status: TaskStatus | undefined) => {
    setFilterOptions(prev => ({ ...prev, status }));
  }, []);

  return {
    tasks,
    filteredTasks,
    tasksByStatus,
    isLoading,
    error,
    filterOptions,
    setSearchTerm,
    setStatusFilter,
    refreshTasks: fetchTasks
  };
}
