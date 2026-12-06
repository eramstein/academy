import { ResourceType } from '@/lib/_model/enums-sim';

/** Title-case snake_case and spaced words. */
export function titleWord(value: string): string {
  return value.replace(/_/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase());
}

export function resourceLabel(type: ResourceType): string {
  if (type === ResourceType.MollysBeads) return "Molly's Beads";
  return titleWord(type);
}
