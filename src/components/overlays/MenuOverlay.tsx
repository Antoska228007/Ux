import { pageLabels, patientDirectoryPages, type Go } from "../../navigation";
import Arrow from "../Arrow";
import OverlayPanel from "./OverlayPanel";

const menuPages = ["home", ...patientDirectoryPages, "about"] as const;

export default function MenuOverlay({
  open,
  close,
  go,
  contact
}: {
  open: boolean;
  close: () => void;
  go: Go;
  contact: () => void;
}) {
  return (
    <OverlayPanel open={open} title="Menu" close={close} fromTop>
      <div className="menu-columns">
        <section>
          <h3>Zdravie</h3>
          {menuPages.map(page => (
            <button key={page} onClick={() => go(page)}>
              {page === "home" ? "Úvodná stránka" : pageLabels[page]}<Arrow />
            </button>
          ))}
        </section>
        <section>
          <h3>Pre pacientov</h3>
          <button className="dark-button" onClick={() => go("search")}>Objednať vyšetrenie <Arrow /></button>
          <button onClick={() => go("appointments")}>{pageLabels.appointments} <Arrow /></button>
          <button onClick={() => go("profile")}>{pageLabels.profile} <Arrow /></button>
          <button onClick={contact}>Kontaktovať nás <Arrow /></button>
        </section>
      </div>
    </OverlayPanel>
  );
}
