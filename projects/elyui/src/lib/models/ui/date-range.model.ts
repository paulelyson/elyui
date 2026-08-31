/**
 * The value of a `DateRangePicker`.
 *
 * Both ends are ISO date strings (`yyyy-mm-dd`) — the format a native
 * `<input type="date">` reads and writes — so no parsing or locale conversion
 * is needed anywhere.
 */
export interface DateRange {
  start: string;
  end: string;
}
