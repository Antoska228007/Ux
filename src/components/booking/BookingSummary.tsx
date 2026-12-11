import { formatBookingDate, formatBookingDateTime, type Booking, type BookingOutcome, type BookingWorkplace } from "../../booking";
import type { Go } from "../../navigation";
import BookingIcon from "./BookingIcon";

type SummaryActions =
  | { onEdit: Go; onWorkplaceDetails?: never; outcome?: never }
  | { onEdit?: never; onWorkplaceDetails: (workplace: BookingWorkplace) => void; outcome?: BookingOutcome };

export default function BookingSummary({
  booking,
  onEdit,
  onWorkplaceDetails,
  outcome,
}: { booking: Booking } & SummaryActions) {
  const compact = Boolean(onEdit || outcome);
  const rows = [
    { title: "Vyšetrenie", value: booking.exam, page: "exam", icon: "exam" },
    { title: "Dátum a čas", value: formatBookingDateTime(booking), page: "datetime", icon: "calendar" },
    { title: "Lekár", value: booking.doctor, page: "datetime", icon: "doctor" },
    { title: "Pracovisko", value: booking.workplace, page: "workplace", icon: "pin" },
  ] as const;
  return (
    <dl className={compact ? "flow-summary flow-summary-compact" : "flow-summary"}>
      {rows.map(({ title, value, page, icon }) => {
        const separateTime = compact && icon === "calendar";
        const showWorkplaceDetails = page === "workplace" && onWorkplaceDetails;
        return (
          <div key={title}>
            <dt>{compact && <BookingIcon name={icon} />}{title}</dt>
            <dd>
              <span className="flow-summary-value">
                {separateTime ? (
                  <time className="booking-date" dateTime={booking.date}>{formatBookingDate(booking.date)}</time>
                ) : value}
                {page === "workplace" && <small>{booking.address}</small>}
              </span>
              {(separateTime || onEdit || showWorkplaceDetails) && (
                <div className="flow-summary-controls">
                  {separateTime && (
                    <time className="booking-time" data-outcome={outcome} dateTime={`${booking.date}T${booking.time}`}>
                      {booking.time}
                    </time>
                  )}
                  {onEdit && (
                    <button className="light-button" onClick={() => onEdit(page)}>
                      Zmeniť
                      <span className="sr-only">: {title}</span>
                    </button>
                  )}
                  {showWorkplaceDetails && (
                    <button className="light-button" onClick={() => showWorkplaceDetails(booking)}>
                      Detail pracoviska
                    </button>
                  )}
                </div>
              )}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
