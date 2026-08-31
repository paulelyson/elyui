/**
 * A file the `FileInput` refused, and why.
 *
 * The source silently dropped invalid files — both of its feedback calls were
 * commented out — so a user could pick a file and get no response whatsoever.
 * Emitting rejections makes that visible to the consuming app.
 */
export interface FileRejection {
  file: File;
  reason: 'type' | 'size';
}
