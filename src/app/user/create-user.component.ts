import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { User } from '../types/user';

@Component({
  selector: 'app-create-user',
  standalone: true,
  imports: [FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form (ngSubmit)="onSubmit()" #userForm="ngForm">
      <label>
        First Name:
        <input name="firstName" [(ngModel)]="firstName" required />
      </label>
      <label>
        Last Name:
        <input name="lastName" [(ngModel)]="lastName" required />
      </label>
      <label>
        Address:
        <input name="address" [(ngModel)]="address" required />
      </label>
      <button type="submit" [disabled]="!firstName || !lastName || !address">Create User</button>
    </form>
  `,
  styles: [
    `
      form {
        padding: 10px;
        border: 1px solid #ccc;
        border-radius: 4px;
        & button {
          margin-left: 10px;
        }
      }
    `,
  ],
})
export class CreateUserComponent {
  createUser = output<Omit<User, 'id'>>();

  firstName = '';
  lastName = '';
  address = '';

  onSubmit() {
    if (this.firstName && this.lastName && this.address) {
      this.createUser.emit({
        firstName: this.firstName,
        lastName: this.lastName,
        address: this.address,
      });
      this.firstName = '';
      this.lastName = '';
      this.address = '';
    }
  }
}
