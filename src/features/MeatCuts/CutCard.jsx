import styles from "./CutCard.module.css";
import { useEffect, useRef } from "react";
import { HiOutlineX } from "react-icons/hi";
import t from "../../i18n/meatCuts";
import YieldTest from "./YieldTest";

const text = t.card;

function Level({ label, value, name }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>
        <span className={styles.level} data-value={value} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        {name}
      </dd>
    </div>
  );
}

// On phones it opens from the bottom, on larger screens it stays on the right
function CutCard({ cut, names, onSelect, onClose, onUse }) {
  const titleRef = useRef(null);
  const { name, where, cooking, dishes, foreign, aliases, sameName } = names[cut.id];

  useEffect(() => {
    titleRef.current.closest("article").parentElement.scrollTop = 0;
    titleRef.current.focus({ preventScroll: true });
  }, [cut.id]);

  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <article className={styles.card} aria-labelledby="cut-title">
      <header className={styles.head}>
        <h2 id="cut-title" ref={titleRef} tabIndex={-1}>
          {name}
        </h2>
        <button type="button" aria-label={text.close} onClick={onClose}>
          <HiOutlineX aria-hidden="true" />
        </button>
      </header>

      <p className={styles.tags}>
        {cut.category && <span>{text.category(cut.category)}</span>}
        {cut.cooking.map((code) => (
          <span key={code}>{t.cooking[code]}</span>
        ))}
      </p>

      <h3>{text.where}</h3>
      <p>{where}</p>

      <h3>{text.cooking}</h3>
      <p>{cooking}</p>
      <dl className={styles.facts}>
        <Level
          label={text.tenderness}
          value={cut.tenderness}
          name={text.levels[cut.tenderness]}
        />
        <Level label={text.fat} value={cut.fat} name={text.fatLevels[cut.fat]} />
        <div>
          <dt>{text.dishes}</dt>
          <dd>{dishes.join(", ")}</dd>
        </div>
      </dl>

      {(aliases || foreign) && <h3>{text.names}</h3>}
      <dl className={styles.names}>
        {aliases && (
          <div>
            <dt>{text.aliases}</dt>
            <dd>{aliases.join(", ")}</dd>
          </div>
        )}
        {sameName && (
          <div>
            <dt>{text.aliases}</dt>
            <dd>{text.sameName}</dd>
          </div>
        )}
        {foreign && (
          <>
            <div>
              <dt>{text.english}</dt>
              <dd lang="en">{foreign.en}</dd>
            </div>
            <div>
              <dt>{text.french}</dt>
              <dd lang="fr">{foreign.fr}</dd>
            </div>
          </>
        )}
      </dl>
      {aliases && <p className={styles.hint}>{text.aliasesHint}</p>}

      {cut.alternatives.length > 0 && (
        <>
          <h3>{text.alternatives}</h3>
          <div className={styles.alternatives}>
            {cut.alternatives.map((id) => (
              <button key={id} type="button" onClick={() => onSelect(id)}>
                {names[id].name}
              </button>
            ))}
          </div>
          <p className={styles.hint}>{text.alternativesHint}</p>
        </>
      )}

      {/* key: a new cut starts with empty weights */}
      <YieldTest key={cut.id} onUse={(values) => onUse({ name, ...values })} />
    </article>
  );
}

export default CutCard;
