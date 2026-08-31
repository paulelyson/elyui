/**
 * An option in an `Autocomplete`.
 *
 * `Autocomplete.options` also accepts a plain `string[]`, in which case each
 * string is used as both the value and the label.
 *
 * Note: the source component called the display field `view`. It is `label`
 * here to match `DropdownOption` and `SegmentedControlOption`.
 */
export interface AutocompleteOption {
  value: string;
  label: string;
  disabled?: boolean;
}
