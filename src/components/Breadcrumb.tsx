import { pageLabels, type Page } from "../navigation";

const parents: Partial<Record<Page, Page>> = {
  exam: "exams",
  workplace: "exam",
  datetime: "workplace",
  review: "datetime",
  unavailable: "datetime",
  confirmed: "appointments",
  preparation: "appointments"
};

export default function Breadcrumb({ page }: { page: Page }) {
  const parent = parents[page];

  return (
    <nav className="breadcrumb" aria-label="Navigačná cesta">
      <ol>
        {page !== "home" && <li><a href="#home">{pageLabels.home}</a></li>}
        {parent && <li><a href={`#${parent}`}>{pageLabels[parent]}</a></li>}
        <li><span aria-current="page">{pageLabels[page]}</span></li>
      </ol>
    </nav>
  );
}
