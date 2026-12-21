import {
  Component,
  input,
  output,
  Signal,
  computed,
  signal,
  NO_ERRORS_SCHEMA,
  ChangeDetectionStrategy,
} from '@angular/core';
import { User } from '../types/user';
import { InlineEditFieldComponent } from './inline-edit-field.component';
import { UpdatedUserListComponent } from './updated-user-list.component';
@Component({
  selector: 'app-user-table',
  schemas: [NO_ERRORS_SCHEMA],
  imports: [InlineEditFieldComponent, UpdatedUserListComponent],
  template: `
    @if (shouldShowUpdatedUser()) {
      <app-updated-user-list [users]="users()"></app-updated-user-list>
    } @else {
      <table>
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Address</th>
            @if (shouldShowUpdate()) {
              <th>Actions</th>
            }
          </tr>
        </thead>
        <tbody>
          @for (user of users(); track user.id) {
            <tr>
              <td>
                <app-inline-edit-field
                  [userId]="user.id"
                  [fieldName]="'firstName'"
                  [value]="user.firstName"
                  (valueChange)="onFieldChange($any($event))"
                ></app-inline-edit-field>
              </td>
              <td>
                <app-inline-edit-field
                  [userId]="user.id"
                  [fieldName]="'lastName'"
                  [value]="user.lastName"
                  (valueChange)="onFieldChange($any($event))"
                ></app-inline-edit-field>
              </td>
              <td>
                <app-inline-edit-field
                  [userId]="user.id"
                  [fieldName]="'address'"
                  [value]="user.address"
                  (valueChange)="onFieldChange($any($event))"
                ></app-inline-edit-field>
              </td>
              @if (shouldShowUpdate()) {
                <td>
                  <button (click)="updateUser(user)" [disabled]="isPristine(user.id)">
                    Update
                  </button>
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
  changeDetection: ChangeDetectionStrategy.Eager,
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
  userUpdated = output<{ id: string; changes: Partial<User> }>();
  pendingChanges = signal<{ [id: string]: Partial<User> }>({});

  onFieldChange(event: { id: string; value: Partial<User> }) {
    const { id, value } = event;
    const current = { ...this.pendingChanges() };
    if (!current[id]) {
      current[id] = {};
    }
    Object.assign(current[id], value);
    this.pendingChanges.set(current);
  }

  updateUser(user: User) {
    const current = { ...this.pendingChanges() };
    const changes = current[user.id] || {};
    this.userUpdated.emit({ id: user.id, changes });
    current[user.id] = {};
    this.pendingChanges.set(current);
  }

  isPristine(userId: string): boolean {
    const changes = this.pendingChanges()[userId] || {};
    return Object.keys(changes).length === 0;
  }
}
