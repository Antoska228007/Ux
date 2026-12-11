import { useRef } from "react";
import type { BookingWorkplace } from "../../booking";
import BookingIcon from "../../components/booking/BookingIcon";
import BookingSearch from "../../components/booking/BookingSearch";
import WorkplaceMap from "../../components/booking/WorkplaceMap";
import { bookingWorkplaces } from "../../data/bookingOptions";
import { normalizeSearchText } from "../../search";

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
  const results = useRef<HTMLDivElement>(null);
  const search = normalizeSearchText(query);
  const visibleWorkplaces = showAllWorkplaces || search
    ? bookingWorkplaces.filter(({ workplace, address }) => normalizeSearchText(`${workplace} ${address}`).includes(search))
    : [{ workplace: selectedWorkplace, address: selectedAddress }];

  return (
    <>
      <h1 className="sr-only">Vyberte pracovisko</h1>
      <WorkplaceMap selectedWorkplace={selectedWorkplace} onSelectWorkplace={onSelectWorkplace} />
      <div className="place-search">
        <button
          type="button"
          className="light-button workplace-filter"
          aria-expanded={showAllWorkplaces}
          aria-controls="booking-workplace-results"
          onClick={onToggleWorkplaces}
        >
          <BookingIcon name="filter" />
          Filtre
        </button>
        <BookingSearch
          label="Vyhľadať mesto alebo pracovisko"
          query={query}
          onQueryChange={onQueryChange}
          onSubmit={() => results.current?.focus()}
        />
      </div>
      <div id="booking-workplace-results" role="region" aria-label="Výsledky vyhľadávania pracovísk" ref={results} tabIndex={-1}>
        {visibleWorkplaces.map(place => {
          const number = bookingWorkplaces.findIndex(item => item.workplace === place.workplace) + 1;
          const selected = selectedWorkplace === place.workplace;
          return (
            <article className={`flow-panel place-choice${selected ? " selected" : ""}`} key={place.workplace}>
              <div>
                <h3>
                  {number > 0 && <span className="workplace-number" aria-hidden="true">{number}</span>}
                  {place.workplace}
                </h3>
                <p className="place-choice-address"><BookingIcon name="pin" />{place.address}</p>
              </div>
              <div className="place-choice-actions">
                {selected ? <span className="status-badge">Vybrané</span> : (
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
          );
        })}
        {visibleWorkplaces.length === 0 && <p role="status">Nenašli sa žiadne pracoviská.</p>}
      </div>
    </>
  );
}
