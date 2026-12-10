import { useId, useState, type ReactNode } from "react";
import { compareDirectoryLabels, normalizeSearchText, type Directory } from "../search";

export default function DirectorySearch<Item extends { title: string }>({
  directory: { entries, filters },
  searchLabel,
  filterLabel,
  renderCard
}: {
  directory: Directory<Item>;
  searchLabel: string;
  filterLabel: string;
  renderCard: (item: Item) => ReactNode;
}) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [descending, setDescending] = useState(false);

  const words = normalizeSearchText(query).split(/\s+/).filter(Boolean);
  const sortDirection = descending ? -1 : 1;
  const matches = entries
    .filter(entry =>
      (!filter || entry.filterValues.includes(filter)) &&
      words.every(word => entry.searchText.includes(word))
    )
    .sort((left, right) => compareDirectoryLabels(left.item.title, right.item.title) * sortDirection);

  return (
    <>
      <div className="exam-search directory-controls">
        <div>
          <label htmlFor={`${id}-query`}>{searchLabel}</label>
          <input id={`${id}-query`} type="search" value={query} onChange={event => setQuery(event.target.value)} />
        </div>
        <div>
          <label htmlFor={`${id}-sort`}>Zoradenie</label>
          <select id={`${id}-sort`} value={descending ? "desc" : "asc"} onChange={event => setDescending(event.target.value === "desc")}>
            <option value="asc">Abecedne A–Z</option>
            <option value="desc">Abecedne Z–A</option>
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-filter`}>{filterLabel}</label>
          <select id={`${id}-filter`} value={filter} onChange={event => setFilter(event.target.value)}>
            <option value="">Bez obmedzenia</option>
            {filters.map(option => <option key={option}>{option}</option>)}
          </select>
        </div>
      </div>
      <p className="result-count" role="status">
        {matches.length ? `Počet výsledkov: ${matches.length}` : "Nenašli sa žiadne výsledky. Upravte hľadanie alebo filter."}
      </p>
      <div className="listing-grid">
        {matches.map(({ item }) => renderCard(item))}
      </div>
    </>
  );
}
