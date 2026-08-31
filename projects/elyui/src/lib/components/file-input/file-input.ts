import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Size, Variant } from '../../models/ui/common-config.model';
import { FieldWidth } from '../../models/ui/field-config.model';
import { FileRejection } from '../../models/ui/file-input.model';
import { Icon } from '../icon/icon';

/** Fallback ids so the label/control association always holds. */
let nextId: number = 0;

@Component({
  selector: 'ely-file-input',
  imports: [CommonModule, Icon],
  templateUrl: './file-input.html',
  styleUrl: './file-input.css',
  host: {
    '[class.width-auto]': "width === 'auto'",
  },
})
export class FileInput {
  @Input() label: string = '';
  @Input() tag: string = '';
  /** Native accept string. Also drives validation — see `matchesAccept`. */
  @Input() accept: string = 'image/*';
  @Input() multiple: boolean = false;
  /** Defaults to 5 MB. Set to 0 to disable the size check. */
  @Input() maxSizeBytes: number = 5_000_000;
  @Input() hint: string = 'Click or drag and drop to upload';
  /** Emit each accepted file as a data URL. Useful for image previews. */
  @Input() readAsDataUrl: boolean = true;
  @Input() size: Size = 'sm';
  @Input() variant: Variant = 'neutral';
  @Input() width: FieldWidth = 'full';
  @Input() hasBorder: boolean = true;
  @Input() hasRadius: boolean = true;
  @Input() disabled: boolean = false;
  @Input() id: string = `ely-file-input-${nextId++}`;

  /** Every accepted file, as `File` objects — what you actually upload. */
  @Output() filesSelected: EventEmitter<File[]> = new EventEmitter<File[]>();
  /** One data URL per accepted file, when `readAsDataUrl` is on. */
  @Output() fileRead: EventEmitter<string> = new EventEmitter<string>();
  /** Files that failed validation, so failures are never silent. */
  @Output() rejected: EventEmitter<FileRejection[]> = new EventEmitter<FileRejection[]>();

  isDragging: boolean = false;
  selected: File[] = [];

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.handleFiles(input.files);
    // Allows re-selecting the same file, which otherwise fires no change event.
    input.value = '';
  }

  onDragOver(event: DragEvent): void {
    if (this.disabled) {
      return;
    }
    event.preventDefault();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    this.isDragging = false;
  }

  onDrop(event: DragEvent): void {
    if (this.disabled) {
      return;
    }
    event.preventDefault();
    this.isDragging = false;
    this.handleFiles(event.dataTransfer?.files ?? null);
  }

  private handleFiles(list: FileList | null): void {
    if (!list || !list.length) {
      return;
    }

    const accepted: File[] = [];
    const rejections: FileRejection[] = [];

    /*
     * The source looped over `files.length` but always read `files[0]`, so
     * selecting three files processed the first one three times.
     */
    const files = Array.from(list);
    const candidates = this.multiple ? files : files.slice(0, 1);

    for (const file of candidates) {
      if (!this.matchesAccept(file)) {
        rejections.push({ file, reason: 'type' });
        continue;
      }
      if (this.maxSizeBytes > 0 && file.size > this.maxSizeBytes) {
        rejections.push({ file, reason: 'size' });
        continue;
      }
      accepted.push(file);
    }

    this.selected = accepted;

    if (accepted.length) {
      this.filesSelected.emit(accepted);
      if (this.readAsDataUrl) {
        accepted.forEach((file) => this.readFile(file));
      }
    }

    if (rejections.length) {
      this.rejected.emit(rejections);
    }
  }

  /**
   * Validates against the `accept` string rather than a hardcoded list. The
   * source only ever allowed jpeg and png, so `accept="application/pdf"` let a
   * user pick a PDF and then silently discarded it.
   */
  private matchesAccept(file: File): boolean {
    const accept = this.accept.trim();
    if (!accept) {
      return true;
    }

    const type = file.type.toLowerCase();
    const name = file.name.toLowerCase();

    return accept
      .split(',')
      .map((pattern) => pattern.trim().toLowerCase())
      .some((pattern) => {
        if (pattern.startsWith('.')) {
          return name.endsWith(pattern);
        }
        if (pattern.endsWith('/*')) {
          return type.startsWith(pattern.slice(0, -1));
        }
        return type === pattern;
      });
  }

  private readFile(file: File): void {
    const reader = new FileReader();
    reader.onload = (event: ProgressEvent<FileReader>): void => {
      this.fileRead.emit(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  }
}
