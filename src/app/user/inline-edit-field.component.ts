import { Component, input, output, ChangeDetectionStrategy, signal, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-inline-edit-field',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush, // OnPush works perfectly with Signals
  imports: [FormsModule],
  template: `
    @if (editing()) {
      <input [(ngModel)]="editValue" (blur)="onUpdate()" autofocus />
    } @else {
      <!-- value() is a Signal, so the UI updates automatically -->
      <span (click)="startEdit()" style="cursor: pointer;">
        {{ editValue || 'Click to edit' }}
      </span>
    }
  `,
})
export class InlineEditFieldComponent {
  value = input.required<string>();
  userId = input.required<string>();
  fieldName = input.required<string>();
  valueChange = output<{ id: string; value: Record<string, string> }>();

  editing = signal(false);
  editValue = '';
  private lastValue = '';

  constructor() {
    effect(() => {
      const parentValue = this.value();
      if (!this.editing() && parentValue !== this.lastValue) {
        this.editValue = parentValue;
        this.lastValue = parentValue;
      }
    });
  }

  startEdit() {
    this.editValue = this.value();
    this.editing.set(true);
  }

  cancel() {
    this.editing.set(false);
  }

  onUpdate() {
    if (this.editValue !== this.value()) {
      this.valueChange.emit({
        id: this.userId(),
        value: { [this.fieldName()]: this.editValue },
      });
    }
    this.editing.set(false);
  }
}
