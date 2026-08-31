import { Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import {
  Icon,
  Badge,
  Button,
  Toggle,
  SegmentedControl,
  Autocomplete,
  AutocompleteOption,
  Datepicker,
  DateRangePicker,
  DateRange,
  Dropdown,
  DropdownOption,
  TextInput,
  Textarea,
  VerticalStepper,
  TitleSection,
  ISnackBarConfig,
  SnackbarService,
  SegmentedControlOption,
} from 'elyui';
import { CodeExample } from './code-example/code-example';
import { SNIPPETS } from './demo-snippets';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    FormsModule,
    ReactiveFormsModule,
    Icon,
    Badge,
    Button,
    Toggle,
    SegmentedControl,
    Autocomplete,
    Datepicker,
    DateRangePicker,
    Dropdown,
    TextInput,
    Textarea,
    VerticalStepper,
    TitleSection,
    CodeExample,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('elyui');

  protected readonly snippets = SNIPPETS;

  protected readonly paperSizeOptions: SegmentedControlOption[] = [
    { value: 'A4', label: 'A4', icon: 'description' },
    { value: 'LETTER', label: 'Letter', icon: 'description' },
    { value: 'LEGAL', label: 'Legal (long bond)', icon: 'description' },
  ];

  protected readonly orientationOptions: SegmentedControlOption[] = [
    { value: 'portrait', label: 'Portrait', icon: 'crop_portrait' },
    { value: 'landscape', label: 'Landscape', icon: 'crop_landscape' },
  ];

  /** Last emitted event per component, keyed by component name. */
  protected eventLog: Record<string, string> = {};

  // Textarea binding demos — one per supported approach.
  protected remarks: string = '';
  protected readonly remarksControl: FormControl<string | null> = new FormControl('');
  protected note: string = '';

  // Autocomplete demos.
  protected readonly equipment: string[] = [
    'Laptop — Dell',
    'Laptop — HP',
    'Laptop stand',
    'Monitor',
    'Keyboard',
    'Projector',
  ];
  protected readonly conditionOptions: AutocompleteOption[] = [
    { value: 'GOOD', label: 'Good' },
    { value: 'DAMAGED', label: 'Damaged' },
    { value: 'REPAIR', label: 'Under repair', disabled: true },
  ];
  protected readonly equipmentControl: FormControl<string | null> = new FormControl('');

  // Datepicker demos.
  protected borrowedOn: string = '2026-12-25';
  protected period: DateRange = { start: '', end: '' };
  protected boundedPeriod: DateRange = { start: '', end: '' };

  // Dropdown demos.
  protected readonly conditions: string[] = ['Good', 'Damaged', 'Under repair'];
  protected readonly statuses: DropdownOption[] = [
    { value: 'AVAILABLE', label: 'Available' },
    { value: 'BORROWED', label: 'Borrowed' },
    { value: 'RETIRED', label: 'Retired', disabled: true },
  ];
  protected condition: string = '';
  protected readonly conditionControl: FormControl<string | null> = new FormControl('');

  // Input binding demos.
  protected name: string = '';
  protected readonly nameControl: FormControl<string | null> = new FormControl('');
  protected plainName: string = '';
  protected clearable: string = '';

  constructor(private snackbarService: SnackbarService) {}

  onEvent(component: string, name: string, payload: unknown): void {
    const value = payload === undefined ? 'undefined' : JSON.stringify(payload);
    this.eventLog[component] = `${name} → ${value}`;
  }

  onNote(value: string): void {
    this.note = value;
  }

  showSnackbar(type: ISnackBarConfig['type'], hasBorder: boolean = true): void {
    this.snackbarService.openSnackbar({
      type,
      message: [`This is a ${type} snackbar message.`],
      icon: 'info',
      hasBorder,
    });
  }
}
