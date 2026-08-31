/**
 * A tab in a `Tab` strip.
 *
 * `Tab.tabs` also accepts a plain `string[]`, in which case each string is used
 * as both the value and the label.
 */
export interface TabOption {
  value: string;
  label: string;
  icon?: string;
  disabled?: boolean;
}
