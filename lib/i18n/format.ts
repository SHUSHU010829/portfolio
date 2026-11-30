/**
 * Replace `{token}` placeholders in a message.
 * Unknown tokens are left untouched so missing values are easy to spot.
 * @example formatMessage("{hours}h ahead", { hours: 3 }) => "3h ahead"
 */
export function formatMessage(
  template: string,
  values: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match
  );
}
