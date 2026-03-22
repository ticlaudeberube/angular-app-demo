import { Component, input, output, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { User } from '../types/user';

@Component({
  selector: 'app-create-user',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form (submit)="onSubmit($event)">
      <label>
        First Name:
        <input
          name="firstName"
          [value]="firstName()"
          (input)="firstName.set($any($event.target).value)"
          required
        />
      </label>
      <label>
        Last Name:
        <input
          name="lastName"
          [value]="lastName()"
          (input)="lastName.set($any($event.target).value)"
          required
        />
      </label>
      <label>
        Address:
        <input
          name="address"
          [value]="address()"
          (input)="address.set($any($event.target).value)"
          required
        />
      </label>
      <button type="submit" [disabled]="!formValid()">Create User</button>
    </form>
  `,
  styles: [
    `
      form {
        padding: 10px;
        border: 1px solid #ccc;
        border-radius: 4px;
      }
      button {
        margin-left: 10px;
      }
    `,
  ],
})
export class CreateUserComponent {
  createUser = output<Omit<User, 'id'>>();

  firstName = signal('');
  lastName = signal('');
  address = signal('');

  formValid = computed(() => !!this.firstName() && !!this.lastName() && !!this.address());

  onSubmit(event: Event) {
    event.preventDefault();
    if (this.formValid()) {
      this.createUser.emit({
        firstName: this.firstName(),
        lastName: this.lastName(),
        address: this.address(),
      });
      this.firstName.set('');
      this.lastName.set('');
      this.address.set('');
    }
  }
}
