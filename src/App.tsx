import { useEffect, useRef } from "react";
import useAppState from "./hooks/useAppState";
import AppRoutes from "./AppRoutes";
import Header from "./components/Header";
import Breadcrumb from "./components/Breadcrumb";
import Footer from "./components/Footer";
import MenuOverlay from "./components/overlays/MenuOverlay";
import DetailOverlay from "./components/overlays/DetailOverlay";
export default function App() {
  const app = useAppState();
  const main = useRef<HTMLElement>(null);
  const previousPage = useRef(app.page);

  useEffect(() => {
    if (previousPage.current === app.page) return;
    previousPage.current = app.page;
    main.current?.focus({ preventScroll: true });
  }, [app.page]);

  return (
    <div className="app-shell">
      <div className="app-content" inert={Boolean(app.overlay)}>
        <a
          className="skip-link"
          href="#main-content"
          onClick={event => {
            event.preventDefault();
            main.current?.focus();
          }}
        >
          Preskočiť na obsah
        </a>
        <Header page={app.page} go={app.go} openMenu={app.openMenu} />
        <Breadcrumb page={app.page} />
        <main ref={main} id="main-content" tabIndex={-1}>
          <AppRoutes app={app} />
        </main>
        <Footer expanded={app.contactsOpen} toggleContacts={app.toggleContacts} />
      </div>
      <MenuOverlay open={app.overlay === "menu"} close={app.closeOverlay} go={app.go} contact={app.toggleContacts} />
      <DetailOverlay
        open={app.overlay === "detail"}
        title={app.detailContent.title}
        text={app.detailContent.text}
        close={app.closeOverlay}
        cancel={app.detailContent.showCancel ? app.cancelAppointment : null}
      />
    </div>
  );
}
