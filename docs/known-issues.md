# Known issues

Defects found but deliberately not fixed yet, so they don't get lost between sessions.

Keep this file honest: when something is fixed, delete its entry rather than marking it done — git
history is the record. When a new defect is found and consciously deferred, add it here rather than
leaving it in a chat log or a planning file.

Severity is about impact on someone who has installed the package, not on how hard it is to fix.

---

## 1. Textarea `touched` state does not behave as expected

**Severity:** medium · **Component:** `Textarea` · **Status:** untriaged

The `(blur)` handler on the `<textarea>` **does** fire — confirmed with a `console.log` in
`Textarea.onBlur()` — but the demo's `remarksControl.touched` readout does not reflect the expected
state.

So the event wiring is fine. Do **not** assume the original diagnosis ("`touched` is registered but
never called", the defect this component was migrated to fix) still describes the problem: the
callback demonstrably runs, so the remaining fault is somewhere after it.

Candidates to check when this is picked up:

- Whether `registerOnTouched` is actually invoked — i.e. whether `onTouched` is still the default
  no-op assigned at declaration.
- Change-detection timing on the demo readout.
- Whether the demo expression is simply being misread.

**Reproduce:** demo page → Textarea → "Binding — [formControl]" block. Focus the field, then blur it,
and watch the `touched`/`untouched` readout.

**Why it matters:** a control that never reaches `ng-touched` silently breaks every "show the error
only after blur" validation pattern. There is no visible symptom until validation is wired up, which
is what makes it worth writing down.

---

## 2. `Badge.closed` is typed as emitting a string but emits nothing

**Severity:** medium · **Component:** `Badge` · **Status:** ready to fix

`projects/elyui/src/lib/components/badge/badge.ts`:

```ts
@Output() closed: EventEmitter<string> = new EventEmitter<string>();

onClosed(): void {
  this.closed.emit();   // no argument
}
```

TypeScript tells consumers `$event` is a `string`; at runtime it is `undefined`. Someone writing
`(closed)="remove($event)"` with `remove(id: string)` gets a silent `undefined` and **no compile
error** — the type system actively misleads them.

**Fix:** change to `EventEmitter<void>`. Badge has no identifying input (no `value`/`id`) to emit,
so making the payload meaningful would mean adding one — a larger change, and not obviously wanted.

---

## 3. `Button` imports `MatIconModule` but never uses it

**Severity:** low · **Component:** `Button` · **Status:** ready to fix

`button.ts` has `imports: [CommonModule, MatIconModule, Icon, MatTooltipModule]`, but `button.html`
renders `<ely-icon>`, never `<mat-icon>`. The import is dead weight in the published bundle.

It also makes the demo's "Angular Material · Tooltip only" flag technically inaccurate — true in
spirit, wrong in the imports array.

**Fix:** remove `MatIconModule` from the imports array and the file's import statement.

---

## 4. `snackbar.css` references an undefined token

**Severity:** low · **Component:** `Snackbar` · **Status:** ready to fix

`snackbar.css` uses `var(--font-size-xl)` for the snackbar icon width, but `--font-size-xl` is not
defined in `projects/elyui/styles/elyui.css` — the scale stops at `lg`. The declaration silently
drops, so that width has never applied.

**Fix:** either use `var(--font-size-lg)`, or add `--font-size-xl` to the theme if the scale should
genuinely extend. Prefer the former unless another component needs `xl`.

---

## 5. Field CSS is duplicated across five components

**Severity:** low (no user-facing symptom yet) · **Components:** `TextInput`, `Textarea`, `Dropdown`, `Datepicker`, `DateRangePicker` · **Status:** tech debt

All five carry a near-identical ~120 lines of CSS: `.field__label`, `.field__tag`, `.field__box`,
the four size classes, the six variant classes, `:focus-within`, and the `borderless`/`radiusless`
overrides. They were duplicated deliberately — extracting shared styles mid-migration would have
meant refactoring already-published components — but the copies will drift.

Drift here is not hypothetical: this project has already shipped **five** silently-dead
`var(--…)` references (`--fornt-size-sm`, `--color-text-gray`, `--color-text-primary-strong`,
`--color-border-primary-active`, `--font-size-xl`). A typo in one copy of the field CSS fails the
same way — no error, no warning, just a style that never applies.

**Fix options, in rough order of preference:**

1. A shared `field.css` imported by each component's stylesheet (`@import` resolves in
   ng-packagr), keeping encapsulation intact.
2. A `.ely-field` block in the global `elyui.css`, with components using those class names. Less
   encapsulated, but zero duplication.

Worth doing before the remaining field-shaped components (`autocomplete`, `file-input`) land and
make it seven copies.

## 6. Autocomplete's panel is clipped by `overflow: hidden` ancestors

**Severity:** medium · **Component:** `Autocomplete` · **Status:** known limitation, documented

The suggestion panel is absolutely positioned inside the component rather than portaled to the
body. Two consequences:

- an ancestor with `overflow: hidden` **clips** it — raising `z-index` does nothing, because the
  clipping happens before painting
- it does not flip upward when the field sits near the bottom of the viewport

This is not theoretical: it broke on the very first render, because the demo's own
`.example` wrapper had `overflow: hidden`. That wrapper has been fixed — but any consumer putting an
autocomplete inside a card, dialog, or scroll container with hidden overflow will hit it.

**The published README no longer documents this.** It used to, and the caveat was deliberately
dropped when the README was cut down to a short pitch. So a consumer now hits this with no warning
anywhere, which raises the priority of an actual fix rather than lowering it.

**Fix:** port the panel to `@angular/cdk/overlay`, which is already a peer dependency. It handles
viewport-aware flipping, scroll strategies, and escaping clipping ancestors. The trade is that the
panel then renders outside the component's view encapsulation, so its CSS has to move to a global
stylesheet — the same constraint that applies to `Snackbar`.

Deferred deliberately: the hand-rolled version was chosen to avoid a dependency, and the limitation
is acceptable in ordinary form layouts.

## Grouping for a release

Issues **2, 3, and 4** are small, independent, and ready — they would ride together in a single
patch release. Issue **1** is untriaged and should not block a release.

Nothing here currently blocks publishing.
