import { Component, input, output, ChangeDetectionStrategy, signal, effect } from '@angular/core';

@Component({
  selector: 'app-inline-edit-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (editing()) {
      <input
        [value]="editValue()"
        (input)="editValue.set($any($event.target).value)"
        (blur)="onUpdate()"
        autofocus
      />
    } @else {
      <span (click)="startEdit()" style="cursor: pointer;">
        {{ editValue() || 'Click to edit' }}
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
  editValue = signal('');
  private lastValue = '';

  constructor() {
    effect(() => {
      const parentValue = this.value();
      if (!this.editing() && parentValue !== this.lastValue) {
        this.editValue.set(parentValue);
        this.lastValue = parentValue;
      }
    });
  }

  startEdit() {
    this.editValue.set(this.value());
    this.editing.set(true);
  }

  cancel() {
    this.editing.set(false);
  }

  onUpdate() {
    if (this.editValue() !== this.value()) {
      this.valueChange.emit({
        id: this.userId(),
        value: { [this.fieldName()]: this.editValue() },
      });
    }
    this.editing.set(false);
  }
}
