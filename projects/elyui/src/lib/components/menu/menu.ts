import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { ConnectedPosition } from '@angular/cdk/overlay';
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { Size } from '../../models/ui/common-config.model';
import { MenuItem, MenuPosition } from '../../models/ui/menu.model';
import { Icon } from '../icon/icon';

/** The gap, in pixels, between the trigger and the panel. */
const OFFSET: number = 4;

const POSITIONS: Record<MenuPosition, ConnectedPosition> = {
  'below-start': {
    originX: 'start',
    originY: 'bottom',
    overlayX: 'start',
    overlayY: 'top',
    offsetY: OFFSET,
  },
  'below-end': {
    originX: 'end',
    originY: 'bottom',
    overlayX: 'end',
    overlayY: 'top',
    offsetY: OFFSET,
  },
  'above-start': {
    originX: 'start',
    originY: 'top',
    overlayX: 'start',
    overlayY: 'bottom',
    offsetY: -OFFSET,
  },
  'above-end': {
    originX: 'end',
    originY: 'top',
    overlayX: 'end',
    overlayY: 'bottom',
    offsetY: -OFFSET,
  },
};

/** Preference order per requested position: flip vertically first, then horizontally. */
const FALLBACKS: Record<MenuPosition, MenuPosition[]> = {
  'below-start': ['below-start', 'above-start', 'below-end', 'above-end'],
  'below-end': ['below-end', 'above-end', 'below-start', 'above-start'],
  'above-start': ['above-start', 'below-start', 'above-end', 'below-end'],
  'above-end': ['above-end', 'below-end', 'above-start', 'below-start'],
};

/**
 * A dropdown menu: a trigger, and a panel of actions that opens beneath it.
 *
 * Behaviour comes from the CDK menu — the same primitives Material's menu is
 * built on, minus Material's skin. That covers closing on an outside click or
 * Escape, returning focus to the trigger, arrow-key and typeahead navigation,
 * and the `menu`/`menuitem` roles. The panel is elyui's own.
 *
 * Whatever you project becomes the trigger's content; an element marked
 * `elyMenuHeader` becomes a non-interactive header at the top of the panel:
 *
 * ```html
 * <ely-menu [items]="items" (itemSelected)="onItem($event)">
 *   <ely-avatar label="Kace Cee" [showLabel]="true" />
 *   <div elyMenuHeader>Kace Cee</div>
 * </ely-menu>
 * ```
 */
@Component({
  selector: 'ely-menu',
  imports: [CommonModule, CdkMenuTrigger, CdkMenu, CdkMenuItem, Icon],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu implements OnChanges {
  @Input() items: MenuItem[] = [];
  /** Preferred side. The panel flips when this one will not fit. */
  @Input() position: MenuPosition = 'below-end';
  @Input() size: Size = 'sm';
  /** Renders an icon in the trigger, before any projected content — e.g. `more_vert`. */
  @Input() icon: string = '';
  /**
   * Accessible name for the trigger. Required when the trigger has no visible
   * text, such as an icon on its own; otherwise the projected text names it.
   */
  @Input() triggerLabel: string = '';
  @Input() disabled: boolean = false;
  @Input() hasBorder: boolean = true;
  @Input() hasFocusGlow: boolean = true;

  @Output() itemSelected: EventEmitter<MenuItem> = new EventEmitter<MenuItem>();
  @Output() opened: EventEmitter<void> = new EventEmitter<void>();
  @Output() closed: EventEmitter<void> = new EventEmitter<void>();

  /**
   * Built once per `position` change rather than in a getter: the CDK trigger
   * treats a new array as a new input, so a getter would hand it a fresh one on
   * every change-detection pass.
   */
  connectedPositions: ConnectedPosition[] = this.buildPositions(this.position);

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['position']) {
      this.connectedPositions = this.buildPositions(this.position);
    }
  }

  select(item: MenuItem): void {
    // The CDK already ignores triggers on an aria-disabled item; this guards
    // against a `disabled` flipped on while the panel is open.
    if (item.disabled) {
      return;
    }
    this.itemSelected.emit(item);
  }

  private buildPositions(position: MenuPosition): ConnectedPosition[] {
    return FALLBACKS[position].map((side: MenuPosition): ConnectedPosition => POSITIONS[side]);
  }
}
