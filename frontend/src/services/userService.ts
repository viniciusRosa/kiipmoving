import { User } from '../types';

export class UserService {
  private static instance: UserService;
  private users: User[] = [
    {
      id: '1',
      name: 'Alex Smith',
      email: 'alex@example.com',
      avatar: 'https://ui-avatars.com/api/?name=Alex+Smith&background=random',
    },
    {
      id: '2',
      name: 'Maria Lopez',
      email: 'maria@example.com',
      avatar: 'https://ui-avatars.com/api/?name=Maria+Lopez&background=random',
    },
    {
      id: '3',
      name: 'João Silva',
      email: 'joao@example.com',
      avatar: 'https://ui-avatars.com/api/?name=Joao+Silva&background=random',
    },
  ];

  private constructor() {}

  public static getInstance(): UserService {
    if (!UserService.instance) {
      UserService.instance = new UserService();
    }
    return UserService.instance;
  }

  async getUsers(): Promise<User[]> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    return this.users;
  }

  async getUserById(id: string): Promise<User | undefined> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return this.users.find((u) => u.id === id);
  }
}

export const userService = UserService.getInstance();
