import { useState } from "react";
import { ExamGrid, ExamHelpBar } from "../components/ExamCatalog";
import PageBody from "../components/PageBody";
import { examItems } from "../data/examItems";
import { normalizeSearchText } from "../search";

const searchableExams = examItems.map(exam => ({
  ...exam,
  searchText: normalizeSearchText(`${exam.title} ${exam.type}`),
}));
const examTypes = [...new Set(examItems.map(exam => exam.type))];

export default function SearchPage({
  selectExam,
  contact
}: {
  selectExam: (title: string) => void;
  contact: () => void;
}) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const search = normalizeSearchText(query);
  const results = searchableExams.filter(exam =>
    (!type || exam.type === type) && exam.searchText.includes(search)
  );

  return (
    <PageBody>
      <h1>Nájsť vyšetrenie</h1>
      <div className="exam-search">
        <div>
          <label htmlFor="exam-query">Názov alebo typ vyšetrenia</label>
          <input id="exam-query" type="search" value={query} onChange={event => setQuery(event.target.value)} />
        </div>
        <div>
          <label htmlFor="exam-type">Typ vyšetrenia</label>
          <select id="exam-type" value={type} onChange={event => setType(event.target.value)}>
            <option value="">Všetky typy</option>
            {examTypes.map(option => <option key={option}>{option}</option>)}
          </select>
        </div>
      </div>
      <section className="exam-results" aria-labelledby="exam-results-title">
        <h2 id="exam-results-title" className="sr-only">Výsledky vyhľadávania</h2>
        <p role="status">
          {results.length ? `Počet výsledkov: ${results.length}` : "Nenašli sa žiadne vyšetrenia. Skúste upraviť hľadanie alebo filter."}
        </p>
        <ExamGrid exams={results} onSelectExam={selectExam} />
      </section>
      <ExamHelpBar onContact={contact} />
    </PageBody>
  );
}
