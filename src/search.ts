export function normalizeSearchText(value: string) {
  return value.trim().normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export const compareDirectoryLabels = new Intl.Collator("sk").compare;

export type Directory<Item> = {
  entries: { item: Item; searchText: string; filterValues: readonly string[] }[];
  filters: string[];
};

export function prepareDirectory<Item>(
  items: readonly Item[],
  getSearchText: (item: Item) => string,
  getFilterValues: (item: Item) => readonly string[],
): Directory<Item> {
  const entries = items.map(item => ({
    item,
    searchText: normalizeSearchText(getSearchText(item)),
    filterValues: getFilterValues(item),
  }));
  const filters = [...new Set(entries.flatMap(entry => entry.filterValues))].sort(compareDirectoryLabels);
  return { entries, filters };
}
