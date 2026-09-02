import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Size, Variant } from '../../models/ui/common-config.model';
import { Icon } from '../icon/icon';

@Component({
  selector: 'ely-avatar',
  imports: [CommonModule, Icon],
  templateUrl: './avatar.html',
  styleUrl: './avatar.css',
})
export class Avatar {
  /** The person's name. Drives the derived initials and the optional label. */
  @Input() label: string = '';
  /** Overrides the initials derived from `label`. */
  @Input() initials: string = '';
  /** Image URL. Takes precedence over initials and the icon. */
  @Input() image: string = '';
  /** Shown when there is no image and no initials to derive. */
  @Input() icon: string = 'person';
  /** Render `label` as text beside the circle. */
  @Input() showLabel: boolean = false;
  @Input() size: Size = 'md';
  @Input() variant: Variant = 'neutral';
  @Input() clickable: boolean = false;
  @Output() avatarClicked: EventEmitter<string> = new EventEmitter<string>();

  /**
   * Falls back image → initials → icon, so the component always renders
   * something. The source instead built a placehold.co URL from the label and
   * indexed into it unguarded, which threw a TypeError whenever the label was
   * empty — its own default state.
   */
  get mode(): 'image' | 'initials' | 'icon' {
    if (this.image) {
      return 'image';
    }
    return this.resolvedInitials ? 'initials' : 'icon';
  }

  get resolvedInitials(): string {
    if (this.initials) {
      return this.initials.toUpperCase();
    }

    const parts = this.label.trim().split(/\s+/).filter(Boolean);
    if (!parts.length) {
      return '';
    }

    const first = parts[0].charAt(0);
    const last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : '';
    return (first + last).toUpperCase();
  }

  onAvatarClicked(): void {
    if (this.clickable) {
      this.avatarClicked.emit(this.label);
    }
  }
}
