import { Component, signal } from '@angular/core';
import { UserTableComponent } from './user-table.component';
import { UpdatedUserListComponent } from './updated-user-list.component';
import { User } from '../types/user';

import { NO_ERRORS_SCHEMA } from '@angular/core';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [UserTableComponent, UpdatedUserListComponent],
  template: `
    <app-user-table [users]="userList()"></app-user-table>
    <br />
    <app-user-table
      [shouldShowUpdate]="true"
      [users]="userList()"
      (userUpdated)="handleUpdate($any($event))"
    >
    </app-user-table>
    <app-updated-user-list [users]="userList()"></app-updated-user-list>
  `,
  schemas: [NO_ERRORS_SCHEMA],
})
export class UserComponent {
  userList = signal<User[]>([
    { id: '1', firstName: 'Alice', lastName: 'Smith', address: '123 Main St' },
    { id: '2', firstName: 'Bob', lastName: 'Johnson', address: '456 Oak Ave' },
    { id: '3', firstName: 'Charlie', lastName: 'Brown', address: '789 Pine Rd' },
  ]);

  handleUpdate(userId: string) {
    // add a timestamp to the updated user
    const timestamp = new Date().toISOString();
    console.log(`User with ID ${userId} updated at ${timestamp}!`);
    // update the user in the users list
    this.userList.update((users) => {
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
}
