import type { ExamCatalogItem } from "../data/examItems";
import Arrow from "./Arrow";
import HelpBar from "./HelpBar";

export function ExamGrid({ exams, onSelectExam }: {
  exams: readonly ExamCatalogItem[];
  onSelectExam: (title: string) => void;
}) {
  return (
    <div className="exam-grid">
      {exams.map(({ type, title, text }) => {
        const selectExam = () => onSelectExam(title);
        return (
          <article className="exam-card" key={title}>
            <small>{type}</small>
            <h3>{title}</h3>
            <p>{text}</p>
            <div>
              <button className="light-button" aria-label={`Podrobnosti vyšetrenia ${title}`} onClick={selectExam}>
                Podrobnosti vyšetrenia
              </button>
              <button className="dark-button" aria-label={`Vybrať ${title}`} onClick={selectExam}>
                Vybrať <Arrow />
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function ExamHelpBar({ onContact }: { onContact: () => void }) {
  return (
    <HelpBar
      title="Neviete si vybrať vyšetrenie?"
      text="Pomôžeme vám s výberom vyšetrenia."
      open={onContact}
    />
  );
}
