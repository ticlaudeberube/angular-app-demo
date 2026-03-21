import { Component, input, Signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { User } from '../types/user';
import { DatePipe } from '@angular/common';
@Component({
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-updated-user-list',
  imports: [DatePipe],
  template: `
    <h3>Updated User List</h3>
    <table>
      <thead>
        <tr>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Address</th>
          <th>Updated At</th>
        </tr>
      </thead>
      <tbody>
        @for (user of updatedUsers(); track user.id) {
          <tr>
            <td>{{ user.firstName }}</td>
            <td>{{ user.lastName }}</td>
            <td>{{ user.address }}</td>
            <td>{{ user.timestamp | date: 'short' }}</td>
          </tr>
        } @empty {
          <tr>
            <td colspan="4">No updated users found.</td>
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

  readonly updatedUsers = computed(() => this.users().filter((user: User) => user.timestamp));
}
