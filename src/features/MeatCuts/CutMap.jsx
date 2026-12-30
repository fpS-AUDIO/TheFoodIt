import styles from "./CutMap.module.css";
import { useRef } from "react";
import { HiOutlineMinus, HiOutlinePlus } from "react-icons/hi";
import t from "../../i18n/meatCuts";
import { MAX_SCALE } from "./mapView";
import useMapZoom from "./useMapZoom";

const text = t.map;
const STEP = 0.5;

// The drawing works with the mouse and the finger. For keyboards and screen
// readers there is the list of the cuts, which does the same things.
function CutMap({ animal, view, selectedId, visibleIds, onView, onSelect }) {
  const frameRef = useRef(null);
  const { outline, viewBox, cuts } = animal;
  const { scale, setScale, mapProps } = useMapZoom(viewBox);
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
        <div className={styles.zoom}>
          <button
            type="button"
            aria-label={text.zoomOut}
            disabled={scale <= 1}
            onClick={() => setScale(scale - STEP)}
          >
            <HiOutlineMinus aria-hidden="true" />
          </button>
          <input
            type="range"
            aria-label={text.zoom}
            aria-valuetext={`${Math.round(scale * 100)}%`}
            min="1"
            max={MAX_SCALE}
            step="0.05"
            value={scale}
            onChange={(e) => setScale(Number(e.target.value))}
          />
          <button
            type="button"
            aria-label={text.zoomIn}
            disabled={scale >= MAX_SCALE}
            onClick={() => setScale(scale + STEP)}
          >
            <HiOutlinePlus aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className={styles.frame} ref={frameRef}>
        <svg
          {...mapProps}
          className={`${styles.map} ${scale > 1 ? styles.zoomed : ""}`}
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
        {text.zoomHint} {view === "inside" && `${text.insideHint} `}
        {text.note}
      </p>
    </section>
  );
}

export default CutMap;
