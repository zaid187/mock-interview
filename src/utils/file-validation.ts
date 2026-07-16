export function sanitizeFilename(filename: string): string {
  return filename.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 255);
}

export function isAllowedFileType(
  mimeType: string,
  allowed: string[]
): boolean {
  return allowed.includes(mimeType);
}

export const ALLOWED_RESUME_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "text/plain",
] as const;

export const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;

export function validateFileSize(size: number): boolean {
  return size > 0 && size <= MAX_FILE_SIZE_BYTES;
}
