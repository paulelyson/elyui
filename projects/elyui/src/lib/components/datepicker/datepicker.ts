import { CommonModule } from '@angular/common';
import { Component, EventEmitter, forwardRef, Input, Output } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Size, Variant } from '../../models/ui/common-config.model';
import { FieldWidth } from '../../models/ui/field-config.model';

/** Fallback ids so the label/control association always holds. */
let nextId: number = 0;

@Component({
  selector: 'ely-datepicker',
  imports: [CommonModule],
  templateUrl: './datepicker.html',
  styleUrl: './datepicker.css',
  host: {
    '[class.width-auto]': "width === 'auto'",
  },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Datepicker),
      multi: true,
    },
  ],
})
export class Datepicker implements ControlValueAccessor {
  @Input() label: string = '';
  @Input() tag: string = '';
  /** ISO date string, `yyyy-mm-dd`. */
  @Input() value: string = '';
  /** ISO date string — the earliest selectable date. */
  @Input() min: string = '';
  /** ISO date string — the latest selectable date. */
  @Input() max: string = '';
  @Input() size: Size = 'sm';
  @Input() variant: Variant = 'neutral';
  @Input() width: FieldWidth = 'full';
  @Input() hasBorder: boolean = true;
  @Input() hasRadius: boolean = true;
  @Input() disabled: boolean = false;
  @Input() readonly: boolean = false;
  @Input() id: string = `ely-datepicker-${nextId++}`;
  @Output() valueChange: EventEmitter<string> = new EventEmitter<string>();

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
}
