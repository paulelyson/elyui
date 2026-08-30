import { CommonModule } from '@angular/common';
import { Component, EventEmitter, forwardRef, Input, Output } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Size, Variant } from '../../models/ui/common-config.model';
import { DropdownOption } from '../../models/ui/dropdown.model';
import { FieldWidth } from '../../models/ui/field-config.model';
import { Icon } from '../icon/icon';

/** Fallback ids so the label/control association always holds. */
let nextId: number = 0;

@Component({
  selector: 'ely-dropdown',
  imports: [CommonModule, Icon],
  templateUrl: './dropdown.html',
  styleUrl: './dropdown.css',
  host: {
    '[class.width-auto]': "width === 'auto'",
  },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Dropdown),
      multi: true,
    },
  ],
})
export class Dropdown implements ControlValueAccessor {
  @Input() label: string = '';
  @Input() tag: string = '';
  @Input() placeholder: string = '';
  @Input() options: (string | DropdownOption)[] = [];
  @Input() value: string = '';
  @Input() size: Size = 'sm';
  @Input() variant: Variant = 'neutral';
  @Input() width: FieldWidth = 'full';
  @Input() hasBorder: boolean = true;
  @Input() hasRadius: boolean = true;
  @Input() disabled: boolean = false;
  @Input() id: string = `ely-dropdown-${nextId++}`;
  @Output() valueChange: EventEmitter<string> = new EventEmitter<string>();

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  /** Accepts `string[]` for convenience and normalises to a single shape. */
  get normalizedOptions(): DropdownOption[] {
    return this.options.map((option) =>
      typeof option === 'string' ? { value: option, label: option } : option,
    );
  }

  // ── ControlValueAccessor ────────────────────────────────────────────────
  writeValue(value: string | null): void {
    this.value = value ?? '';
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  // ── Template handlers ───────────────────────────────────────────────────
  onSelect(value: string): void {
    this.value = value;
    this.onChange(value);
    this.valueChange.emit(value);
  }

  /** Marks the control touched so blur-based validation patterns work. */
  onBlur(): void {
    this.onTouched();
  }
}
