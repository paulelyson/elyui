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
  Avatar,
  DataRow,
  RowColumnConfig,
  FileInput,
  FileRejection,
  Tab,
  TabOption,
  Datepicker,
  DateRangePicker,
  DateRange,
  Dropdown,
  DropdownOption,
  TextInput,
  Textarea,
  VerticalStepper,
  TitleSection,
  Tooltip,
  Menu,
  MenuItem,
  Navbar,
  NavLink,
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
    Avatar,
    DataRow,
    FileInput,
    Tab,
    Datepicker,
    DateRangePicker,
    Dropdown,
    TextInput,
    Textarea,
    VerticalStepper,
    TitleSection,
    Tooltip,
    Menu,
    Navbar,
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

  // Tab demos.
  protected activeTab: number = 0;
  protected activeSection: number = 0;
  protected readonly sections: TabOption[] = [
    { value: 'details', label: 'Details', icon: 'info' },
    { value: 'history', label: 'History', icon: 'history' },
    { value: 'audit', label: 'Audit log', icon: 'lock', disabled: true },
  ];

  // Menu demos.
  protected readonly rowActions: MenuItem[] = [
    { value: 'edit', label: 'Edit', icon: 'edit' },
    { value: 'duplicate', label: 'Duplicate', icon: 'content_copy' },
    { value: 'delete', label: 'Delete', icon: 'delete', variant: 'danger', dividerBefore: true },
  ];
  protected readonly accountActions: MenuItem[] = [
    { value: 'password', label: 'Change password', icon: 'password' },
    { value: 'logout', label: 'Log out', icon: 'logout', dividerBefore: true },
  ];
  protected readonly itemOptions: MenuItem[] = [
    { value: 'open', label: 'Open' },
    { value: 'share', label: 'Share', icon: 'share', variant: 'accent' },
    { value: 'archive', label: 'Archive (no permission)', icon: 'archive', disabled: true },
    { value: 'delete', label: 'Delete', icon: 'delete', variant: 'danger', dividerBefore: true },
  ];
  protected readonly shortMenu: MenuItem[] = [
    { value: 'one', label: 'Option one' },
    { value: 'two', label: 'Option two' },
  ];

  // Navbar demos.
  protected readonly navLinks: NavLink[] = [
    { label: 'Inventory', route: '/inventory' },
    { label: 'Borrow', route: '/borrow' },
    { label: 'History', route: '/history' },
  ];

  // File input demos.
  protected fileStatus: string = '';

  // Data row demos.
  protected readonly dataRows: { id: number; columns: RowColumnConfig[] }[] = [
    {
      id: 1,
      columns: [
        { id: 1, type: 'image', header: '', weight: 0.4 },
        {
          id: 2,
          type: 'title',
          header: 'Equipment',
          weight: 2,
          content: 'Laptop — Dell',
          subtitle: 'SN-004821',
        },
        { id: 3, type: 'text', header: 'Location', content: 'Lab 2' },
        { id: 6, type: 'text', header: 'Checked', content: 'Mon 9:00 AM', muted: true },
        { id: 4, type: 'badge', header: 'Status', variant: 'success', content: ['Available'] },
        {
          id: 5,
          type: 'action',
          header: '',
          actions: [
            { name: 'Edit', icon: 'edit' },
            { name: 'Delete', icon: 'delete', variant: 'danger' },
          ],
        },
      ],
    },
    {
      id: 2,
      columns: [
        { id: 1, type: 'image', header: '', weight: 0.4 },
        {
          id: 2,
          type: 'title',
          header: 'Equipment',
          weight: 2,
          content: 'Projector — Epson',
          subtitle: 'SN-001204',
        },
        { id: 3, type: 'text', header: 'Location', content: 'AV Room' },
        { id: 6, type: 'text', header: 'Checked', content: 'Tue 2:30 PM', muted: true },
        { id: 4, type: 'badge', header: 'Status', variant: 'warning', content: ['Borrowed'] },
        {
          id: 5,
          type: 'action',
          header: '',
          actions: [
            { name: 'Edit', icon: 'edit' },
            { name: 'Delete', icon: 'delete', variant: 'danger' },
          ],
        },
      ],
    },
  ];

  protected readonly actionRow: RowColumnConfig[] = [
    { id: 1, type: 'title', header: 'Item', weight: 2, content: 'Monitor — LG' },
    {
      id: 2,
      type: 'action',
      header: 'Actions',
      weight: 2,
      actions: [
        { type: 'button', name: 'Edit', icon: 'edit' },
        { type: 'icon', name: 'archive', icon: 'archive', tooltip: 'Archive' },
        { type: 'badge', name: 'Overdue', variant: 'danger' },
      ],
    },
  ];

  protected readonly sizeRow: RowColumnConfig[] = [
    { id: 1, type: 'image', header: '', weight: 0.4 },
    { id: 2, type: 'title', header: 'Equipment', weight: 2, content: 'Keyboard', subtitle: 'SN-9910' },
    { id: 3, type: 'badge', header: 'Status', variant: 'accent', content: ['In stock'] },
  ];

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

  onFilesSelected(files: File[]): void {
    this.fileStatus = `accepted: ${files.map((file) => file.name).join(', ')}`;
  }

  onFilesRejected(rejections: FileRejection[]): void {
    this.fileStatus = rejections
      .map((rejection) => `rejected: ${rejection.file.name} (${rejection.reason})`)
      .join(' · ');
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
