import { formatBookingDateTime, type Booking, type BookingWorkplace } from "../../booking";
import type { Go, Page } from "../../navigation";

type SummaryActions =
  | { onEdit: Go; onWorkplaceDetails?: never }
  | { onEdit?: never; onWorkplaceDetails: (workplace: BookingWorkplace) => void };

export default function BookingSummary({
  booking,
  onEdit,
  onWorkplaceDetails,
}: { booking: Booking } & SummaryActions) {
  const rows: [title: string, value: string, page: Page][] = [
    ["Vyšetrenie", booking.exam, "exam"],
    ["Dátum a čas", formatBookingDateTime(booking), "datetime"],
    ["Lekár", booking.doctor, "datetime"],
    ["Pracovisko", booking.workplace, "workplace"],
  ];
  return (
    <dl className="flow-summary">
      {rows.map(([title, value, page]) => (
        <div key={title}>
          <dt>{title}</dt>
          <dd>
            <span className="flow-summary-value">
              {value}{page === "workplace" && <small>{booking.address}</small>}
            </span>
            {onEdit && (
              <button className="light-button" onClick={() => onEdit(page)}>
                Zmeniť
                <span className="sr-only">: {title}</span>
              </button>
            )}
            {page === "workplace" && onWorkplaceDetails && (
              <button className="light-button" onClick={() => onWorkplaceDetails(booking)}>
                Detail pracoviska
              </button>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
