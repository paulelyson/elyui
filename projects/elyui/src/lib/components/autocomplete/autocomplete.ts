import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  EventEmitter,
  forwardRef,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { AutocompleteOption } from '../../models/ui/autocomplete.model';
import { Size, Variant } from '../../models/ui/common-config.model';
import { FieldWidth } from '../../models/ui/field-config.model';
import { Icon } from '../icon/icon';

/** Fallback ids so the label/control association always holds. */
let nextId: number = 0;

@Component({
  selector: 'ely-autocomplete',
  imports: [CommonModule, Icon],
  templateUrl: './autocomplete.html',
  styleUrl: './autocomplete.css',
  host: {
    '[class.width-auto]': "width === 'auto'",
    '(document:click)': 'onDocumentClick($event)',
  },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Autocomplete),
      multi: true,
    },
  ],
})
export class Autocomplete implements ControlValueAccessor, OnChanges {
  @Input() label: string = '';
  @Input() tag: string = '';
  @Input() placeholder: string = '';
  @Input() options: (string | AutocompleteOption)[] = [];
  @Input() value: string = '';
  @Input() emptyMessage: string = 'No matches';
  @Input() size: Size = 'sm';
  @Input() variant: Variant = 'neutral';
  @Input() width: FieldWidth = 'full';
  @Input() hasBorder: boolean = true;
  @Input() hasRadius: boolean = true;
  @Input() disabled: boolean = false;
  @Input() readonly: boolean = false;
  @Input() id: string = `ely-autocomplete-${nextId++}`;
  @Output() valueChange: EventEmitter<string> = new EventEmitter<string>();
  @Output() optionSelected: EventEmitter<AutocompleteOption> =
    new EventEmitter<AutocompleteOption>();

  @ViewChild('control') private inputRef?: ElementRef<HTMLInputElement>;

  /** The text currently shown in the field. Not the same as `value`. */
  query: string = '';
  isOpen: boolean = false;
  activeIndex: number = -1;
  filtered: AutocompleteOption[] = [];

  /**
   * Holds a value written before `options` arrived, so a remotely-loaded list
   * can still resolve its initial selection. Carried over from the source —
   * it solves a real problem that is easy to miss.
   */
  private pendingValue: string | null = null;

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  constructor(private elementRef: ElementRef<HTMLElement>) {}

  /** Accepts `string[]` for convenience and normalises to a single shape. */
  get normalizedOptions(): AutocompleteOption[] {
    return this.options.map((option) =>
      typeof option === 'string' ? { value: option, label: option } : option,
    );
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['options']) {
      if (this.pendingValue !== null) {
        this.resolveValue(this.pendingValue);
        this.pendingValue = null;
      }
      this.applyFilter();
    }
  }

  // ── ControlValueAccessor ────────────────────────────────────────────────
  writeValue(value: string | null): void {
    const next = value ?? '';
    if (!this.options.length && next) {
      // Options have not loaded yet — hold the value and resolve it later.
      this.pendingValue = next;
      this.value = next;
      return;
    }
    this.resolveValue(next);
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
  /**
   * Click toggles rather than `focus` opening, because `focus` fires only on
   * the first click — so a second click could never close the panel.
   */
  toggle(): void {
    if (this.disabled || this.readonly) {
      return;
    }
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  }

  /** The chevron sits outside the input, so restore focus after toggling. */
  onChevronClick(): void {
    this.toggle();
    this.inputRef?.nativeElement.focus();
  }

  /** Keeps the input focused when the chevron is pressed. */
  onChevronMousedown(event: MouseEvent): void {
    event.preventDefault();
  }

  onInput(text: string): void {
    this.query = text;
    this.isOpen = true;
    this.activeIndex = -1;
    this.applyFilter();

    /*
     * Selection is strict: free text is not a value. Clearing here is what the
     * source got wrong — it only reacted to an emptied field, so typing a
     * non-matching string left the control holding a stale value while the
     * user saw something else entirely.
     */
    if (this.value) {
      this.value = '';
      this.onChange('');
      this.valueChange.emit('');
    }
  }

  onBlur(): void {
    this.onTouched();
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.close();
      return;
    }

    if (event.key === 'Enter') {
      if (this.isOpen && this.activeIndex >= 0) {
        event.preventDefault();
        this.select(this.filtered[this.activeIndex]);
      }
      return;
    }

    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') {
      return;
    }

    event.preventDefault();
    if (!this.isOpen) {
      this.open();
    }

    const selectable = this.filtered.filter((option) => !option.disabled);
    if (!selectable.length) {
      return;
    }

    const step = event.key === 'ArrowDown' ? 1 : -1;
    let next = this.activeIndex;
    // Skip disabled entries, and wrap at both ends.
    do {
      next = (next + step + this.filtered.length) % this.filtered.length;
    } while (this.filtered[next].disabled);
    this.activeIndex = next;
  }

  select(option: AutocompleteOption): void {
    if (option.disabled) {
      return;
    }
    this.value = option.value;
    this.query = option.label;
    this.onChange(option.value);
    this.valueChange.emit(option.value);
    this.optionSelected.emit(option);
    this.close();
  }

  /**
   * Runs before `click`, so preventing the default keeps focus on the input —
   * otherwise the field blurs, the panel closes, and the click lands on
   * nothing. This is the classic custom-dropdown bug.
   */
  onOptionMousedown(event: MouseEvent): void {
    event.preventDefault();
  }

  onDocumentClick(event: MouseEvent): void {
    if (this.isOpen && !this.elementRef.nativeElement.contains(event.target as Node)) {
      this.close();
    }
  }

  optionId(index: number): string {
    return `${this.id}-option-${index}`;
  }

  /**
   * Opening shows the FULL list, not the list filtered by whatever is already
   * selected. Otherwise picking "Monitor" and reopening would show only
   * "Monitor" — useless for changing your mind. Filtering resumes on typing.
   */
  private open(): void {
    this.isOpen = true;
    this.activeIndex = -1;
    this.filtered = this.normalizedOptions;
  }

  private close(): void {
    this.isOpen = false;
    this.activeIndex = -1;
  }

  private applyFilter(): void {
    const needle = this.query.toLowerCase();
    this.filtered = this.normalizedOptions.filter((option) =>
      option.label.toLowerCase().includes(needle),
    );
  }

  /** Sets the display text from whichever option matches `raw`. */
  private resolveValue(raw: string): void {
    const matched = this.normalizedOptions.find((option) => option.value === raw);
    this.value = matched ? matched.value : '';
    this.query = matched ? matched.label : '';
    this.applyFilter();
  }
}
