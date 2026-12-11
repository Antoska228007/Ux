import { useId, useState, type CSSProperties } from "react";
import type { BookingWorkplace } from "../../booking";
import { bookingWorkplaces } from "../../data/bookingOptions";
import BookingIcon from "./BookingIcon";

const zoomLevels = [1, 1.24, 1.48];

export default function WorkplaceMap({
  selectedWorkplace,
  onSelectWorkplace,
}: {
  selectedWorkplace: string;
  onSelectWorkplace: (workplace: BookingWorkplace) => void;
}) {
  const [zoomIndex, setZoomIndex] = useState(0);
  const blocksId = useId();
  const zoom = zoomLevels[zoomIndex];

  return (
    <div className="workplace-map" role="group" aria-label="Mapa pracovísk">
      <div className="workplace-map-layer" style={{ "--map-zoom": zoom } as CSSProperties}>
        <svg className="workplace-map-drawing" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <pattern id={blocksId} width="162" height="126" patternUnits="userSpaceOnUse">
              <rect x="17" y="18" width="126" height="87" rx="8" fill="#dce0db" />
            </pattern>
          </defs>
          <rect width="1000" height="500" fill="#ecefeb" />
          <rect width="1000" height="500" fill={`url(#${blocksId})`} />
          <path
            d="M0 39C86-5 215-3 278 57c43 40 14 112-27 134C185 226 70 211 0 185ZM764 348c57-51 170-60 236-15v167H766c-52-43-48-108-2-152Z"
            fill="#dce7dc"
          />
          <path
            d="M-25 342C115 226 310 371 420 413c160 61 235-17 359-93 94-57 167-27 248 47"
            fill="none"
            stroke="#d7e5ea"
            strokeWidth="38"
          />
          <path
            d="M-26 128 1025 347M248-30 339 530M690-25 637 533M-25 449 1030 64"
            fill="none"
            stroke="#cdd4ce"
            strokeWidth="24"
          />
          <path
            d="M-26 128 1025 347M248-30 339 530M690-25 637 533M-25 449 1030 64"
            fill="none"
            stroke="#fdfefd"
            strokeWidth="19"
          />
          <path
            d="M-20 230H1020M500-20V520M14-20 943 523"
            fill="none"
            stroke="#fbfcfb"
            strokeWidth="12"
          />
        </svg>
        {bookingWorkplaces.map((place, index) => {
          const selected = selectedWorkplace === place.workplace;
          return (
            <button
              type="button"
              key={place.workplace}
              className={`map-pin pin-${index}${selected ? " selected" : ""}`}
              aria-label={`${index + 1}. ${place.workplace}`}
              aria-pressed={selected}
              onClick={() => onSelectWorkplace(place)}
            >
              <span>{index + 1}</span>
            </button>
          );
        })}
      </div>
      <div className="map-zoom-controls" role="group" aria-label="Priblíženie mapy">
        <button
          type="button"
          className="light-button map-control"
          aria-label="Priblížiť mapu"
          disabled={zoomIndex === zoomLevels.length - 1}
          onClick={() => setZoomIndex(index => Math.min(index + 1, zoomLevels.length - 1))}
        >
          +
        </button>
        <button
          type="button"
          className="light-button map-control"
          aria-label="Oddialiť mapu"
          disabled={zoomIndex === 0}
          onClick={() => setZoomIndex(index => Math.max(index - 1, 0))}
        >
          −
        </button>
      </div>
      <button
        type="button"
        className="light-button map-control map-reset"
        aria-label="Obnoviť pôvodné zobrazenie mapy"
        disabled={zoomIndex === 0}
        onClick={() => setZoomIndex(0)}
      >
        <BookingIcon name="locate" />
      </button>
    </div>
  );
}
