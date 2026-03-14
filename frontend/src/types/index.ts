export type TaskStatus = 'pending' | 'in-progress' | 'completed';

export interface User {
  id: string;
  name: string;
  avatar?: string;
  email: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  assignee?: User;
  deadline?: string;
  createdAt: string;
  updatedAt: string;
}

export interface FilterOptions {
  status?: TaskStatus;
  searchTerm?: string;
  sortBy?: 'deadline' | 'createdAt' | 'title';
  order?: 'asc' | 'desc';
}
