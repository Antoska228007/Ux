import type { Booking } from "../../booking";
import BookingSummary from "../../components/booking/BookingSummary";
import { demoPatient } from "../../data/profileSettings";
import type { Go } from "../../navigation";

export default function ReviewPage({
  booking,
  go,
  openProfile,
}: {
  booking: Booking;
  go: Go;
  openProfile: () => void;
}) {
  return (
    <>
      <h1 className="sr-only">Skontrolujte a potvrďte objednanie</h1>
      <section className="flow-panel">
        <h2>Termín vyšetrenia</h2>
        <BookingSummary booking={booking} onEdit={go} />
      </section>
      <section className="flow-panel">
        <div className="section-title">
          <h2>Moje údaje</h2>
          <button className="light-button" onClick={openProfile}>Upraviť údaje</button>
        </div>
        <dl className="patient-data">
          <dt>Meno a priezvisko</dt>
          <dd>{demoPatient.name}</dd>
          <dt>E-mail</dt>
          <dd>{demoPatient.email}</dd>
          <dt>Telefón</dt>
          <dd>{demoPatient.phone}</dd>
        </dl>
      </section>
    </>
  );
}
