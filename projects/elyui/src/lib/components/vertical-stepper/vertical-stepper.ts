import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Size, Variant } from '../../models/ui/common-config.model';
import { Badge } from '../badge/badge';

@Component({
  selector: 'ely-vertical-stepper',
  imports: [CommonModule, Badge],
  templateUrl: './vertical-stepper.html',
  styleUrl: './vertical-stepper.css',
})
export class VerticalStepper {
  @Input() variant: Variant = 'neutral';
  @Input() size: Size = 'sm';
  @Input() title: string = '';
  @Input() badgeContent: string = '';
  @Input() time: string = '';
  @Input() showLine: boolean = true;

  /** Keep the badge a step smaller than the stepper so it reads as secondary. */
  get badgeSize(): Size {
    return this.size === 'md' || this.size === 'lg' ? 'sm' : 'xs';
  }
}
