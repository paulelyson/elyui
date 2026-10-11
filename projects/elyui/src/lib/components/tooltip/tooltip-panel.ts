import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Size, Variant } from '../../models/ui/common-config.model';
import { TooltipPosition } from '../../models/ui/tooltip.model';

/**
 * The floating surface the `elyTooltip` directive renders into a CDK overlay.
 *
 * Not meant to be used directly — put `elyTooltip` on an element instead. It is
 * exported only because the directive creates it through a `ComponentPortal`.
 *
 * Its styles stay encapsulated even though the overlay lives on `document.body`:
 * the portal instantiates a real Angular component, so its scoped CSS applies
 * normally. Only the CDK's own pane element needs a global rule, which ships in
 * `styles/elyui.css`.
 */
@Component({
  selector: 'ely-tooltip-panel',
  imports: [CommonModule],
  templateUrl: './tooltip-panel.html',
  styleUrl: './tooltip-panel.css',
})
export class TooltipPanel {
  @Input() text: string = '';
  @Input() size: Size = 'sm';
  @Input() variant: Variant = 'neutral';

  /** The side actually rendered, which may differ from the requested one after a flip. */
  @Input() position: TooltipPosition = 'above';

  @Input() hasArrow: boolean = true;
  @Input() hasBorder: boolean = true;

  /** Id the trigger points at with `aria-describedby`. */
  @Input() panelId: string = '';
}
