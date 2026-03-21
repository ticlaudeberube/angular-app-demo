import { Component, signal, computed, inject, ChangeDetectionStrategy } from '@angular/core';
import { UserService } from '../services/user.service';
import { UserTableComponent } from './user-table.component';
import { UpdatedUserListComponent } from './updated-user-list.component';
import { CreateUserComponent } from './create-user.component';
import { User } from '../types/user';

import { NO_ERRORS_SCHEMA } from '@angular/core';

@Component({
  selector: 'app-user',
  imports: [UserTableComponent, CreateUserComponent, UpdatedUserListComponent],
  schemas: [NO_ERRORS_SCHEMA],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button class="addButton" (click)="showCreateUser.set(!showCreateUser())">
      {{ showCreateUser() ? 'Cancel' : 'Add User' }}
    </button>
    @defer (when showCreateUser()) {
      <app-create-user (createUser)="createUser($event)"></app-create-user>
    } @placeholder {
      <div>Click "Add User" to add a new user.</div>
    } @loading (after 100ms; minimum 500ms) {
      <div>Loading...</div>
    }
    <app-user-table
      [shouldShowUpdate]="true"
      [users]="fullUserList()"
      (userUpdated)="handleUpdate($event)"
    >
    </app-user-table>
    <app-updated-user-list [users]="fullUserList()"></app-updated-user-list>
  `,
  styles: [
    `
      .addButton {
        margin: 1rem 0;
        padding: 0.5rem 1rem;
        font-size: 1rem;
        cursor: pointer;
      }
    `,
  ],
})
export class UserComponent {
  private readonly userService = inject(UserService);
  canAddUser = signal(true);
  showCreateUser = signal(false);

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
