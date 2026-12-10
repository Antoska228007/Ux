import PageBody from "../components/PageBody";
import HelpBar from "../components/HelpBar";
import Arrow from "../components/Arrow";
import DirectorySearch from "../components/DirectorySearch";
import { workplaceItems } from "../data/workplaceItems";
import { prepareDirectory } from "../search";

const workplaceDirectory = prepareDirectory(
  workplaceItems.map(item => ({ ...item, exams: item.examTypes.join(" · ") })),
  ({ title, address, exams }) => `${title} ${address} ${exams}`,
  ({ examTypes }) => examTypes,
);

export default function WorkplacesPage({
  contact,
  detail
}: {
  contact: () => void;
  detail: (title: string, text: string) => void;
}) {
  return (
    <PageBody>
      <h1>Pracoviská</h1>
      <DirectorySearch
        directory={workplaceDirectory}
        searchLabel="Mesto, adresa alebo vyšetrenie"
        filterLabel="Typ vyšetrenia"
        renderCard={({ title, address, exams, image }) => (
          <article className="work-card" key={title}>
            <img src={`/assets/${image}`} alt="" />
            <div className="card-copy">
              <h3>{title}</h3>
              <p>{address}</p>
              <small>VYŠETRENIA</small>
              <p>{exams}</p>
              <button className="dark-button" onClick={() => detail(title, `${address} · ${exams}`)}>
                {"Detail pracoviska "}
                <Arrow />
              </button>
            </div>
          </article>
        )}
      />
      <HelpBar
        title="Neviete si vybrať pracovisko?"
        text="Pomôžeme vám nájsť vhodné miesto vyšetrenia."
        open={contact}
      />
    </PageBody>
  );
}
