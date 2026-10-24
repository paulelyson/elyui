import { ButtonAppearance } from './button-config.model';
import { Size, Variant } from './common-config.model';

export type RowContentType = 'image' | 'title' | 'text' | 'badge' | 'action';

/**
 * An action rendered in a column of type `'action'`.
 *
 * Note: the source defined this as a class with constructor defaults. It is an
 * interface here, matching `DropdownOption` and `AutocompleteOption` — build
 * them as plain object literals; the component supplies the fallbacks.
 */
export interface RowActionConfig {
  /** Defaults to `'button'`. */
  type?: 'icon' | 'button' | 'badge';
  name: string;
  icon?: string;
  size?: Size;
  variant?: Variant;
  tooltip?: string;
  appearance?: ButtonAppearance;
}

export interface RowColumnConfig {
  id: number;
  type: RowContentType;
  /** Drives the header row. */
  header: string;
  /** Text, or a list of strings for `'text'` and `'badge'` columns. */
  content?: string | string[];
  /** Only for `type: 'title'`. */
  subtitle?: string;
  /** Only for `type: 'image'`. */
  image?: string;
  /** Relative column width. Defaults to 1. */
  weight?: number;
  variant?: Variant;
  /** Only for `type: 'text'`. Secondary detail: italic, light grey, a step smaller. */
  muted?: boolean;
  /** Only for `type: 'action'`. */
  actions?: RowActionConfig[];
}
