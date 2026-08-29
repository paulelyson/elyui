import { CommonModule } from '@angular/common';
import { Component, EventEmitter, forwardRef, Input, Output } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Size, Variant } from '../../models/ui/common-config.model';
import { FieldWidth } from '../../models/ui/field-config.model';
import { Icon } from '../icon/icon';

/** Fallback ids so the label/control association always holds. */
let nextId: number = 0;

/*
 * Named `TextInput` rather than `Input`, which would collide with Angular's own
 * `@Input` decorator — both in this file and, more importantly, in any consumer
 * component that imports both. The selector stays `ely-input`.
 */
@Component({
  selector: 'ely-input',
  imports: [CommonModule, Icon],
  templateUrl: './input.html',
  styleUrl: './input.css',
  host: {
    '[class.width-auto]': "width === 'auto'",
  },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TextInput),
      multi: true,
    },
  ],
})
export class TextInput implements ControlValueAccessor {
  @Input() label: string = '';
  @Input() tag: string = '';
  @Input() placeholder: string = '';
  @Input() value: string = '';
  @Input() type: string = 'text';
  @Input() size: Size = 'sm';
  @Input() variant: Variant = 'neutral';
  @Input() width: FieldWidth = 'full';
  @Input() hasBorder: boolean = true;
  @Input() hasRadius: boolean = true;
  @Input() disabled: boolean = false;
  @Input() readonly: boolean = false;
  @Input() suffixIcon: string = '';
  @Input() suffixIconClickable: boolean = false;
  @Input() id: string = `ely-input-${nextId++}`;
  @Output() valueChange: EventEmitter<string> = new EventEmitter<string>();
  @Output() suffixIconClick: EventEmitter<void> = new EventEmitter<void>();

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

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
  onInput(value: string): void {
    this.value = value;
    this.onChange(value);
    this.valueChange.emit(value);
  }

  /** Marks the control touched so blur-based validation patterns work. */
  onBlur(): void {
    this.onTouched();
  }

  onSuffixIconClick(): void {
    if (this.suffixIconClickable) {
      this.suffixIconClick.emit();
    }
  }
}
