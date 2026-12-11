import { formatBookingDate, type Appointment } from "../booking";
import { abdominalUltrasoundTitle, examItems } from "../data/examItems";
import { countCompletedSteps, preparationSteps } from "../data/preparationSteps";
import BookingIcon from "./booking/BookingIcon";
import DisclosurePanel from "./DisclosurePanel";

export default function AppointmentCard({
  appointment,
  expanded,
  onToggleDetails,
  onPrepare,
  onCancel,
}: {
  appointment: Appointment;
  expanded: boolean;
  onToggleDetails: (id: string) => void;
  onPrepare: (appointment: Appointment) => void;
  onCancel: (id: string) => void;
}) {
  const { id, exam, date, time, workplace, address, doctor, completed, past } = appointment;
  const formattedDate = formatBookingDate(date);
  const subtitle = examItems.find(item => item.title === exam)?.subtitle;
  const hasPreparationSteps = exam === abdominalUltrasoundTitle;
  const completedCount = past ? 0 : countCompletedSteps(completed);
  const totalSteps = preparationSteps.length;
  const detailsId = `appointment-details-${id}`;

  return (
    <article className={past ? "appointment past" : "appointment"}>
      <div className="appointment-head">
        <div>
          <h3>{exam}</h3>
          {subtitle && <p>{subtitle}</p>}
        </div>
        <span className="status-badge">{past ? "Minulý termín" : "Potvrdené"}</span>
      </div>
      <div className="appointment-info">
        <div className="appointment-meta">
          <BookingIcon name="calendar" />
          <div>
            <time className="booking-date" dateTime={date}>{formattedDate}</time>
            <time className="booking-time" dateTime={`${date}T${time}`}>{time}</time>
          </div>
        </div>
        <div className="appointment-meta">
          <BookingIcon name="pin" />
          <strong>{workplace}</strong>
        </div>
      </div>
      {!past && (
        <div className="appointment-progress">
          <strong>Príprava:</strong>
          {hasPreparationSteps ? (
            <>
              <span>{completedCount} zo {totalSteps} krokov</span>
              <progress aria-label={`Príprava: ${exam}`} max={totalSteps} value={completedCount} />
            </>
          ) : (
            <span className="appointment-preparation-info">
              <BookingIcon name="info" />
              Pokyny ešte neotvorené
            </span>
          )}
        </div>
      )}
      <div className="appointment-actions">
        {!past && <button className="dark-button" onClick={() => onPrepare(appointment)}>Pozrieť prípravu</button>}
        <button
          className="light-button appointment-details-toggle"
          aria-expanded={expanded}
          aria-controls={detailsId}
          onClick={() => onToggleDetails(id)}
        >
          Podrobnosti termínu
          <span className="appointment-details-chevron" aria-hidden="true" />
        </button>
        {!past && <button className="danger-button" onClick={() => onCancel(id)}>Zrušiť termín</button>}
      </div>
      <DisclosurePanel id={detailsId} expanded={expanded}>
        <dl className="appointment-details">
          <div><dt>Vyšetrenie</dt><dd>{exam}</dd></div>
          <div><dt>Termín</dt><dd>{formattedDate} · {time}</dd></div>
          <div><dt>Lekár</dt><dd>{doctor}</dd></div>
          <div><dt>Pracovisko</dt><dd>{workplace}<br />{address}</dd></div>
        </dl>
      </DisclosurePanel>
    </article>
  );
}
