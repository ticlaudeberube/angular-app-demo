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
    <button class="addButton" (click)="toggleFormCreateUserForm()">
      {{ showCreateUserForm() ? 'Cancel' : 'Add User' }}
    </button>
    @defer (when showCreateUserForm()) {
      @if (showCreateUserForm()) {
        <app-create-user (createUser)="createUser($event)"></app-create-user>
      }
    } @placeholder {
      <div>Click "Add User" to add a new user.</div>
    } @loading (after 100ms; minimum 500ms) {
      <div>Loading...</div>
    }
    <app-user-table
      [shouldShowUpdate]="true"
      [users]="userList()"
      (userUpdated)="handleUpdate($event)"
    >
    </app-user-table>
    <app-updated-user-list [users]="userList()"></app-updated-user-list>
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
  showCreateUserForm = signal(false);

  // Use the users signal from the service
  readonly userList = this.userService.getUsers();

  handleUpdate(update: { id: string; changes: Partial<User> }) {
    this.userService.updateUser(update.id, update.changes);
    this.toggleFormCreateUserForm();
  }

  createUser(user: Omit<User, 'id'>) {
    this.userService.createUser(user);
    this.toggleFormCreateUserForm();
  }

  toggleFormCreateUserForm() {
    this.showCreateUserForm.update((state) => !state);
  }
}
