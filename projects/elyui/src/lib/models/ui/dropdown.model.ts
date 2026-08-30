/**
 * An option in a `Dropdown`.
 *
 * `Dropdown.options` also accepts a plain `string[]`, in which case each string
 * is used as both the value and the label.
 */
export interface DropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
}
