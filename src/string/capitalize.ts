/** Capitalises the first character. */
export function capitalize(str: string): string {
  return str.length === 0 ? str : str[0]!.toUpperCase() + str.slice(1);
}
