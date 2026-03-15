export type TaskStatus = 'pending' | 'in_progress' | 'done';

export interface User {
  id: string;
  name: string;
  avatar?: string;
  email: string;
}

export interface Task {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  assignee: string;
  createdAt: string;
}

export interface FilterOptions {
  status?: TaskStatus;
  searchTerm?: string;
  sortBy?: 'deadline' | 'createdAt' | 'title';
  order?: 'asc' | 'desc';
}
