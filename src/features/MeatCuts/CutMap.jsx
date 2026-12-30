import styles from "./CutMap.module.css";
import { useRef, useState } from "react";
import t from "../../i18n/meatCuts";

const text = t.map;

// The drawing works with the mouse and the finger. For keyboards and screen
// readers there is the list of the cuts, which does the same things.
function CutMap({ animal, view, selectedId, visibleIds, onView, onSelect }) {
  const frameRef = useRef(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const { outline, viewBox, cuts } = animal;
  const clipId = `body-${animal.id}`;

  function getState(id) {
    if (id === selectedId) return styles.selected;
    return visibleIds.includes(id) ? "" : styles.dimmed;
  }

  function handleCut(id) {
    onSelect(id);
    // on phones the card covers the lower part of the screen: the map goes up
    if (window.matchMedia("(max-width: 999px)").matches)
      frameRef.current.scrollIntoView({ block: "start" });
  }

  return (
    <section aria-label={text.title}>
      <div className={styles.toolbar}>
        <div className={styles.views} role="group" aria-label={text.view}>
          {["outside", "inside"].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={view === name}
              onClick={() => onView(name)}
            >
              {text[name]}
            </button>
          ))}
        </div>
        <button
          type="button"
          className={styles.zoom}
          aria-pressed={isZoomed}
          onClick={() => setIsZoomed(!isZoomed)}
        >
          {isZoomed ? text.zoomOut : text.zoomIn}
        </button>
      </div>

      <div className={styles.frame} ref={frameRef}>
        <svg
          viewBox={viewBox}
          className={`${styles.map} ${isZoomed ? styles.zoomed : ""}`}
          aria-hidden="true"
        >
          <clipPath id={clipId}>
            {(outline.clip ?? ["body"]).map((part) => (
              <path key={part} d={outline[part]} />
            ))}
          </clipPath>
          <g className={styles.far}>
            {outline.details.map((path) => (
              <path key={path} d={path} />
            ))}
          </g>
          <g className={styles.near}>
            <path d={outline.head} />
            <path d={outline.body} />
          </g>
          {cuts.map((cut, index) =>
            cut.view === view ? (
              <g
                key={cut.id}
                id={cut.id}
                className={`${styles.cut} ${getState(cut.id)}`}
                onClick={() => handleCut(cut.id)}
              >
                <title>{t.animals[animal.id].cuts[cut.id].name}</title>
                <path d={cut.path} clipPath={`url(#${clipId})`} />
                <text x={cut.label[0]} y={cut.label[1]}>
                  {index + 1}
                </text>
              </g>
            ) : null
          )}

          {/* parts over the cuts, like the ear of the pig */}
          <g className={styles.near}>
            {outline.front?.map((path) => (
              <path key={path} d={path} />
            ))}
          </g>
          <circle className={styles.eye} cx={outline.eye[0]} cy={outline.eye[1]} r="6" />
        </svg>
      </div>
      <p className={styles.note}>
        {view === "inside" && `${text.insideHint} `}
        {text.note}
      </p>
    </section>
  );
}

export default CutMap;
