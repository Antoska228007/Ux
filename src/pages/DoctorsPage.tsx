import PageBody from "../components/PageBody";
import HelpBar from "../components/HelpBar";
import Arrow from "../components/Arrow";
import DirectorySearch from "../components/DirectorySearch";
import { doctorItems } from "../data/doctorItems";
import { prepareDirectory } from "../search";

const doctorDirectory = prepareDirectory(
  doctorItems.map((doctor, index) => ({ ...doctor, index })),
  ({ title, specialty, workplace }) => `${title} ${specialty} ${workplace}`,
  ({ workplace }) => [workplace],
);

export default function DoctorsPage({
  contact,
  detail
}: {
  contact: () => void;
  detail: (title: string, text: string) => void;
}) {
  return (
    <PageBody>
      <h1>Lekári</h1>
      <DirectorySearch
        directory={doctorDirectory}
        searchLabel="Odbor alebo pracovisko"
        filterLabel="Pracovisko"
        renderCard={({ title, specialty, workplace, index }) => (
          <article className="doctor-card" key={title}>
            <div className="doctor-visual">
              <img src={`/assets/${index % 2 ? "a5b6c.png" : "382b4.png"}`} alt="" />
              <span>{String(index + 1).padStart(2, "0")}<small>UKÁŽKOVÝ PROFIL</small></span>
            </div>
            <div className="card-copy">
              <h3>{title}</h3>
              <p>{specialty}</p>
              <small>PRACOVISKO</small>
              <p>{workplace}</p>
              <button className="dark-button" onClick={() => detail(title, `${specialty} · ${workplace}`)}>
                {"Zobraziť profil "}
                <Arrow />
              </button>
            </div>
          </article>
        )}
      />
      <HelpBar
        title="Neviete si vybrať lekára?"
        text="Pomôžeme vám nájsť vhodného odborníka."
        open={contact}
      />
    </PageBody>
  );
}
