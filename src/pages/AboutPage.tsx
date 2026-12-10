import type { Go } from "../navigation";
import PageBody from "../components/PageBody";
import HelpBar from "../components/HelpBar";

export default function AboutPage({
  go,
  contact
}: {
  go: Go;
  contact: () => void;
}) {
  return (
    <PageBody>
      <h1>O nás</h1>
      <section className="flow-panel">
        <h2>ZDRAVIE</h2>
        <p>Vyšetrenie a príprava na jednom mieste.</p>
        <button className="dark-button" onClick={() => go("exams")}>Ponúkané vyšetrenia</button>
      </section>
      <HelpBar title="Kontaktovať nás" text="Kontaktné centrum" open={contact} />
    </PageBody>
  );
}
