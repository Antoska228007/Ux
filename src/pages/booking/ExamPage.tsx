import { abdominalUltrasoundTitle } from "../../data/examItems";

export default function ExamPage({ exam }: { exam: string }) {
  const isAbdominalUltrasound = exam === abdominalUltrasoundTitle;

  return (
    <>
      <h1 className="sr-only">Vybrané vyšetrenie</h1>
      <section className="flow-panel exam-description">
        <small>{isAbdominalUltrasound ? "ULTRAZVUKOVÉ VYŠETRENIE" : "VYŠETRENIE"}</small>
        <h2>{exam}</h2>
        {isAbdominalUltrasound ? (
          <>
            <p>Ultrazvukové vyšetrenie orgánov brušnej dutiny.</p>
            <details open>
              <summary>Čo je USG brucha?</summary>
              <p>
                USG brucha je ultrazvukové vyšetrenie, ktoré zobrazuje orgány v brušnej dutine pomocou zvukových vĺn. Lekár pri ňom posudzuje napríklad pečeň, žlčník, pankreas, slezinu a obličky. Na vyšetrenie sa používa sonda, ktorou sa prechádza po koži brucha.
              </p>
            </details>
            <details>
              <summary>Čo sa vyšetruje?</summary>
              <p>Orgány brušnej dutiny, napríklad pečeň, žlčník a obličky.</p>
            </details>
            <details>
              <summary>Ako vyšetrenie prebieha?</summary>
              <p>Na vyšetrenie sa používa sonda, ktorou sa prechádza po koži brucha.</p>
            </details>
          </>
        ) : <p>Podrobnosti a pokyny k vyšetreniu vám poskytne vybrané pracovisko.</p>}
      </section>
      <aside className="flow-note">
        <strong>Je to správne vyšetrenie?</strong>
        <p>Ak máte žiadanku, porovnajte s ňou názov vyšetrenia.</p>
      </aside>
    </>
  );
}
