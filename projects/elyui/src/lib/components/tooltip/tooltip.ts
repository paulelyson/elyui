import {
  ConnectedPosition,
  ConnectionPositionPair,
  FlexibleConnectedPositionStrategy,
  Overlay,
  OverlayRef,
} from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import {
  ComponentRef,
  Directive,
  ElementRef,
  Input,
  OnChanges,
  OnDestroy,
  Renderer2,
  SimpleChanges,
  ViewContainerRef,
} from '@angular/core';
import { Subscription } from 'rxjs';
import { Size, Variant } from '../../models/ui/common-config.model';
import { TooltipPosition } from '../../models/ui/tooltip.model';
import { TooltipPanel } from './tooltip-panel';

/** Fallback ids so `aria-describedby` always points at something unique. */
let nextId: number = 0;

/** The gap, in pixels, between the trigger and the tooltip surface. Leaves room for the arrow. */
const OFFSET: number = 8;

/** Where each side connects, and which sides to fall back to when it will not fit. */
const POSITIONS: Record<TooltipPosition, ConnectedPosition> = {
  above: {
    originX: 'center',
    originY: 'top',
    overlayX: 'center',
    overlayY: 'bottom',
    offsetY: -OFFSET,
  },
  below: {
    originX: 'center',
    originY: 'bottom',
    overlayX: 'center',
    overlayY: 'top',
    offsetY: OFFSET,
  },
  left: {
    originX: 'start',
    originY: 'center',
    overlayX: 'end',
    overlayY: 'center',
    offsetX: -OFFSET,
  },
  right: {
    originX: 'end',
    originY: 'center',
    overlayX: 'start',
    overlayY: 'center',
    offsetX: OFFSET,
  },
};

/** Preference order per requested side: the opposite side first, then the perpendicular pair. */
const FALLBACKS: Record<TooltipPosition, TooltipPosition[]> = {
  above: ['above', 'below', 'right', 'left'],
  below: ['below', 'above', 'right', 'left'],
  left: ['left', 'right', 'above', 'below'],
  right: ['right', 'left', 'above', 'below'],
};

/**
 * A tooltip that owes nothing to Angular Material.
 *
 * Positioning, viewport flipping and scroll handling come from the CDK overlay —
 * already a peer dependency, and the thing Material's own tooltip is built on —
 * while the surface is an elyui component wearing the library's own skin.
 *
 * One line on any element:
 *
 * ```html
 * <button elyTooltip="Save this draft">Save</button>
 * ```
 */
@Directive({
  selector: '[elyTooltip]',
  host: {
    '(mouseenter)': 'show()',
    '(mouseleave)': 'hide()',
    '(focusin)': 'show()',
    '(focusout)': 'hide()',
    '(touchstart)': 'show()',
    '(touchend)': 'hide()',
    '(touchcancel)': 'hide()',
  },
})
export class Tooltip implements OnChanges, OnDestroy {
  /** The message. An empty string disables the tooltip, so `[elyTooltip]="maybe"` is safe. */
  @Input('elyTooltip') text: string = '';

  /** Preferred side. The tooltip flips to a fallback when this one will not fit. */
  @Input() tooltipPosition: TooltipPosition = 'above';

  @Input() tooltipSize: Size = 'sm';
  @Input() tooltipVariant: Variant = 'neutral';
  @Input() tooltipDisabled: boolean = false;
  @Input() tooltipShowDelay: number = 200;
  @Input() tooltipHideDelay: number = 0;
  @Input() tooltipHasArrow: boolean = true;
  @Input() tooltipHasBorder: boolean = true;

  private readonly panelId: string = `ely-tooltip-${nextId++}`;

  /** The side the CDK actually settled on, which the arrow follows. */
  private renderedPosition: TooltipPosition = 'above';

