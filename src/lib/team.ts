import { Locale } from "@/i18n/types";
import { Localized } from "@/types";

export function localize(value: Localized | undefined, locale: Locale): string {
  return value?.[locale] ?? "";
}

/** Replaces `{key}` placeholders in a translated string. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key) => String(values[key] ?? match));
}
