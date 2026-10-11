/** One link in a `Navbar`. */
export interface NavLink {
  label: string;
  /** Router URL, e.g. `/inventory`. Passed to `routerLink` and `navigateByUrl`. */
  route: string;
  /**
   * Only mark the link active on an exact URL match. Off by default, so
   * `/inventory/42` keeps the Inventory link highlighted.
   */
  exact?: boolean;
}