  private overlayRef: OverlayRef | null = null;
  private panelRef: ComponentRef<TooltipPanel> | null = null;
  private subscriptions: Subscription | null = null;
  private showTimer: ReturnType<typeof setTimeout> | null = null;
  private hideTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    private overlay: Overlay,
    private host: ElementRef<HTMLElement>,
    private viewContainerRef: ViewContainerRef,
    private renderer: Renderer2,
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.overlayRef) {
      return;
    }

    // Text that empties out, or a tooltip disabled mid-hover, has to close itself —
    // nothing else will fire once the pointer has already settled on the trigger.
    if (!this.canShow) {
      this.hideNow();
      return;
    }

    // The preferred side is baked into the position strategy when the overlay is
    // built, so changing it mid-hover cannot be patched onto the open panel —
    // close instead and let the next hover open it against the new strategy.
    if (changes['tooltipPosition']) {
      this.hideNow();
      return;
    }

    this.syncPanel();
  }

  ngOnDestroy(): void {
    this.clearTimers();
    this.detach();
  }

  show(): void {
    this.clearTimers();

    if (!this.canShow || this.overlayRef) {
      return;
    }

    this.showTimer = setTimeout((): void => {
      this.showTimer = null;
      this.attach();
    }, this.tooltipShowDelay);
  }

  hide(): void {
    this.clearTimers();

    if (!this.overlayRef) {
      return;
    }

    this.hideTimer = setTimeout((): void => {
      this.hideTimer = null;
      this.detach();
    }, this.tooltipHideDelay);
  }

  /** Closes without waiting out `tooltipHideDelay` — used by Escape and by input changes. */
  hideNow(): void {
    this.clearTimers();
    this.detach();
  }

  private get canShow(): boolean {
    return !this.tooltipDisabled && this.text.trim().length > 0;
  }

  private attach(): void {
    if (this.overlayRef || !this.canShow) {
      return;
    }

    const positions: ConnectedPosition[] = FALLBACKS[this.tooltipPosition].map(
      (side: TooltipPosition): ConnectedPosition => POSITIONS[side],
    );

    const positionStrategy: FlexibleConnectedPositionStrategy = this.overlay
      .position()
      .flexibleConnectedTo(this.host)
      .withPositions(positions)
      // Pushing the panel back into view would slide it off its trigger and leave
      // the arrow pointing at nothing. Flipping to a fallback side is the better trade.
      .withPush(false)
      .withFlexibleDimensions(false)
      .withViewportMargin(8);

    this.renderedPosition = this.tooltipPosition;

    this.overlayRef = this.overlay.create({
      positionStrategy,
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
      panelClass: 'ely-tooltip-overlay',
      hasBackdrop: false,
      disposeOnNavigation: true,
    });

    this.subscriptions = new Subscription();

    // Subscribed before the portal is attached on purpose: the strategy applies its
    // first position *during* attach, so subscribing afterwards would miss an opening
    // flip and leave the arrow on the requested side rather than the rendered one.
    // The panel does not exist yet at that point, so the side is recorded and the
    // explicit syncPanel() below applies it.
    this.subscriptions.add(
      positionStrategy.positionChanges.subscribe((change): void => {
        this.renderedPosition = this.resolveSide(change.connectionPair);
        this.syncPanel();
      }),
    );

    this.panelRef = this.overlayRef.attach(
      new ComponentPortal(TooltipPanel, this.viewContainerRef),
    );
    this.syncPanel();

    // Set imperatively rather than through a host binding: the tooltip opens from
    // a timer, and under zoneless change detection nothing would re-render the
    // binding afterwards. The panel is only described while it is on screen.
    this.renderer.setAttribute(this.host.nativeElement, 'aria-describedby', this.panelId);

    // The CDK dispatches document keydowns to the top-most overlay, so this works
    // for a hover-shown tooltip that never takes focus.
    this.subscriptions.add(
      this.overlayRef.keydownEvents().subscribe((event: KeyboardEvent): void => {
        if (event.key === 'Escape') {
          this.hideNow();
        }
      }),
    );
  }

  private detach(): void {
    if (this.overlayRef) {
      this.renderer.removeAttribute(this.host.nativeElement, 'aria-describedby');
    }

    this.subscriptions?.unsubscribe();
    this.subscriptions = null;

    this.overlayRef?.dispose();
    this.overlayRef = null;
    this.panelRef = null;
  }

  private syncPanel(): void {
    if (!this.panelRef) {
      return;
    }

    this.panelRef.setInput('text', this.text);
    this.panelRef.setInput('position', this.renderedPosition);
    this.panelRef.setInput('size', this.tooltipSize);
    this.panelRef.setInput('variant', this.tooltipVariant);
    this.panelRef.setInput('hasArrow', this.tooltipHasArrow);
    this.panelRef.setInput('hasBorder', this.tooltipHasBorder);
    this.panelRef.setInput('panelId', this.panelId);
    this.panelRef.changeDetectorRef.detectChanges();
  }

  /** Maps the connection the CDK settled on back to the side the panel should dress as. */
  private resolveSide(pair: ConnectionPositionPair): TooltipPosition {
    if (pair.originY === 'top' && pair.overlayY === 'bottom') {
      return 'above';
    }

    if (pair.originY === 'bottom' && pair.overlayY === 'top') {
      return 'below';
    }

    return pair.originX === 'start' && pair.overlayX === 'end' ? 'left' : 'right';
  }

  private clearTimers(): void {
    if (this.showTimer) {
      clearTimeout(this.showTimer);
      this.showTimer = null;
    }

    if (this.hideTimer) {
      clearTimeout(this.hideTimer);
      this.hideTimer = null;
    }
  }
}
