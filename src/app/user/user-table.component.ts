import {
  Component,
  input,
  output,
  Signal,
  computed,
  NO_ERRORS_SCHEMA,
  ChangeDetectionStrategy,
} from '@angular/core';
import { User } from '../types/user';

@Component({
  selector: 'app-user-table',
  schemas: [NO_ERRORS_SCHEMA],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (shouldShowUpdatedUser()) {
      <app-updated-user-list [users]="users()"></app-updated-user-list>
    } @else {
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Address</th>
            @if (shouldShowUpdate()) {
              <th>Actions</th>
            }
          </tr>
        </thead>
        <tbody>
          @for (user of users(); track user.id) {
            <tr>
              <td>{{ user.fullName }}</td>
              <td>{{ user.address }}</td>
              @if (shouldShowUpdate()) {
                <td>
                  <button (click)="userUpdated.emit(user.id)">Update</button>
                </td>
              }
            </tr>
          } @empty {
            <tr>
              <td colspan="3">No users found.</td>
            </tr>
          }
        </tbody>
      </table>
    }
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
export class UserTableComponent {
  users = input.required<User[]>();
  shouldShowUpdate = input<boolean | undefined>(undefined);
  shouldShowUpdatedUser = input<boolean | undefined>(undefined);
  userUpdated = output<string>();
}
