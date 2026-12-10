import { useState, type KeyboardEvent } from "react";
import { demoPatient, profileSettings } from "../data/profileSettings";
import PageBody from "../components/PageBody";

export default function ProfilePage({
  returnToBooking
}: {
  returnToBooking: (() => void) | null;
}) {
  const [activeTab, setActiveTab] = useState(0);

  function navigateTabs(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = profileSettings.length;
    let next: number;
    switch (event.key) {
      case "ArrowLeft":
        next = (index + count - 1) % count;
        break;
      case "ArrowRight":
        next = (index + 1) % count;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = count - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveTab(next);
    event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  }

  return (
    <PageBody>
      <h1 className="centered-page-title">Profil a nastavenia</h1>
      <div className="tabs profile-tabs" role="tablist" aria-label="Profil a nastavenia">
        {profileSettings.map(({ title }, index) => (
          <button
            key={title}
            id={`profile-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={activeTab === index}
            aria-controls={`profile-panel-${index}`}
            tabIndex={activeTab === index ? 0 : -1}
            className={activeTab === index ? "active" : ""}
            onClick={() => setActiveTab(index)}
            onKeyDown={event => navigateTabs(event, index)}
          >
            {title}
          </button>
        ))}
      </div>
      {profileSettings.map(({
        title,
        items
      }, index) => (
        <section
          className="settings"
          key={title}
          id={`profile-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`profile-tab-${index}`}
          hidden={activeTab !== index}
          tabIndex={0}
        >
          {index === 0 && (
            <div className="profile-intro">
              <img src="/assets/b7da1.png" alt="" />
              <div>
                <strong>{demoPatient.name}</strong>
                <span>{demoPatient.email}</span>
                <span>{demoPatient.phone}</span>
              </div>
              <button className="light-button">Zmeniť fotografiu</button>
            </div>
          )}
          {items.map(({
            label,
            value,
            action
          }) => (
            <div className="setting" key={label}>
              <div><span>{label}</span>{value && <small>{value}</small>}</div>
              <button className={label === "Odhlásenie" ? "danger-button" : "light-button"}>{action}</button>
            </div>
          ))}
        </section>
      ))}
      {returnToBooking && (
        <div className="profile-return">
          <button className="light-button" onClick={returnToBooking}>
            <span aria-hidden="true">←</span> Späť ku kontrole objednania
          </button>
        </div>
      )}
    </PageBody>
  );
}
