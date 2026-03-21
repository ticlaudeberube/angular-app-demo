import { Component, input, Signal, computed } from '@angular/core';
import { User } from '../types/user';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-updated-user-list',
  standalone: true,
  imports: [DatePipe],
  template: `
    <h3>Updated User List</h3>
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Updated At</th>
        </tr>
      </thead>
      <tbody>
        @for (user of updatedUsers(); track user.fullName) {
          <tr>
            <td>{{ user.fullName }}</td>
            <td>{{ user.timestamp | date: 'short' }}</td>
          </tr>
        } @empty {
          <tr>
            <td colspan="2">No updated users found.</td>
          </tr>
        }
      </tbody>
    </table>
  `,
  styles: [
    `
      table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 1rem;
      }
    `,
    `
      th,
      td {
        border: 1px solid #ccc;
        padding: 0.5rem;
        text-align: left;
      }
    `,
    `
      th {
        background: #f5f5f5;
      }
    `,
  ],
})
export class UpdatedUserListComponent {
  users = input.required<User[]>();

  readonly updatedUsers = computed(() =>
    this.users()
      .filter((user: any) => user.timestamp)
      .map((user: User) => ({
        ...user,
        fullName: `${user.firstName} ${user.lastName}`.trim(),
      })),
  );
}
