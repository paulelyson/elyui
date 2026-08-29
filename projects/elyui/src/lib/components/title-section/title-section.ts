import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Size, Variant } from '../../models/ui/common-config.model';

@Component({
  selector: 'ely-title-section',
  imports: [CommonModule],
  templateUrl: './title-section.html',
  styleUrl: './title-section.css',
})
export class TitleSection {
  @Input() size: Size = 'lg';
  @Input() variant: Variant = 'primary';
  @Input() showBottomBorder: boolean = true;
}
