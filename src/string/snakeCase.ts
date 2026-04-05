import { kebabCase } from "./kebabCase";

/** Converts a string to snake_case. */
export function snakeCase(str: string): string {
  return kebabCase(str).replace(/-/g, "_");
}
