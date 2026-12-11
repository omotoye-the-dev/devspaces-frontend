/** Short display form for counts: 950 → "950", 1000 → "1k", 1250 → "1.3k". */
export function formatCompactCount(value: number): string {
  if (value >= 1000) return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  return String(value);
}
