import Arrow from "./Arrow";

export default function Pagination({ page, pageCount, onPageChange }: {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
}) {
  return (
    <nav className="pagination" aria-label="Stránkovanie">
      <button disabled={page === 1} onClick={() => onPageChange(page - 1)}>Predchádzajúca</button>
      {Array.from({ length: pageCount }, (_, index) => {
        const pageNumber = index + 1;
        const isCurrent = page === pageNumber;
        return (
          <button
            key={pageNumber}
            className={isCurrent ? "active" : undefined}
            aria-current={isCurrent ? "page" : undefined}
            aria-label={`Strana ${pageNumber}`}
            onClick={() => onPageChange(pageNumber)}
          >
            {pageNumber}
          </button>
        );
      })}
      <button disabled={page === pageCount} onClick={() => onPageChange(page + 1)}>Ďalšia <Arrow /></button>
    </nav>
  );
}
