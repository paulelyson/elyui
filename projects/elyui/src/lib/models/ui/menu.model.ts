import { Variant } from './common-config.model';

/**
 * Where the panel opens relative to its trigger. When the preferred side will
 * not fit, it flips vertically first, then to the other horizontal alignment.
 */
export type MenuPosition = 'below-start' | 'below-end' | 'above-start' | 'above-end';

/** One entry in a `Menu`. `itemSelected` emits the whole item. */
export interface MenuItem {
  value: string;
  label: string;
  icon?: string;
  /** Colours the label and icon, e.g. `danger` for a destructive action. */
  variant?: Variant;
  disabled?: boolean;
  /** Draws a separator line above this item. */
  dividerBefore?: boolean;
}
