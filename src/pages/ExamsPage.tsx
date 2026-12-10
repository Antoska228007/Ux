import { useRef } from "react";
import { ExamGrid, ExamHelpBar } from "../components/ExamCatalog";
import PageBody from "../components/PageBody";
import Pagination from "../components/Pagination";
import { examItems } from "../data/examItems";

const examsPerPage = 8;
const pageCount = Math.ceil(examItems.length / examsPerPage);

export default function ExamsPage({
  page,
  setPage,
  selectExam,
  contact
}: {
  page: number;
  setPage: (page: number) => void;
  selectExam: (title: string) => void;
  contact: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const start = (page - 1) * examsPerPage;

  function changePage(next: number) {
    if (next === page) return;
    setPage(next);
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView();
  }

  return (
    <PageBody className="exams-page">
      <h1 className="centered-page-title" ref={heading} tabIndex={-1}>Ponúkané vyšetrenia</h1>
      <p className="sr-only" role="status">Strana {page} z {pageCount}</p>
      <ExamGrid exams={examItems.slice(start, start + examsPerPage)} onSelectExam={selectExam} />
      <Pagination page={page} pageCount={pageCount} onPageChange={changePage} />
      <ExamHelpBar onContact={contact} />
    </PageBody>
  );
}
