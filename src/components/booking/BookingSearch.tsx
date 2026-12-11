import BookingIcon from "./BookingIcon";

export default function BookingSearch({
  label,
  placeholder = label,
  query,
  onQueryChange,
  onSubmit,
}: {
  label: string;
  placeholder?: string;
  query: string;
  onQueryChange: (value: string) => void;
  onSubmit: () => void;
}) {
  return (
    <form
      className="booking-search"
      role="search"
      aria-label={label}
      onSubmit={event => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <input
        type="search"
        aria-label={label}
        placeholder={placeholder}
        value={query}
        onChange={event => onQueryChange(event.target.value)}
      />
      <button className="dark-button booking-search-submit" type="submit" aria-label="Zobraziť výsledky">
        <BookingIcon name="search" />
      </button>
    </form>
  );
}
