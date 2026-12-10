import { formatBookingDate, formatBookingDateTime, type Booking } from "../../booking";
import { bookingSlots } from "../../data/bookingOptions";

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
  onSelectSlot: (slot: Pick<Booking, "date" | "time" | "doctor">) => void;
}) {
  const query = doctorQuery.toLowerCase();
  const matchingSlots = bookingSlots.filter(({ date, doctor }) =>
    date >= fromDate && doctor.toLowerCase().includes(query)
  );

  return (
    <>
      <h1 className="sr-only">Vyberte dátum a čas</h1>
      <div className="slot-filters">
        <input
          aria-label="Vyhľadať lekára"
          placeholder="Vyhľadať lekára podľa mena alebo priezviska"
          value={doctorQuery}
          onChange={event => onDoctorQueryChange(event.target.value)}
        />
        <label>
          Od dátumu
          <input type="date" value={fromDate} onChange={event => onFromDateChange(event.target.value)} />
        </label>
      </div>
      <h2>Dostupné termíny</h2>
      {matchingSlots.map(({ date, doctor, times }) => (
        <section className="flow-panel slot-day" key={date}>
          <h3>{formatBookingDate(date)}</h3>
          <p>{doctor}</p>
          <div className="time-slots">
            {times.map(time => {
              const selected = booking.date === date && booking.time === time;
              return (
                <button
                  className={selected ? "light-button selected" : "light-button"}
                  aria-pressed={selected}
                  key={time}
                  onClick={() => onSelectSlot({ date, time, doctor })}
                >
                  {time}
                </button>
              );
            })}
          </div>
        </section>
      ))}
      {matchingSlots.length === 0 && (
        <p role="status">Nenašli sa žiadne termíny. Zmeňte dátum alebo vyhľadávanie.</p>
      )}
      <section className="flow-panel flow-choice" aria-labelledby="selected-slot-label">
        <div>
          <small id="selected-slot-label">VYBRANÝ TERMÍN</small>
          <h3>{formatBookingDateTime(booking)}</h3>
          <p>{booking.doctor}</p>
        </div>
        <span className="status-badge">Vybrané</span>
      </section>
    </>
  );
}
