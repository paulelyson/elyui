/**
 * Width behaviour for form-field components.
 *
 * `full` (the default) leaves the host as `display: block`, so the field fills
 * whatever container it sits in — no wrapper div required.
 *
 * `auto` switches the host to `display: inline-block`, shrinking it to its
 * content. For an exact width, keep `full` and set one on the host from your
 * own stylesheet: `ely-textarea { width: 200px; }`.
 */
export type FieldWidth = 'full' | 'auto';
