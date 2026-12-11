import { useRef, useState } from "react";
import { formatBookingDate, formatBookingDateTime, type Booking } from "../../booking";
import BookingIcon from "../../components/booking/BookingIcon";
import BookingSearch from "../../components/booking/BookingSearch";
import { bookingSlots } from "../../data/bookingOptions";
import { normalizeSearchText } from "../../search";

type SlotSelection = Pick<Booking, "date" | "time" | "doctor">;

function BookingDaySlots({ day, booking, onSelectSlot }: {
  day: (typeof bookingSlots)[number];
  booking: Booking;
  onSelectSlot: (slot: SlotSelection) => void;
}) {
  const [period, setPeriod] = useState("");
  const { date, doctor, times } = day;
  const formattedDate = formatBookingDate(date);
  const visibleTimes = period
    ? times.filter(time => period === "morning" ? time < "12:00" : time >= "12:00")
    : times;

  return (
    <section className="flow-panel slot-day">
      <div className="slot-day-heading">
        <div>
          <h3 className="booking-date"><time dateTime={date}>{formattedDate}</time></h3>
          <p>{doctor}</p>
        </div>
        <label className="slot-time-filter">
          <BookingIcon name="filter" />
          <select
            aria-label={`Filtrovať podľa času: ${formattedDate}`}
            value={period}
            onChange={event => setPeriod(event.target.value)}
          >
            <option value="">Čas</option>
            <option value="morning">Dopoludnia</option>
            <option value="afternoon">Popoludní</option>
          </select>
        </label>
      </div>
      {visibleTimes.length ? (
        <div className="time-slots">
          {visibleTimes.map(time => {
            const selected = booking.date === date && booking.time === time;
            return (
              <button
                type="button"
                className="light-button"
                aria-pressed={selected}
                key={time}
                onClick={() => onSelectSlot({ date, time, doctor })}
              >
                {time}
                {selected && <BookingIcon name="check" />}
              </button>
            );
          })}
        </div>
      ) : <p role="status">V tejto časti dňa nie sú voľné termíny.</p>}
    </section>
  );
}

export default function DateTimePage({
  booking,
  doctorQuery,
  onDoctorQueryChange,
  fromDate,
  onFromDateChange,
  onSelectSlot,
}: {
  booking: Booking;
  doctorQuery: string;
  onDoctorQueryChange: (value: string) => void;
  fromDate: string;
  onFromDateChange: (value: string) => void;
  onSelectSlot: (slot: SlotSelection) => void;
}) {
  const resultsHeading = useRef<HTMLHeadingElement>(null);
  const query = normalizeSearchText(doctorQuery);
  const matchingSlots = bookingSlots.filter(({ date, doctor }) =>
    date >= fromDate && normalizeSearchText(doctor).includes(query)
  );

  return (
    <>
      <h1 className="sr-only">Vyberte dátum a čas</h1>
      <div className="slot-search">
        <BookingSearch
          label="Vyhľadať lekára"
          placeholder="Vyhľadať lekára podľa mena alebo priezviska"
          query={doctorQuery}
          onQueryChange={onDoctorQueryChange}
          onSubmit={() => resultsHeading.current?.focus()}
        />
      </div>
      <div className="slot-toolbar">
        <h2 ref={resultsHeading} tabIndex={-1}>Dostupné termíny</h2>
        <label>
          <span>Od dátumu</span>
          <input type="date" value={fromDate} onChange={event => onFromDateChange(event.target.value)} />
        </label>
      </div>
      {matchingSlots.map(day => (
        <BookingDaySlots key={day.date} day={day} booking={booking} onSelectSlot={onSelectSlot} />
      ))}
      {matchingSlots.length === 0 && (
        <p role="status">Nenašli sa žiadne termíny. Zmeňte dátum alebo vyhľadávanie.</p>
      )}
      <section className="flow-panel selected-slot" aria-labelledby="selected-slot-label">
        <div>
          <small id="selected-slot-label">VYBRANÝ TERMÍN</small>
          <h3 className="booking-date">
            <time dateTime={`${booking.date}T${booking.time}`}>{formatBookingDateTime(booking)}</time>
          </h3>
          <p>{booking.doctor}</p>
        </div>
        <span className="status-badge">Vybrané</span>
      </section>
    </>
  );
}
