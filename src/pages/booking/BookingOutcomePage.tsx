import type { Booking, BookingOutcome, BookingWorkplace } from "../../booking";
import BookingActions from "../../components/booking/BookingActions";
import BookingSummary from "../../components/booking/BookingSummary";
import type { Go } from "../../navigation";

const outcomeCopy = {
  confirmed: {
    icon: "✓",
    title: "Termín je potvrdený",
    message: "Objednanie bolo úspešne dokončené.",
    summaryTitle: "Podrobnosti objednania",
    status: "Potvrdené",
    nextPage: "appointments",
    nextLabel: "Moje termíny",
  },
  unavailable: {
    icon: "×",
    title: "Termín už nie je voľný",
    message: "Vybraný čas medzitým rezervoval iný pacient.",
    summaryTitle: "Zvolený termín",
    status: "Nedostupný",
    nextPage: "datetime",
    nextLabel: "Vybrať iný termín",
  },
} as const;

export default function BookingOutcomePage({
  outcome,
  booking,
  go,
  onContact,
  onWorkplaceDetails,
}: {
  outcome: BookingOutcome;
  booking: Booking;
  go: Go;
  onContact: () => void;
  onWorkplaceDetails: (workplace: BookingWorkplace) => void;
}) {
  const copy = outcomeCopy[outcome];
  const confirmed = outcome === "confirmed";

  return (
    <>
      <section className={confirmed ? "error-message success-message" : "error-message"} role="status">
        <i>{copy.icon}</i>
        <h1>{copy.title}</h1>
        <p>{copy.message}</p>
        {!confirmed && <strong>Objednávka nebola vytvorená.</strong>}
      </section>
      <section className="flow-panel">
        <div className="section-title">
          <h2>{copy.summaryTitle}</h2>
          <span className={confirmed ? "status-badge" : "status-badge unavailable-badge"}>
            {copy.status}
          </span>
        </div>
        <BookingSummary booking={booking} onWorkplaceDetails={onWorkplaceDetails} />
      </section>
      {confirmed ? (
        <aside className="flow-note preparation-link">
          <div>
            <h2>Príprava na vyšetrenie</h2>
            <p>Pokyny nájdete pri svojom termíne.</p>
          </div>
          <button className="dark-button" onClick={() => go("preparation")}>Pozrieť prípravu</button>
        </aside>
      ) : (
        <p>Vyšetrenie a pracovisko zostávajú vybrané.</p>
      )}
      <BookingActions onContact={onContact} onNext={() => go(copy.nextPage)} nextLabel={copy.nextLabel} />
    </>
  );
}
