import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  QueryList,
  ViewChildren,
} from '@angular/core';
import { Size, Variant } from '../../models/ui/common-config.model';
import { TabOption } from '../../models/ui/tab.model';
import { Icon } from '../icon/icon';

@Component({
  selector: 'ely-tab',
  imports: [CommonModule, Icon],
  templateUrl: './tab.html',
  styleUrl: './tab.css',
})
export class Tab {
  @Input() tabs: (string | TabOption)[] = [];
  /** Index of the active tab. Supports two-way binding via `selectedChange`. */
  @Input() selected: number = 0;
  @Input() size: Size = 'sm';
  @Input() variant: Variant = 'accent';
  /** Stretch tabs to share the full width equally. */
  @Input() stretch: boolean = false;
  /** The rail beneath the strip. */
  @Input() hasBorder: boolean = true;

  @Output() selectedChange: EventEmitter<number> = new EventEmitter<number>();
  @Output() tabChange: EventEmitter<TabOption> = new EventEmitter<TabOption>();

  @ViewChildren('tabButton') private tabButtons?: QueryList<ElementRef<HTMLButtonElement>>;

  /** Accepts `string[]` for convenience and normalises to a single shape. */
  get normalizedTabs(): TabOption[] {
    return this.tabs.map((tab) =>
      typeof tab === 'string' ? { value: tab, label: tab } : tab,
    );
  }

  select(index: number): void {
    const tab = this.normalizedTabs[index];
    if (!tab || tab.disabled || index === this.selected) {
      return;
    }
    this.selected = index;
    this.selectedChange.emit(index);
    this.tabChange.emit(tab);
  }

  /**
   * Arrow keys move selection directly (automatic activation), with Home and
   * End jumping to the ends. Angular Material supplied this for free — hand
   * rolling the strip means owning it.
   */
  onKeydown(event: KeyboardEvent): void {
    const options = this.normalizedTabs;
    if (!options.length) {
      return;
    }

    let next: number | null = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      const step = event.key === 'ArrowRight' ? 1 : -1;
      let candidate = this.selected;
      // Skip disabled tabs, wrapping at both ends.
      do {
        candidate = (candidate + step + options.length) % options.length;
      } while (options[candidate].disabled && candidate !== this.selected);
      next = candidate;
    } else if (event.key === 'Home') {
      next = options.findIndex((tab) => !tab.disabled);
    } else if (event.key === 'End') {
      next = options.map((tab) => !tab.disabled).lastIndexOf(true);
    }

    if (next === null || next < 0) {
      return;
    }

    event.preventDefault();
    this.select(next);
    this.tabButtons?.get(next)?.nativeElement.focus();
  }
}
