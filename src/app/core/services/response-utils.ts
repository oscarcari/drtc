export type MaybePaginated<T> = T[] | { data?: T[]; items?: T[] };

export function unwrapArray<T>(response: MaybePaginated<T>): T[] {
  if (Array.isArray(response)) return response;
  return response.data ?? response.items ?? [];
}
