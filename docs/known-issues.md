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

## 2. Debug `console.log` in library source

**Severity:** high (ships to consumers) · **Component:** `Textarea` · **Status:** must fix before next publish

`projects/elyui/src/lib/components/textarea/textarea.ts` contains:

```ts
onBlur(): void {
  console.log('Textarea onBlur called');
  this.onTouched();
}
```

Added while investigating issue #1. This is **library source**, not demo code, so it ships to npm and
will fire in every consumer's console on every blur.

**Fix:** delete the line. Blocked only on issue #1 no longer needing it.

---

## 3. `Badge.closed` is typed as emitting a string but emits nothing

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

## 4. `Button` imports `MatIconModule` but never uses it

**Severity:** low · **Component:** `Button` · **Status:** ready to fix

`button.ts` has `imports: [CommonModule, MatIconModule, Icon, MatTooltipModule]`, but `button.html`
renders `<ely-icon>`, never `<mat-icon>`. The import is dead weight in the published bundle.

It also makes the demo's "Angular Material · Tooltip only" flag technically inaccurate — true in
spirit, wrong in the imports array.

**Fix:** remove `MatIconModule` from the imports array and the file's import statement.

---

## 5. `snackbar.css` references an undefined token

**Severity:** low · **Component:** `Snackbar` · **Status:** ready to fix

`snackbar.css` uses `var(--font-size-xl)` for the snackbar icon width, but `--font-size-xl` is not
defined in `projects/elyui/styles/elyui.css` — the scale stops at `lg`. The declaration silently
drops, so that width has never applied.

**Fix:** either use `var(--font-size-lg)`, or add `--font-size-xl` to the theme if the scale should
genuinely extend. Prefer the former unless another component needs `xl`.

---

## Grouping for a release

Issues **3, 4, and 5** are small, independent, and ready — they would ride together in a single
patch release. Issue **2** must be resolved before *any* publish. Issue **1** is untriaged and
should not block a release.
