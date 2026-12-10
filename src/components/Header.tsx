import { useRef, useState } from "react";
import { pageLabels, patientDirectoryPages, type Go, type Page } from "../navigation";
import Logo from "./Logo";

function PatientMenu({ page }: { page: Page }) {
  const [expanded, setExpanded] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  function close() {
    setExpanded(false);
    toggle.current?.focus();
  }

  return (
    <div className="patient-menu" data-open={expanded} onKeyDown={event => {
      if (event.key === "Escape" && expanded) {
        event.preventDefault();
        close();
      }
    }}>
      <button
        ref={toggle}
        type="button"
        className="patient-menu-toggle"
        aria-label="Navigácia pre pacientov"
        aria-expanded={expanded}
        aria-controls="patient-navigation"
        onClick={() => setExpanded(current => !current)}
      >
        <span className="menu-icon" aria-hidden="true" />
      </button>
      <nav id="patient-navigation" aria-label="Pre pacientov" inert={!expanded} aria-hidden={!expanded}>
        {patientDirectoryPages.map(target => (
          <a
            key={target}
            href={`#${target}`}
            aria-current={page === target ? "page" : undefined}
            onClick={() => {
              if (page === target) close();
            }}
          >
            {pageLabels[target]}
          </a>
        ))}
      </nav>
    </div>
  );
}

export default function Header({ page, go, openMenu }: {
  page: Page;
  go: Go;
  openMenu: () => void;
}) {
  return (
    <header className="site-header">
      <div className="header-bar">
        <div className="header-inner">
          <Logo onClick={() => go("home")} />
          <button className="header-control" aria-haspopup="dialog" onClick={openMenu}>
            <span className="menu-icon" aria-hidden="true" />
            <span>Menu</span>
          </button>
          <div className="header-actions">
            <button className="header-control" aria-label="Hľadať vyšetrenie" onClick={() => go("search")}>
              <span className="search-icon" aria-hidden="true" />
              <span className="header-search-label">Hľadať</span>
            </button>
            <button className="header-control" onClick={() => go("profile")}>
              <span className="person-icon" aria-hidden="true" />
              <span>{pageLabels.profile}</span>
            </button>
          </div>
        </div>
      </div>
      <div className="patient-masthead">
        <div className="patient-masthead-inner">
          <PatientMenu key={page} page={page} />
          <p>Starostlivosť o pacientov</p>
        </div>
      </div>
    </header>
  );
}
