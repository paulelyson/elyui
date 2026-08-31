import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Size } from '../../models/ui/common-config.model';
import { RowColumnConfig } from '../../models/ui/data-row.model';
import { Badge } from '../badge/badge';
import { Button } from '../button/button';
import { Icon } from '../icon/icon';

@Component({
  selector: 'ely-data-row',
  imports: [CommonModule, Badge, Button, Icon],
  templateUrl: './data-row.html',
  styleUrl: './data-row.css',
  host: {
    '[class.has-divider]': 'hasDivider',
  },
})
export class DataRow {
  @Input() columns: RowColumnConfig[] = [];
  @Input() showHeader: boolean = false;
  @Input() size: Size = 'sm';
  @Input() hasDivider: boolean = true;
  /**
   * Shown when an `'image'` column has no `image`. Empty by default — the
   * source hardcoded a placehold.co URL, which made every empty cell issue a
   * network request to a third party. A neutral placeholder is drawn instead.
   */
  @Input() placeholderImage: string = '';
  @Output() actionClicked: EventEmitter<string> = new EventEmitter<string>();

  get gridTemplateColumns(): string {
    return this.columns.map((column) => `${column.weight ?? 1}fr`).join(' ');
  }

  asArray(content: string | string[] | undefined): string[] {
    if (!content) {
      return [];
    }
    return Array.isArray(content) ? content : [content];
  }

  onActionClicked(name: string): void {
    this.actionClicked.emit(name);
  }
}
