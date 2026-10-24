/**
 * Source snippets shown alongside each live example on the overview page.
 *
 * These must be kept in sync by hand with the markup in `app.html` — each
 * entry is the exact code that renders the example directly beneath it.
 * When you change an example, change its snippet in the same edit.
 */
export const SNIPPETS = {
  // ── Avatar ────────────────────────────────────────────────────────────
  avatarFallback: `<!-- Falls back image → initials → icon, so it always
     renders something. Initials are derived from label. -->
<ely-avatar image="https://material.angular.dev/assets/img/examples/shiba2.jpg" label="Kace Cee" />
<ely-avatar label="Kace Cee" />
<ely-avatar />`,

  avatarLabel: `<!-- Circle only by default; showLabel adds the name beside it.
     The label auto-hides below 480px. -->
<ely-avatar label="Kace Cee" />
<ely-avatar label="Kace Cee" [showLabel]="true" />`,

  avatarSizes: `<ely-avatar size="xs" label="Kace Cee" />
<ely-avatar size="sm" label="Kace Cee" />
<ely-avatar size="md" label="Kace Cee" />
<ely-avatar size="lg" label="Kace Cee" />`,

  avatarVariants: `<ely-avatar variant="neutral" label="Ana Cruz" />
<ely-avatar variant="primary" label="Ben Diaz" />
<ely-avatar variant="accent" label="Cara Lim" />
<ely-avatar variant="success" label="Dan Reyes" />
<ely-avatar variant="warning" label="Eve Santos" />
<ely-avatar variant="danger" label="Fay Tan" />`,

  avatarClickable: `<!-- Only interactive when you ask for it: clickable adds the
     pointer, a button role, Enter/Space, and a focus ring.
     (avatarClicked) emits the label. -->
<ely-avatar label="Kace Cee" [showLabel]="true" [clickable]="true"
            (avatarClicked)="openMenu($event)" />`,

  avatarOverrides: `<!-- Explicit initials, or a different fallback icon. -->
<ely-avatar initials="AB" variant="accent" />
<ely-avatar icon="corporate_fare" variant="primary" />`,

  // ── Tab ───────────────────────────────────────────────────────────────
  tabBasic: `<!-- A label-only strip: it reports which tab is active and you
     render the content. Two-way binding works via [(selected)]. -->
<ely-tab [tabs]="['Details', 'History', 'Attachments']"
         [(selected)]="activeTab"
         (tabChange)="onTab($event)" />

@switch (activeTab) {
  @case (0) { <p>Details…</p> }
  @case (1) { <p>History…</p> }
  @case (2) { <p>Attachments…</p> }
}`,

  tabOptions: `<!-- TabOption[] adds icons, distinct values, and disabling. -->
<ely-tab [tabs]="sections" [(selected)]="activeSection" />

// In your component:
sections: TabOption[] = [
  { value: 'details', label: 'Details', icon: 'info' },
  { value: 'history', label: 'History', icon: 'history' },
  { value: 'audit', label: 'Audit log', icon: 'lock', disabled: true },
];`,

  tabVariants: `<ely-tab variant="accent" [tabs]="['One', 'Two', 'Three']" />
<ely-tab variant="primary" [tabs]="['One', 'Two', 'Three']" />
<ely-tab variant="danger" [tabs]="['One', 'Two', 'Three']" />`,

  tabLayout: `<!-- stretch shares the width equally; hasBorder drops the rail. -->
<ely-tab [stretch]="true" [tabs]="['One', 'Two', 'Three']" />
<ely-tab [hasBorder]="false" [tabs]="['One', 'Two', 'Three']" />`,

  // ── File input ────────────────────────────────────────────────────────
  fileInputBasic: `<!-- Click the zone or drop a file onto it. -->
<ely-file-input
  label="Photo"
  (filesSelected)="onFiles($event)"
  (fileRead)="preview = $event"
  (rejected)="onRejected($event)" />

// In your component:
onFiles(files: File[]): void { /* upload them */ }

// Rejections are emitted, not swallowed:
onRejected(rejections: FileRejection[]): void {
  for (const r of rejections) {
    this.snackbar.openSnackbar({
      type: 'error', icon: 'error',
      message: [\`\${r.file.name} — \${r.reason === 'size' ? 'too large' : 'wrong type'}\`],
    });
  }
}`,

  fileInputMultiple: `<!-- accept drives validation, not just the file dialog. -->
<ely-file-input
  label="Attachments"
  accept=".pdf,.docx"
  hint="PDF or Word, up to 2 MB"
  [multiple]="true"
  [maxSizeBytes]="2000000"
  [readAsDataUrl]="false" />`,

  fileInputStates: `<ely-file-input label="Primary" variant="primary" />
<ely-file-input label="Seamless" [hasBorder]="false" />
<ely-file-input label="Disabled" [disabled]="true" />`,

  // ── Data row ──────────────────────────────────────────────────────────
  dataRowBasic: `<!-- showHeader on the first row only; the rest inherit the
     column widths from their own weights. -->
@for (item of items; track item.id) {
  <ely-data-row
    [columns]="item.columns"
    [showHeader]="$first"
    (actionClicked)="onAction($event)" />
}

// In your component:
columns: RowColumnConfig[] = [
  { id: 1, type: 'image', header: '', weight: 0.4, image: '...' },
  { id: 2, type: 'title', header: 'Equipment', weight: 2,
    content: 'Laptop — Dell', subtitle: 'SN-004821' },
  { id: 3, type: 'text', header: 'Location', content: 'Lab 2' },
  // muted: secondary detail — italic, light grey, a step smaller.
  { id: 6, type: 'text', header: 'Checked', content: 'Mon 9:00 AM', muted: true },
  { id: 4, type: 'badge', header: 'Status', variant: 'success', content: ['Available'] },
  { id: 5, type: 'action', header: '', actions: [
    { name: 'Edit', icon: 'edit' },
    { name: 'Delete', icon: 'delete', variant: 'danger' },
  ]},
];`,

  dataRowActions: `<!-- Three action types. 'button' is the default. -->
{ id: 5, type: 'action', header: '', actions: [
  { type: 'button', name: 'Edit', icon: 'edit' },
  { type: 'icon',   name: 'archive', icon: 'archive', tooltip: 'Archive' },
  { type: 'badge',  name: 'Overdue', variant: 'danger' },
]}`,

  dataRowSizes: `<ely-data-row size="xs" [columns]="columns" />
<ely-data-row size="sm" [columns]="columns" />
<ely-data-row size="md" [columns]="columns" />
<ely-data-row size="lg" [columns]="columns" [hasDivider]="false" />`,

  // ── Autocomplete ──────────────────────────────────────────────────────
  autocompleteBasic: `<ely-autocomplete label="Equipment" [options]="equipment"
                  (optionSelected)="pick($event)" />

// In your component:
equipment: string[] = ['Laptop — Dell', 'Laptop — HP', 'Laptop stand', 'Monitor', 'Keyboard'];`,

  autocompleteOptions: `<!-- AutocompleteOption[] when the value differs from what's shown. -->
<ely-autocomplete label="Condition" [options]="conditionOptions" />

// In your component:
conditionOptions: AutocompleteOption[] = [
  { value: 'GOOD', label: 'Good' },
  { value: 'DAMAGED', label: 'Damaged' },
  { value: 'REPAIR', label: 'Under repair', disabled: true },
];`,

  autocompleteKeyboard: `<!-- ArrowDown / ArrowUp move the highlight (wrapping, skipping
     disabled entries), Enter selects, Escape closes.
     Clicking outside closes too. -->
<ely-autocomplete label="Try the keyboard" [options]="equipment" />`,

  autocompleteEmpty: `<!-- Type something with no match to see this. -->
<ely-autocomplete label="Equipment" emptyMessage="Nothing found"
                  [options]="equipment" />`,

  autocompleteStates: `<ely-autocomplete label="Danger" variant="danger" [options]="equipment" />
<ely-autocomplete label="Seamless" [hasBorder]="false" [options]="equipment" />
<ely-autocomplete label="Disabled" [disabled]="true" [options]="equipment" />`,

  autocompleteBinding: `<ely-autocomplete label="Equipment" [formControl]="equipmentControl"
                  [options]="equipment" />

// Selection is strict: typing free text clears the value until
// a real option is chosen, so the control never holds a stale
// value while the field shows something else.`,

  // ── Datepicker ────────────────────────────────────────────────────────
  datepickerBasic: `<!-- value is always ISO yyyy-mm-dd, whatever the browser displays. -->
<ely-datepicker label="Borrowed on" [(ngModel)]="borrowedOn" />

// In your component:
borrowedOn: string = '2026-12-25';`,

  datepickerBounds: `<!-- min and max are ISO strings; the browser greys out the rest. -->
<ely-datepicker label="Within 2026" min="2026-01-01" max="2026-12-31" />`,

  datepickerSizes: `<ely-datepicker label="Extra small" size="xs" />
<ely-datepicker label="Small" size="sm" />
<ely-datepicker label="Medium" size="md" />
<ely-datepicker label="Large" size="lg" />`,

  datepickerStates: `<ely-datepicker label="Danger" variant="danger" />
<ely-datepicker label="Seamless" [hasBorder]="false" />
<ely-datepicker label="Disabled" [disabled]="true" value="2026-12-25" />`,

  datepickerRange: `<!-- A separate component: one accessor, one value shape.
     The two ends cross-wire their min/max, so an invalid
     range cannot be selected in the first place. -->
<ely-date-range-picker label="Borrow period" [(ngModel)]="period" />

// In your component:
period: DateRange = { start: '', end: '' };`,

  datepickerRangeBounds: `<ely-date-range-picker
  label="Within 2026"
  startLabel="Start"
  endLabel="End"
  min="2026-01-01"
  max="2026-12-31"
  [(ngModel)]="period" />`,

  // ── Dropdown ──────────────────────────────────────────────────────────
  dropdownBasic: `<!-- options accepts a plain string[] ... -->
<ely-dropdown label="Condition" placeholder="Select..." [options]="conditions" />

// In your component:
conditions: string[] = ['Good', 'Damaged', 'Under repair'];`,

  dropdownOptions: `<!-- ...or DropdownOption[] when the value differs from the label. -->
<ely-dropdown label="Status" placeholder="Select..." [options]="statuses" />

// In your component:
statuses: DropdownOption[] = [
  { value: 'AVAILABLE', label: 'Available' },
  { value: 'BORROWED', label: 'Borrowed' },
  { value: 'RETIRED', label: 'Retired', disabled: true },
];`,

  dropdownSizes: `<ely-dropdown label="Extra small" size="xs" [options]="conditions" />
<ely-dropdown label="Small" size="sm" [options]="conditions" />
<ely-dropdown label="Medium" size="md" [options]="conditions" />
<ely-dropdown label="Large" size="lg" [options]="conditions" />`,

  dropdownVariants: `<ely-dropdown label="Neutral" variant="neutral" [options]="conditions" />
<ely-dropdown label="Primary" variant="primary" [options]="conditions" />
<ely-dropdown label="Danger" variant="danger" [options]="conditions" />`,

  dropdownBorder: `<ely-dropdown label="Bordered" [options]="conditions" />
<ely-dropdown label="Seamless" [hasBorder]="false" [options]="conditions" />
<ely-dropdown label="Square" [hasRadius]="false" [options]="conditions" />

<!-- <select> has no readonly equivalent — use disabled. -->
<ely-dropdown label="Disabled" [disabled]="true" [options]="conditions" />`,

  dropdownBinding: `<!-- Works with ngModel, formControl, or plain value/valueChange. -->
<ely-dropdown label="Condition" [(ngModel)]="condition" [options]="conditions" />
<ely-dropdown label="Condition" [formControl]="conditionControl" [options]="conditions" />
<ely-dropdown label="Condition" [value]="condition"
              (valueChange)="condition = $event" [options]="conditions" />`,

  // ── Input ─────────────────────────────────────────────────────────────
  inputSizes: `<ely-input label="Extra small" size="xs" placeholder="xs" />
<ely-input label="Small" size="sm" placeholder="sm" />
<ely-input label="Medium" size="md" placeholder="md" />
<ely-input label="Large" size="lg" placeholder="lg" />`,

  inputVariants: `<!-- variant colours the focus ring and the suffix icon. -->
<ely-input label="Neutral" variant="neutral" placeholder="focus me" />
<ely-input label="Primary" variant="primary" placeholder="focus me" />
<ely-input label="Danger" variant="danger" placeholder="focus me" />`,

  inputTypes: `<!-- type passes straight through to the native input. -->
<ely-input label="Email" type="email" placeholder="you@example.com" />
<ely-input label="Password" type="password" placeholder="••••••••" />
<ely-input label="Number" type="number" placeholder="0" />`,

  inputSuffix: `<!-- Set suffixIconClickable to emit (suffixIconClick). -->
<ely-input label="Search" suffixIcon="search" placeholder="Equipment name" />

<ely-input
  label="Clearable"
  suffixIcon="close"
  [suffixIconClickable]="true"
  (suffixIconClick)="clear()" />`,

  inputBorder: `<ely-input label="Bordered" placeholder="default" />
<ely-input label="Seamless" [hasBorder]="false" placeholder="no border" />
<ely-input label="Square" [hasRadius]="false" placeholder="no radius" />`,

  inputStates: `<ely-input label="Disabled" [disabled]="true" value="Cannot edit" />
<ely-input label="Readonly" [readonly]="true" value="Can select, cannot edit" />`,

  inputWidth: `<!-- Fluid by default. width="auto" shrinks to content;
     for an exact width set one on the host: ely-input.narrow { width: 220px } -->
<ely-input label="Fluid (default)" />
<ely-input label="Auto" width="auto" />
<ely-input label="Pinned" class="narrow" />`,

  inputNgModel: `<ely-input label="Name" [(ngModel)]="name" />

// In your component:
name: string = '';`,

  inputFormControl: `<ely-input label="Name" [formControl]="nameControl" />

// In your component:
nameControl = new FormControl('');`,

  inputValueChange: `<!-- No form needed — plain [value] plus (valueChange). -->
<ely-input label="Name" [value]="name" (valueChange)="onName($event)" />`,

  // ── Textarea ──────────────────────────────────────────────────────────
  textareaSizes: `<ely-textarea label="Extra small" size="xs" placeholder="xs" />
<ely-textarea label="Small" size="sm" placeholder="sm" />
<ely-textarea label="Medium" size="md" placeholder="md" />
<ely-textarea label="Large" size="lg" placeholder="lg" />`,

  textareaVariants: `<!-- variant colours the focus ring. -->
<ely-textarea label="Neutral" variant="neutral" />
<ely-textarea label="Primary" variant="primary" />
<ely-textarea label="Danger" variant="danger" />`,

  textareaLabel: `<!-- label and tag are both optional; omit them for a bare field. -->
<ely-textarea label="Remarks" tag="(Optional)" placeholder="Add a note..." />
<ely-textarea placeholder="No label at all" />`,

  textareaBorder: `<ely-textarea label="Bordered" />
<ely-textarea label="Seamless" [hasBorder]="false" />
<ely-textarea label="Square" [hasRadius]="false" />`,

  textareaStates: `<ely-textarea label="Disabled" [disabled]="true" value="Cannot edit" />
<ely-textarea label="Readonly" [readonly]="true" value="Can select, cannot edit" />
<ely-textarea label="Taller" [rows]="6" />`,

  textareaWidth: `<!-- Fluid by default: the field fills its parent. -->
<ely-textarea label="Fluid (default)" />

<!-- width="auto" shrinks to content. -->
<ely-textarea label="Auto" width="auto" />

<!-- For an exact width, set it on the host from your own stylesheet:
     ely-textarea.narrow { width: 220px; } -->
<ely-textarea label="Pinned" class="narrow" />`,

  textareaLayout: `<!-- Block parent — fills the width. -->
<div>
  <ely-textarea label="Fills the parent" />
</div>

<!-- Flex row — sizes to content, so add flex:1 to grow.
     min-width:0 lets it shrink below its content width. -->
<div style="display:flex; gap:1rem; align-items:stretch">
  <ely-textarea label="flex: 1" style="flex:1; min-width:0" />
  <ely-textarea label="flex: 1" style="flex:1; min-width:0" />
</div>

<!-- Grid — fills its cell. Span with grid-column. -->
<div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem">
  <ely-textarea label="Cell one" />
  <ely-textarea label="Spans both" style="grid-column:1 / -1" />
</div>`,

  textareaNgModel: `<ely-textarea label="Remarks" [(ngModel)]="remarks" />
<p>{{ remarks }}</p>

// In your component:
remarks: string = '';`,

  textareaFormControl: `<ely-textarea label="Remarks" [formControl]="remarksControl" />
<p>{{ remarksControl.value }}</p>

// In your component:
remarksControl = new FormControl('');

// Blur the field and it becomes ng-touched, so
// "show the error only after blur" validation works.`,

  textareaValueChange: `<!-- No form needed — plain [value] plus (valueChange). -->
<ely-textarea label="Remarks" [value]="note" (valueChange)="onNote($event)" />

// In your component:
onNote(value: string): void {
  this.note = value;
}`,

  // ── Title section ─────────────────────────────────────────────────────
  titleBasic: `<!-- Whatever you project becomes the heading, so you keep
     control of the semantic element. -->
<ely-title-section>
  <h1>Inventory</h1>
</ely-title-section>`,

  titleSizes: `<ely-title-section size="xs">Extra small</ely-title-section>
<ely-title-section size="sm">Small</ely-title-section>
<ely-title-section size="md">Medium</ely-title-section>
<ely-title-section size="lg">Large (default)</ely-title-section>`,

  titleVariants: `<!-- variant colours both the heading and the rule beneath it. -->
<ely-title-section variant="neutral" size="sm">Neutral</ely-title-section>
<ely-title-section variant="primary" size="sm">Primary</ely-title-section>
<ely-title-section variant="accent" size="sm">Accent</ely-title-section>
<ely-title-section variant="danger" size="sm">Danger</ely-title-section>`,

  titleBorder: `<ely-title-section size="sm">With rule (default)</ely-title-section>
<ely-title-section size="sm" [showBottomBorder]="false">No rule</ely-title-section>`,

  titleSlot: `<!-- The heading is a flex row, so icons and badges sit inline. -->
<ely-title-section size="sm" variant="accent">
  <ely-icon name="inventory" size="lg" variant="accent" />
  <span>Equipment</span>
  <ely-badge variant="accent" size="sm">128</ely-badge>
</ely-title-section>`,

  titleTheme: `/* Resize without changing the size input: */
ely-title-section {
  --title-font-size: 3rem;
}`,

  // ── Vertical stepper ──────────────────────────────────────────────────
  stepperBasic: `<!-- Stack them; the connector line joins one step to the next.
     showLine="false" on the last one ends the chain. -->
<ely-vertical-stepper variant="success" title="Created" badgeContent="done" time="09:14" />
<ely-vertical-stepper variant="accent" title="In review" badgeContent="active" time="10:02" />
<ely-vertical-stepper variant="neutral" title="Archived" time="—" [showLine]="false" />`,

  stepperVariants: `<ely-vertical-stepper variant="neutral" title="Neutral" badgeContent="neutral" />
<ely-vertical-stepper variant="primary" title="Primary" badgeContent="primary" />
<ely-vertical-stepper variant="accent" title="Accent" badgeContent="accent" />
<ely-vertical-stepper variant="success" title="Success" badgeContent="success" />
<ely-vertical-stepper variant="warning" title="Warning" badgeContent="warning" />
<ely-vertical-stepper variant="danger" title="Danger" badgeContent="danger" [showLine]="false" />`,

  stepperSizes: `<ely-vertical-stepper size="xs" variant="accent" title="Extra small" time="xs" />
<ely-vertical-stepper size="sm" variant="accent" title="Small" time="sm" />
<ely-vertical-stepper size="md" variant="accent" title="Medium" time="md" />
<ely-vertical-stepper size="lg" variant="accent" title="Large" time="lg" [showLine]="false" />`,

  stepperContent: `<!-- Anything you project becomes the step body,
     and the connector line grows to match its height. -->
<ely-vertical-stepper variant="warning" title="Quantity updated" badgeContent="3 → 5" time="11:20">
  <p>Adjusted after the monthly stock count.</p>
</ely-vertical-stepper>

<ely-vertical-stepper variant="neutral" title="Closed" time="11:45" [showLine]="false" />`,

  // ── Icon ──────────────────────────────────────────────────────────────
  iconSizes: `<ely-icon name="star" size="xs" tooltip="xs" />
<ely-icon name="star" size="sm" tooltip="sm" />
<ely-icon name="star" size="md" tooltip="md" />
<ely-icon name="star" size="lg" tooltip="lg" />`,

  iconVariants: `<ely-icon name="circle" variant="neutral" tooltip="neutral" />
<ely-icon name="info" variant="primary" tooltip="primary" />
<ely-icon name="bookmark" variant="accent" tooltip="accent" />
<ely-icon name="check_circle" variant="success" tooltip="success" />
<ely-icon name="warning" variant="warning" tooltip="warning" />
<ely-icon name="error" variant="danger" tooltip="danger" />`,

  iconClickable: `<ely-icon name="favorite" [clickable]="true" tooltip="clickable" />
<ely-icon name="lock" [clickable]="false" tooltip="not clickable" />`,

  iconEvents: `<!-- Use (iconclicked), not (click).
     It emits the icon's own "name", so one handler can serve many icons. -->
<ely-icon name="favorite" (iconclicked)="onIcon($event)" />
<ely-icon name="delete" (iconclicked)="onIcon($event)" />

// In your component:
onIcon(name: string): void {
  console.log(name); // 'favorite' | 'delete'
}`,

  // ── Badge ─────────────────────────────────────────────────────────────
  badgeSizes: `<ely-badge size="xs" variant="primary">xs</ely-badge>
<ely-badge size="sm" variant="primary">sm</ely-badge>
<ely-badge size="md" variant="primary">md</ely-badge>
<ely-badge size="lg" variant="primary">lg</ely-badge>`,

  badgeVariants: `<ely-badge variant="neutral">neutral</ely-badge>
<ely-badge variant="primary">primary</ely-badge>
<ely-badge variant="accent">accent</ely-badge>
<ely-badge variant="success">success</ely-badge>
<ely-badge variant="warning">warning</ely-badge>
<ely-badge variant="danger">danger</ely-badge>`,

  badgeIcons: `<ely-badge variant="primary" [hasBadgeIcon]="true">info</ely-badge>
<ely-badge variant="danger" [hasCloseIcon]="true">closable</ely-badge>`,

  badgeBorder: `<ely-badge variant="primary">bordered</ely-badge>
<ely-badge variant="primary" [hasBorder]="false">seamless</ely-badge>`,

  badgeEvents: `<!-- (closed) fires when the close icon is clicked.
     It only renders when [hasCloseIcon] is true. -->
<ely-badge variant="danger" [hasCloseIcon]="true" (closed)="onDismiss()">
  dismiss me
</ely-badge>

// In your component:
onDismiss(): void {
  // Badge does not remove itself — you decide what happens.
  this.visible = false;
}`,

  // ── Button ────────────────────────────────────────────────────────────
  buttonSizes: `<ely-button size="xs" variant="primary">xs</ely-button>
<ely-button size="sm" variant="primary">sm</ely-button>
<ely-button size="md" variant="primary">md</ely-button>
<ely-button size="lg" variant="primary">lg</ely-button>`,

  buttonFilled: `<ely-button appearance="filled" variant="neutral">neutral</ely-button>
<ely-button appearance="filled" variant="primary">primary</ely-button>
<ely-button appearance="filled" variant="accent">accent</ely-button>
<ely-button appearance="filled" variant="success">success</ely-button>
<ely-button appearance="filled" variant="warning">warning</ely-button>
<ely-button appearance="filled" variant="danger">danger</ely-button>`,

  buttonTonal: `<ely-button appearance="tonal" variant="neutral">neutral</ely-button>
<ely-button appearance="tonal" variant="primary">primary</ely-button>
<ely-button appearance="tonal" variant="accent">accent</ely-button>
<ely-button appearance="tonal" variant="success">success</ely-button>
<ely-button appearance="tonal" variant="warning">warning</ely-button>
<ely-button appearance="tonal" variant="danger">danger</ely-button>`,

  buttonOutlined: `<ely-button appearance="outlined" variant="neutral">neutral</ely-button>
<ely-button appearance="outlined" variant="primary">primary</ely-button>
<ely-button appearance="outlined" variant="accent">accent</ely-button>
<ely-button appearance="outlined" variant="success">success</ely-button>
<ely-button appearance="outlined" variant="warning">warning</ely-button>
<ely-button appearance="outlined" variant="danger">danger</ely-button>`,

  buttonGhost: `<ely-button appearance="ghost" variant="neutral">neutral</ely-button>
<ely-button appearance="ghost" variant="primary">primary</ely-button>
<ely-button appearance="ghost" variant="accent">accent</ely-button>
<ely-button appearance="ghost" variant="success">success</ely-button>
<ely-button appearance="ghost" variant="warning">warning</ely-button>
<ely-button appearance="ghost" variant="danger">danger</ely-button>`,

  buttonLink: `<ely-button appearance="link" variant="neutral">neutral</ely-button>
<ely-button appearance="link" variant="primary">primary</ely-button>
<ely-button appearance="link" variant="accent">accent</ely-button>
<ely-button appearance="link" variant="success">success</ely-button>
<ely-button appearance="link" variant="warning">warning</ely-button>
<ely-button appearance="link" variant="danger">danger</ely-button>`,

  buttonIconOnly: `<ely-button appearance="icon" variant="neutral" icon="home" />
<ely-button appearance="icon" variant="primary" icon="star" />
<ely-button appearance="icon" variant="accent" icon="bookmark" />
<ely-button appearance="icon" variant="success" icon="check" />
<ely-button appearance="icon" variant="warning" icon="warning" />
<ely-button appearance="icon" variant="danger" icon="delete" />`,

  buttonWithIcon: `<ely-button appearance="tonal" variant="primary" icon="star">favorite</ely-button>
<ely-button appearance="outlined" variant="warning" icon="star">favorite</ely-button>`,

  buttonBorder: `<ely-button appearance="tonal" variant="primary">bordered</ely-button>
<ely-button appearance="tonal" variant="primary" [hasBorder]="false">seamless</ely-button>
<ely-button appearance="outlined" variant="danger">bordered</ely-button>
<ely-button appearance="outlined" variant="danger" [hasBorder]="false">seamless</ely-button>`,

  buttonRadius: `<ely-button appearance="filled" variant="primary">rounded</ely-button>
<ely-button appearance="filled" variant="primary" [hasRadius]="false">square</ely-button>`,

  buttonWidth: `<ely-button appearance="filled" variant="primary" width="width-filled">full width</ely-button>`,

  buttonDisabled: `<ely-button appearance="filled" variant="primary" [disabled]="true">disabled</ely-button>
<ely-button appearance="outlined" variant="primary" [disabled]="true">disabled</ely-button>`,

  buttonEvents: `<!-- Use (btnclicked), not (click).
     It emits the "action" input, so one handler can serve many buttons. -->
<ely-button action="save" (btnclicked)="onAction($event)">Save</ely-button>
<ely-button action="delete" variant="danger" (btnclicked)="onAction($event)">Delete</ely-button>

// In your component:
onAction(action: string): void {
  console.log(action); // 'save' | 'delete'
}`,

  // ── Toggle ────────────────────────────────────────────────────────────
  toggleState: `<ely-toggle label="off" [isChecked]="false" />
<ely-toggle label="on" [isChecked]="true" />`,

  toggleBadge: `<ely-toggle label="notifications" [isChecked]="true" [badge]="3" />`,

  toggleTooltip: `<ely-toggle label="hover me" tooltip="Enable notifications" />`,

  toggleFocusGlow: `<ely-toggle label="glow" [isChecked]="true" />
<ely-toggle label="no glow" [isChecked]="true" [hasFocusGlow]="false" />`,

  toggleEvents: `<!-- (toggle) emits the NEW checked state as a boolean. -->
<ely-toggle label="notifications" [isChecked]="enabled" (toggle)="onToggle($event)" />

// In your component:
onToggle(checked: boolean): void {
  this.enabled = checked;
}`,

  // ── Snackbar ──────────────────────────────────────────────────────────
  snackbarVariants: `// Inject the service, then open a snackbar imperatively.
constructor(private snackbarService: SnackbarService) {}

showSnackbar(type: ISnackBarConfig['type']): void {
  this.snackbarService.openSnackbar({
    type,
    message: [\`This is a \${type} snackbar message.\`],
    icon: 'info',
  });
}`,

  snackbarBorder: `// hasBorder defaults to true; pass false for a seamless surface.
this.snackbarService.openSnackbar({
  type: 'primary',
  message: ['This is a primary snackbar message.'],
  icon: 'info',
  hasBorder: false,
});`,

  // ── Segmented control ─────────────────────────────────────────────────
  segmentedPaperSize: `// In your component:
paperSizeOptions: SegmentedControlOption[] = [
  { value: 'A4', label: 'A4', icon: 'description' },
  { value: 'LETTER', label: 'Letter', icon: 'description' },
  { value: 'LEGAL', label: 'Legal (long bond)', icon: 'description' },
];

// In your template:
<ely-segmented-control [options]="paperSizeOptions" value="A4" />`,

  segmentedOrientation: `// In your component:
orientationOptions: SegmentedControlOption[] = [
  { value: 'portrait', label: 'Portrait', icon: 'crop_portrait' },
  { value: 'landscape', label: 'Landscape', icon: 'crop_landscape' },
];

// In your template:
<ely-segmented-control [options]="orientationOptions" value="portrait" />`,

  segmentedVariants: `<ely-segmented-control [options]="orientationOptions" value="portrait" variant="primary" />
<ely-segmented-control [options]="orientationOptions" value="portrait" variant="success" />
<ely-segmented-control [options]="orientationOptions" value="portrait" variant="danger" />`,

  segmentedSizes: `<ely-segmented-control [options]="orientationOptions" value="portrait" size="xs" />
<ely-segmented-control [options]="orientationOptions" value="portrait" size="lg" />`,

  segmentedBorder: `<ely-segmented-control [options]="orientationOptions" value="portrait" />
<ely-segmented-control [options]="orientationOptions" value="portrait" [hasBorder]="false" />`,

  segmentedRadius: `<ely-segmented-control [options]="orientationOptions" value="portrait" />
<ely-segmented-control [options]="orientationOptions" value="portrait" [hasRadius]="false" />`,

  segmentedDisabled: `<ely-segmented-control [options]="orientationOptions" value="portrait" [disabled]="true" />`,

  segmentedMultiple: `<ely-segmented-control
  [options]="paperSizeOptions"
  [multiple]="true"
  [value]="['A4', 'LETTER']" />`,

  segmentedEvents: `<!-- (valueChange) emits the selected value.
     With [multiple]="true" the payload is a string[] instead of a string. -->
<ely-segmented-control
  [options]="orientationOptions"
  value="portrait"
  (valueChange)="onOrientation($event)" />

// In your component:
onOrientation(value: string | string[]): void {
  console.log(value); // 'portrait' | 'landscape'
}`,

  // ── Tooltip ───────────────────────────────────────────────────────────
  tooltipSizes: `<ely-button appearance="tonal" elyTooltip="extra small" tooltipSize="xs">xs</ely-button>
<ely-button appearance="tonal" elyTooltip="small" tooltipSize="sm">sm</ely-button>
<ely-button appearance="tonal" elyTooltip="medium" tooltipSize="md">md</ely-button>
<ely-button appearance="tonal" elyTooltip="large" tooltipSize="lg">lg</ely-button>`,

  tooltipVariants: `<!-- tooltipVariant is independent of the trigger's own variant,
     so a neutral button can carry a danger tooltip. -->
<ely-button appearance="tonal" variant="primary" elyTooltip="primary" tooltipVariant="primary">primary</ely-button>
<ely-button appearance="tonal" variant="danger" elyTooltip="danger" tooltipVariant="danger">danger</ely-button>`,

  tooltipPositions: `<!-- The preferred side. If it will not fit, the tooltip flips to the
     opposite side, then to the perpendicular pair — and the arrow
     follows, so it always points back at the trigger. -->
<ely-button appearance="outlined" elyTooltip="above" tooltipPosition="above">above</ely-button>
<ely-button appearance="outlined" elyTooltip="below" tooltipPosition="below">below</ely-button>
<ely-button appearance="outlined" elyTooltip="left" tooltipPosition="left">left</ely-button>
<ely-button appearance="outlined" elyTooltip="right" tooltipPosition="right">right</ely-button>`,

  tooltipChrome: `<ely-button appearance="tonal" elyTooltip="with an arrow">arrow</ely-button>
<ely-button appearance="tonal" elyTooltip="no arrow" [tooltipHasArrow]="false">no arrow</ely-button>
<ely-button appearance="tonal" elyTooltip="seamless" [tooltipHasBorder]="false">seamless</ely-button>`,

  tooltipDelays: `<!-- tooltipShowDelay defaults to 200ms, tooltipHideDelay to 0. -->
<ely-button appearance="tonal" elyTooltip="opens instantly" [tooltipShowDelay]="0">no delay</ely-button>
<ely-button appearance="tonal" elyTooltip="waits 800ms" [tooltipShowDelay]="800">slow</ely-button>`,

  tooltipAnyElement: `<!-- It is a directive, so it attaches to anything —
     elyui components and plain HTML alike. -->
<ely-icon name="info" elyTooltip="it works on ely-icon" />
<ely-badge variant="primary" elyTooltip="…and on ely-badge">hover me</ely-badge>
<span elyTooltip="…and on plain HTML" tooltipVariant="accent">a plain span</span>`,

  tooltipDisabled: `<!-- An empty string disables the tooltip, so binding a value that
     might be blank is safe — no empty box ever appears. -->
<ely-button appearance="tonal" elyTooltip="never shown" [tooltipDisabled]="true">disabled</ely-button>
<ely-button appearance="tonal" [elyTooltip]="''">empty — no tooltip</ely-button>`,

  tooltipEvents: `// Tooltip has no @Output(). It opens on hover or focus and closes on
// mouseleave, blur or Escape — there is no state for a parent to observe.
//
// Import it like a component; it is a standalone directive:
import { Tooltip } from '@paulelyson/elyui';

@Component({ imports: [Tooltip], ... })`,

  // ── Menu ──────────────────────────────────────────────────────────────
  menuBasic: `<!-- icon draws the trigger; triggerLabel names it for screen readers,
     since an icon on its own has no text. -->
<ely-menu icon="more_vert" triggerLabel="More actions" [items]="rowActions" />

// In your component:
rowActions: MenuItem[] = [
  { value: 'edit', label: 'Edit', icon: 'edit' },
  { value: 'duplicate', label: 'Duplicate', icon: 'content_copy' },
  { value: 'delete', label: 'Delete', icon: 'delete', variant: 'danger', dividerBefore: true },
];`,

  menuTrigger: `<!-- Anything you project becomes the trigger, and elyMenuHeader
     elements become a header at the top of the panel. The trigger is
     already a <button>, so project non-interactive content — an avatar
     without clickable, text, an icon — never another button. -->
<ely-menu [items]="accountActions">
  <ely-avatar label="Kace Cee" variant="primary" [showLabel]="true" />
  <strong elyMenuHeader>Kace Cee</strong>
  <span elyMenuHeader>ID NUMBER: 2021-0001</span>
</ely-menu>`,

  menuItems: `<!-- Per item: icon, variant, disabled, and dividerBefore.
     Disabled items stay focusable so screen readers still find them. -->
<ely-menu icon="more_horiz" triggerLabel="File actions" [items]="itemOptions" />

itemOptions: MenuItem[] = [
  { value: 'open', label: 'Open' },
  { value: 'share', label: 'Share', icon: 'share', variant: 'accent' },
  { value: 'archive', label: 'Archive (no permission)', icon: 'archive', disabled: true },
  { value: 'delete', label: 'Delete', icon: 'delete', variant: 'danger', dividerBefore: true },
];`,

  menuSizes: `<ely-menu size="xs" icon="menu" [items]="shortMenu">xs</ely-menu>
<ely-menu size="sm" icon="menu" [items]="shortMenu">sm</ely-menu>
<ely-menu size="md" icon="menu" [items]="shortMenu">md</ely-menu>
<ely-menu size="lg" icon="menu" [items]="shortMenu">lg</ely-menu>`,

  menuPositions: `<!-- The preferred position. If it will not fit, the panel flips
     vertically first, then to the other alignment. -->
<ely-menu position="below-start" icon="south_east" [items]="shortMenu">below-start</ely-menu>
<ely-menu position="below-end" icon="south_west" [items]="shortMenu">below-end</ely-menu>
<ely-menu position="above-start" icon="north_east" [items]="shortMenu">above-start</ely-menu>
<ely-menu position="above-end" icon="north_west" [items]="shortMenu">above-end</ely-menu>`,

  menuChrome: `<ely-menu icon="menu" [items]="shortMenu">bordered</ely-menu>
<ely-menu icon="menu" [items]="shortMenu" [hasBorder]="false">seamless</ely-menu>
<ely-menu icon="menu" [items]="shortMenu" [hasFocusGlow]="false">no focus glow</ely-menu>
<ely-menu icon="menu" [items]="shortMenu" [disabled]="true">disabled</ely-menu>`,

  menuEvents: `<!-- (itemSelected) emits the whole MenuItem. (opened) and (closed)
     carry no payload. The panel closes itself after a selection. -->
<ely-menu
  icon="more_vert"
  triggerLabel="More actions"
  [items]="rowActions"
  (itemSelected)="onItem($event)"
  (opened)="onOpened()"
  (closed)="onClosed()" />

// In your component:
onItem(item: MenuItem): void {
  console.log(item.value); // 'edit' | 'duplicate' | 'delete'
}`,

  // ── Navbar ────────────────────────────────────────────────────────────
  navbarBasic: `<!-- Anything you project lands in the end slot. -->
<ely-navbar brand="elyui" brandLink="/" [links]="navLinks">
  <ely-button appearance="ghost">Log in</ely-button>
  <ely-button appearance="filled" variant="accent">Register</ely-button>
</ely-navbar>

// In your component:
navLinks: NavLink[] = [
  { label: 'Inventory', route: '/inventory' },
  { label: 'Borrow', route: '/borrow' },
  { label: 'History', route: '/history' },
];`,

  navbarAccount: `<ely-navbar brand="elyui" brandLink="/" [links]="navLinks">
  <ely-menu [items]="accountActions">
    <ely-avatar label="Kace Cee" variant="primary" [showLabel]="true" />
    <strong elyMenuHeader>Kace Cee</strong>
  </ely-menu>
</ely-navbar>`,

  navbarCollapsed: `<!-- Forced here with a huge collapseAt; normally this happens below
     768px. The end slot stays visible at every width. -->
<ely-navbar brand="elyui" brandLink="/" [links]="navLinks" [collapseAt]="100000">
  <ely-avatar label="Kace Cee" variant="primary" />
</ely-navbar>`,

  navbarSizes: `<!-- size scales the text; variant colours the brand and active link.
     Height, padding and link spacing are per-app tokens instead:
     ely-navbar { --navbar-height: 75px; --navbar-padding-inline: 3.5rem; } -->
<ely-navbar brand="small" size="sm" [links]="navLinks" />
<ely-navbar brand="large, accent" size="lg" variant="accent" [links]="navLinks" />`,

  navbarChrome: `<ely-navbar brand="seamless" [links]="navLinks" [hasBorder]="false" />
<ely-navbar brand="no focus glow" [links]="navLinks" [hasFocusGlow]="false" />`,

  navbarEvents: `// Navbar has no @Output(). Links navigate through the router, and the
// collapsed menu calls router.navigateByUrl() — so it needs provideRouter().
import { Navbar, NavLink } from '@paulelyson/elyui';

@Component({ imports: [Navbar], ... })`,

  snackbarEvents: `// Snackbar has no @Output() — it is opened imperatively and
// dismisses itself after \`duration\` ms (default 10000), or when the
// user clicks its close icon. There is no event to subscribe to.
this.snackbarService.openSnackbar({
  type: 'success',
  message: ['Saved.'],
  icon: 'check',
  duration: 4000,
});`,
} as const;
