import { useState } from "react";
import type { Appointment, BookingWorkplace } from "../booking";
import BackActions from "../components/booking/BackActions";
import BookingSummary from "../components/booking/BookingSummary";
import DisclosurePanel from "../components/DisclosurePanel";
import PageBody from "../components/PageBody";
import { abdominalUltrasoundTitle } from "../data/examItems";
import { countCompletedSteps, preparationSteps } from "../data/preparationSteps";
import type { Go } from "../navigation";

const summaryId = "preparation-exam-summary";
let fastingTimeFormatter: Intl.DateTimeFormat | undefined;

function formatFastingStart(date: string, time: string, hoursBefore: number) {
  fastingTimeFormatter ??= new Intl.DateTimeFormat("sk-SK", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const start = new Date(`${date}T${time}:00`);
  start.setHours(start.getHours() - hoursBefore);
  return fastingTimeFormatter.format(start);
}

export default function PreparationPage({
  appointment,
  onToggleStep,
  go,
  onWorkplaceDetails,
}: {
  appointment: Appointment;
  onToggleStep: (index: number) => void;
  go: Go;
  onWorkplaceDetails: (workplace: BookingWorkplace) => void;
}) {
  const [summaryOpen, setSummaryOpen] = useState(false);
  const { exam, date, time, completed } = appointment;
  const completedCount = countCompletedSteps(completed);
  const totalSteps = preparationSteps.length;
  const hasPreparationSteps = exam === abdominalUltrasoundTitle;

  return (
    <PageBody className="booking-flow">
      <h1 className="centered-page-title">Príprava na vyšetrenie</h1>
      <section className="flow-panel preparation-summary">
        <h2>
          <button
            type="button"
            className="preparation-summary-toggle"
            aria-expanded={summaryOpen}
            aria-controls={summaryId}
            onClick={() => setSummaryOpen(open => !open)}
          >
            <span>Vaše vyšetrenie</span>
            <span className="status-badge">Termín potvrdený</span>
          </button>
        </h2>
        <DisclosurePanel id={summaryId} expanded={summaryOpen}>
          <BookingSummary booking={appointment} onWorkplaceDetails={onWorkplaceDetails} />
        </DisclosurePanel>
      </section>
      {hasPreparationSteps && (
        <section className="flow-panel">
          <div className="section-title">
            <h2>Vaša príprava</h2>
            <strong aria-live="polite">{completedCount}{` zo ${totalSteps} krokov`}</strong>
          </div>
          <progress aria-label="Vaša príprava" max={totalSteps} value={completedCount} />
        </section>
      )}
      <aside className="flow-note">
        <strong>Riaďte sa pokynmi svojho pracoviska.</strong>
        <p>Individuálne pokyny pracoviska majú prednosť.</p>
      </aside>
      {hasPreparationSteps ? preparationSteps.map(({ when, title, text, fastingHours }, index) => {
        const fastingTime = fastingHours === undefined ? null : formatFastingStart(date, time, fastingHours);
        const isCompleted = completed[index];

        return (
          <article
            className={`flow-panel preparation-step${fastingTime ? " timed" : ""}${isCompleted ? " completed" : ""}`}
            key={title}
          >
            <div className="section-title">
              <small>{when}</small>
              <span className="status-badge">{fastingTime ? "Dôležité · presný čas" : "Pokyn k príprave"}</span>
            </div>
            <h3>{title}</h3>
            <p>
              {fastingTime && <>Pri termíne o {time} už od {fastingTime} nejedzte až do vyšetrenia. </>}
              {text}
            </p>
            <div className="preparation-step-actions">
              {fastingTime && <strong>Od {fastingTime} až do vyšetrenia</strong>}
              <button className="light-button" aria-pressed={isCompleted} onClick={() => onToggleStep(index)}>
                {isCompleted ? "✓ Splnené" : "Označiť ako splnené"}
              </button>
            </div>
          </article>
        );
      }) : (
        <section className="flow-panel">
          <h2>Pokyny k príprave</h2>
          <p>Pre toto vyšetrenie nie sú v prototype uvedené pokyny. Kontaktujte svoje pracovisko.</p>
        </section>
      )}
      <BackActions back="appointments" label="Späť na moje termíny" go={go} showHome={false} />
    </PageBody>
  );
}
