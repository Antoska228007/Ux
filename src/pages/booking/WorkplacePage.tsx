import type { BookingWorkplace } from "../../booking";
import { bookingWorkplaces } from "../../data/bookingOptions";

export default function WorkplacePage({
  booking: { workplace: selectedWorkplace, address: selectedAddress },
  query,
  onQueryChange,
  showAllWorkplaces,
  onToggleWorkplaces,
  onSelectWorkplace,
  onWorkplaceDetails,
}: {
  booking: BookingWorkplace;
  query: string;
  onQueryChange: (value: string) => void;
  showAllWorkplaces: boolean;
  onToggleWorkplaces: () => void;
  onSelectWorkplace: (workplace: BookingWorkplace) => void;
  onWorkplaceDetails: (workplace: BookingWorkplace) => void;
}) {
  const search = query.toLowerCase();
  const visibleWorkplaces = showAllWorkplaces || query
    ? bookingWorkplaces.filter(({ workplace }) => workplace.toLowerCase().includes(search))
    : [{ workplace: selectedWorkplace, address: selectedAddress }];

  return (
    <>
      <h1 className="sr-only">Vyberte pracovisko</h1>
      <div className="workplace-map" aria-label="Mapa pracovísk">
        <svg viewBox="0 0 1000 450" preserveAspectRatio="none" aria-hidden="true">
          <rect width="1000" height="450" fill="#e4e8e2" />
          <path
            d="M-30 350 Q200 160 500 330 T1030 260"
            fill="none"
            stroke="#d2e5eb"
            strokeWidth="45"
          />
          <path
            d="M-20 100 L1050 300 M260 -20 L400 480 M-20 400 L1050 30 M700 -20 L630 480 M0 210 L1000 210"
            fill="none"
            stroke="#fff"
            strokeWidth="18"
          />
        </svg>
        {bookingWorkplaces.map((place, index) => {
          const selected = selectedWorkplace === place.workplace;
          return (
            <button
              key={place.workplace}
              className={`map-pin pin-${index}${selected ? " selected" : ""}`}
              aria-label={`${index + 1}. ${place.workplace}`}
              aria-pressed={selected}
              onClick={() => onSelectWorkplace(place)}
            >
              {index + 1}
            </button>
          );
        })}
      </div>
      <div className="place-search">
        <button
          className="light-button"
          aria-expanded={showAllWorkplaces}
          onClick={onToggleWorkplaces}
        >
          ▽ Filtre
        </button>
        <input
          aria-label="Vyhľadať mesto alebo pracovisko"
          placeholder="Vyhľadať mesto alebo pracovisko"
          value={query}
          onChange={event => onQueryChange(event.target.value)}
        />
      </div>
      {visibleWorkplaces.map(place => (
        <article className="flow-panel flow-choice" key={place.workplace}>
          <div>
            <h3>{place.workplace}</h3>
            <p>⌖ {place.address}</p>
          </div>
          <div>
            {selectedWorkplace === place.workplace ? <span className="status-badge">Vybrané</span> : (
              <button className="dark-button" onClick={() => onSelectWorkplace(place)}>
                Vybrať pracovisko
              </button>
            )}
            <button
              className="light-button"
              onClick={() => {
                onSelectWorkplace(place);
                onWorkplaceDetails(place);
              }}
            >
              Detail pracoviska
            </button>
          </div>
        </article>
      ))}
    </>
  );
}
