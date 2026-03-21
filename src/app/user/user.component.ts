import { Component, signal, computed, inject } from '@angular/core';
import { UserService } from '../services/user.service';
import { UserTableComponent } from './user-table.component';
import { UpdatedUserListComponent } from './updated-user-list.component';
import { CreateUserComponent } from './create-user.component';
import { User } from '../types/user';

import { NO_ERRORS_SCHEMA } from '@angular/core';

@Component({
  selector: 'app-user',
  imports: [UserTableComponent, UpdatedUserListComponent, CreateUserComponent],
  template: `
    <app-user-table [users]="fullUserList()"></app-user-table>
    <br />
    <app-create-user (createUser)="createUser($event)"></app-create-user>
    <br />
    <app-user-table
      [shouldShowUpdate]="true"
      [users]="fullUserList()"
      (userUpdated)="handleUpdate($event)"
    >
    </app-user-table>
    <app-updated-user-list [users]="fullUserList()"></app-updated-user-list>
  `,
  schemas: [NO_ERRORS_SCHEMA],
})
export class UserComponent {
  private readonly userService = inject(UserService);

  // Use the users signal from the service
  readonly userList = this.userService.users;

  readonly fullUserList = computed(() =>
    this.userList().map((user: User) => ({
      ...user,
      fullName: `${user.firstName} ${user.lastName}`.trim(),
    })),
  );

  handleUpdate(userId: string) {
    const timestamp = new Date().toISOString();
    // Update the user in the users list signal in the service
    this.userService.users.update((users) => {
      const idx = users.findIndex((user) => user.id === userId);
      if (idx !== -1) {
        const updated = [...users];
        updated[idx] = {
          ...updated[idx],
          timestamp,
        };
        return updated;
      }
      return users;
    });
  }

  // Example createUser method (could be called from a form)
  createUser(user: Omit<User, 'id'>) {
    this.userService.createUser(user);
  }
}
