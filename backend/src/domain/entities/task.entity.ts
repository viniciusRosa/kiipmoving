export type TaskStatus = 'pending' | 'in_progress' | 'done';

export class Task {
  constructor(
    public readonly id: string,
    public title: string,
    public description: string | null,
    public assignee: string,
    public status: TaskStatus,
    public readonly createdAt: Date,
  ) {
    if (!title || title.trim() === '') {
      throw new Error('Task title cannot be empty');
    }
    if (!assignee || assignee.trim() === '') {
      throw new Error('Task assignee cannot be empty');
    }
  }

  updateStatus(newStatus: TaskStatus): void {
    if (this.status === 'done') {
      throw new Error('Cannot update a completed task');
    }
    if (!['pending', 'in_progress', 'done'].includes(newStatus)) {
      throw new Error('Invalid task status');
    }
    this.status = newStatus;
  }
}
