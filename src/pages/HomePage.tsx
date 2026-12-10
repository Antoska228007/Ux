import { quickLinks } from "../data/homeLinks";
import type { Go } from "../navigation";
import Arrow from "../components/Arrow";
import { examItems } from "../data/examItems";

const featuredExams = examItems.slice(0, 6);

export default function HomePage({
  go,
  selectExam
}: {
  go: Go;
  selectExam: (title: string) => void;
}) {
  return (
    <>
      <section className="hero">
        <img src="/assets/988ea.png" alt="Zdravotnícki pracovníci v laboratóriu" />
        <div className="hero-content">
          <h1>Vyšetrenie a príprava<br />na jednom mieste</h1>
          <button onClick={() => go("search")}>Objednať vyšetrenie</button>
        </div>
      </section>
      <section className="quick-links" aria-label="Odkazy pre pacientov">
        <div className="quick-grid">
          {quickLinks.map(({
            title,
            image,
            page
          }) => (
            <button className="quick-card" key={title} onClick={() => go(page)}>
              <img src={`/assets/${image}`} alt="" loading="lazy" />
              <span className="quick-card-label">
                <strong>{title}</strong>
                <Arrow />
              </span>
            </button>
          ))}
        </div>
      </section>
      <section className="section home-exams" aria-labelledby="home-exams-title">
        <h2 id="home-exams-title">Vyberte si vyšetrenie</h2>
        <div className="compact-exams">
          {featuredExams.map(({
            type,
            title
          }) => (
            <button key={title} onClick={() => selectExam(title)}>
              <small>{type}</small>
              <strong>{title}</strong>
              <Arrow />
            </button>
          ))}
        </div>
      </section>
      <section className="section home-process" aria-labelledby="home-process-title">
        <h2 id="home-process-title">Ako to funguje</h2>
        <p>
          V Zdraví si môžete prezrieť ponúkané vyšetrenia a vyskúšať objednanie na termín.
          Pred potvrdením uvidíte prehľad údajov vrátane názvu vyšetrenia, adresy pracoviska a času návštevy.
        </p>
        <p>
          Ak sa vybraný termín medzitým obsadí, môžete sa vrátiť k výberu dátumu a času.
          Vyšetrenie aj pracovisko zostanú vybrané, takže stačí nájsť nový termín a potvrdiť ho.
        </p>
        <ul className="steps">
          {[
            ["Vyberte si vyšetrenie", "Nájdite požadovaný typ vyšetrenia podľa názvu alebo pomocou filtra. V podrobnostiach si overte, či ide o vyšetrenie, ktoré hľadáte."],
            ["Zvoľte pracovisko a čas", "Vyberte si miesto a dostupný termín. Pred potvrdením si ešte raz skontrolujte miesto, dátum a čas."],
            ["Sledujte prípravu", "Potvrdený termín nájdete v sekcii Moje termíny. Pri USG brucha si môžete prečítať pokyny a označiť kroky, ktoré ste už splnili."],
          ].map(([title, text]) => (
            <li key={title}>
              <strong>{title}.</strong> {text}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
