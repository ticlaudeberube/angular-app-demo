import { Injectable, signal } from '@angular/core';
import { User } from '../types/user';
import { v4 as uuidv4 } from 'uuid';

@Injectable({ providedIn: 'root' })
export class UserService {
  // Signal holding the list of users
  readonly users = signal<User[]>([
    { id: uuidv4(), firstName: 'Alice', lastName: 'Smith', address: '123 Main St' },
    { id: uuidv4(), firstName: 'Bob', lastName: 'Johnson', address: '456 Oak Ave' },
    { id: uuidv4(), firstName: 'Charlie', lastName: 'Brown', address: '789 Pine Rd' },
  ]);

  // Update an existing user by id
  updateUser(id: string, changes: Partial<User>) {
    this.users.update((users) =>
      users.map((user) =>
        user.id === id ? { ...user, ...changes, timestamp: new Date().toISOString() } : user,
      ),
    );
  }

  // Add a new user to the list
  createUser(user: Omit<User, 'id'>) {
    const newUser: User = { ...user, id: uuidv4() };
    this.users.update((users) => [...users, newUser]);
  }

  // Optionally, expose a method to get the signal (for strict encapsulation)
  getUsers() {
    return this.users;
  }
}
