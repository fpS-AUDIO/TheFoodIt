import styles from "./MeatCuts.module.css";
import { useCallback, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

// general components
import Disclairmer from "../../components/Disclairmer/Disclairmer";
import RichText from "../../components/RichText/RichText";

// feature components
import animals from "../../features/MeatCuts/animals";
import CutCard from "../../features/MeatCuts/CutCard";
import CutList from "../../features/MeatCuts/CutList";
import CutMap from "../../features/MeatCuts/CutMap";

// texts
import t from "../../i18n/meatCuts";

// The chosen cut is in the address (?taglio=bov-scamone), so the "back" button
// works and a cut can be shared with a link.
const PARAM = "taglio";

function findAnimal(cutId) {
  return animals.find(({ cuts }) => cuts.some(({ id }) => id === cutId));
}

function MeatCuts() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const selectedId = params.get(PARAM);
  const [animalId, setAnimalId] = useState(
    () => (findAnimal(selectedId) ?? animals[0]).id
  );
  const animal =
    findAnimal(selectedId) ?? animals.find(({ id }) => id === animalId);
  const cut = animal.cuts.find(({ id }) => id === selectedId);
  const names = t.animals[animal.id].cuts;

  const [filter, setFilter] = useState(null);
  const [chosenView, setChosenView] = useState("outside");
  // the map always shows the side where the chosen cut is
  const view = cut?.view ?? chosenView;
  const visibleIds = animal.cuts
    .filter(({ cooking }) => !filter || cooking.includes(filter))
    .map(({ id }) => id);

  const close = useCallback(() => {
    setParams({}, { replace: true, preventScrollReset: true });
    // the cursor goes back to where it was
    document.getElementById(`list-${selectedId}`)?.focus({ preventScroll: true });
  }, [selectedId, setParams]);

  function select(id) {
    setChosenView(animal.cuts.find((item) => item.id === id).view);
    setParams({ [PARAM]: id }, { replace: Boolean(cut), preventScrollReset: true });
  }

  function changeView(name) {
    setChosenView(name);
    if (cut && cut.view !== name) close();
  }

  function changeAnimal(id) {
    setAnimalId(id);
    setChosenView("outside");
    setParams({}, { replace: true });
  }

  return (
    <div className={styles.page}>
      <div className={styles.intro}>
        <h1>{t.title}</h1>
        <p>{t.intro}</p>
      </div>

      {animals.length > 1 && (
        <div className={styles.animals} role="group" aria-label={t.chooseAnimal}>
          {animals.map(({ id }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === animal.id}
              onClick={() => changeAnimal(id)}
            >
              {t.animals[id].name}
            </button>
          ))}
        </div>
      )}

      <div className={styles.columns}>
        <div className={styles.main}>
          <CutMap
            key={animal.id}
            animal={animal}
            view={view}
            selectedId={selectedId}
            visibleIds={visibleIds}
            onView={changeView}
            onSelect={select}
          />
          <CutList
            cuts={animal.cuts}
            names={names}
            selectedId={selectedId}
            visibleIds={visibleIds}
            filter={filter}
            onFilter={setFilter}
            onSelect={select}
          />
        </div>

        <div className={`${styles.side} ${cut ? styles.open : ""}`}>
          {cut ? (
            <CutCard
              cut={cut}
              names={names}
              onSelect={select}
              onClose={close}
              onUse={(ingredient) => navigate("/foodcost", { state: { ingredient } })}
            />
          ) : (
            <p className={styles.empty}>{t.card.empty}</p>
          )}
        </div>
      </div>

      {[
        {
          title: t.safety.title,
          text: [...t.safety.text, t.safety.animals[animal.id], t.safety.general],
        },
        t.sources,
      ].map(({ title, text }) => (
        <section key={title} className={styles.section}>
          <h2>{title}</h2>
          {text.map((paragraph) => (
            <p key={paragraph}>
              <RichText>{paragraph}</RichText>
            </p>
          ))}
        </section>
      ))}

      <Disclairmer message={t.disclaimer} />
    </div>
  );
}

export default MeatCuts;
