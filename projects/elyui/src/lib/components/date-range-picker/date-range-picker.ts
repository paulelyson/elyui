import { CommonModule } from '@angular/common';
import { Component, EventEmitter, forwardRef, Input, Output } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Size, Variant } from '../../models/ui/common-config.model';
import { DateRange } from '../../models/ui/date-range.model';
import { FieldWidth } from '../../models/ui/field-config.model';

/** Fallback ids so the label/control associations always hold. */
let nextId: number = 0;

@Component({
  selector: 'ely-date-range-picker',
  imports: [CommonModule],
  templateUrl: './date-range-picker.html',
  styleUrl: './date-range-picker.css',
  host: {
    '[class.width-auto]': "width === 'auto'",
  },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DateRangePicker),
      multi: true,
    },
  ],
})
export class DateRangePicker implements ControlValueAccessor {
  @Input() label: string = '';
  @Input() tag: string = '';
  @Input() startLabel: string = 'From';
  @Input() endLabel: string = 'To';
  /** Both ends are ISO date strings, `yyyy-mm-dd`. */
  @Input() value: DateRange = { start: '', end: '' };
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
  @Input() id: string = `ely-date-range-${nextId++}`;
  @Output() valueChange: EventEmitter<DateRange> = new EventEmitter<DateRange>();

  private onChange: (value: DateRange) => void = () => {};
  private onTouched: () => void = () => {};

  /**
   * The end field cannot go earlier than the start, and vice versa. Cross-wiring
   * the native min/max makes an invalid range unselectable rather than merely
   * detectable after the fact.
   */
  get endMin(): string {
    return this.value.start || this.min;
  }

  get startMax(): string {
    return this.value.end || this.max;
  }

  // ── ControlValueAccessor ────────────────────────────────────────────────
  writeValue(value: DateRange | null): void {
    this.value = value ?? { start: '', end: '' };
  }

  registerOnChange(fn: (value: DateRange) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  // ── Template handlers ───────────────────────────────────────────────────
  onStartChange(start: string): void {
    this.emit({ ...this.value, start });
  }

  onEndChange(end: string): void {
    this.emit({ ...this.value, end });
  }

  /** Marks the control touched so blur-based validation patterns work. */
  onBlur(): void {
    this.onTouched();
  }

  private emit(next: DateRange): void {
    this.value = next;
    this.onChange(next);
    this.valueChange.emit(next);
  }
}
