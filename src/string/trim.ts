/** Trims whitespace (or custom `chars`) from both ends. */
export function trim(str: string, chars?: string): string {
  if (!chars) return str.trim();
  const escaped = chars.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
  const re = new RegExp(`^[${escaped}]+|[${escaped}]+$`, "g");
  return str.replace(re, "");
}
