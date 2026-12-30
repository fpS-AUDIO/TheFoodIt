import styles from "./CutList.module.css";
import t from "../../i18n/meatCuts";

const text = t.list;

function CutList({ cuts, names, selectedId, visibleIds, filter, onFilter, onSelect }) {
  return (
    <section>
      <h2 className={styles.title}>{text.title}</h2>

      <div className={styles.filter} role="group" aria-label={text.filter}>
        <span aria-hidden="true">{text.filter}</span>
        {[null, ...Object.keys(t.cooking)].map((code) => (
          <button
            key={code ?? "all"}
            type="button"
            aria-pressed={filter === code}
            onClick={() => onFilter(code)}
          >
            {code ? t.cooking[code] : text.all}
          </button>
        ))}
        <span className={styles.count} role="status">
          {text.count(visibleIds.length)}
        </span>
      </div>

      <ul className={styles.list}>
        {cuts.map(({ id }, index) =>
          visibleIds.includes(id) ? (
            <li key={id}>
              <button
                type="button"
                id={`list-${id}`}
                aria-pressed={id === selectedId}
                onClick={() => onSelect(id)}
              >
                <span className={styles.number}>{index + 1}</span>
                {names[id].name}
              </button>
            </li>
          ) : null
        )}
      </ul>
    </section>
  );
}

export default CutList;
