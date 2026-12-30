import styles from "./KitchenMode.module.css";
import { useEffect, useRef, useState } from "react";
import { HiOutlineX } from "react-icons/hi";
import t from "../../i18n/recipeScaler";

const text = t.kitchen;

// Keeps the screen on while the list is open, where the browser allows it
function useScreenOn() {
  const [isOn, setIsOn] = useState(false);

  useEffect(() => {
    let lock = null;
    let isClosed = false;

    async function ask() {
      if (document.visibilityState !== "visible") return;
      try {
        lock = await navigator.wakeLock.request("screen");
        if (isClosed) lock.release();
        else setIsOn(true);
      } catch {
        // old browser or low battery: the list works anyway
        setIsOn(false);
      }
    }

    ask();
    // the browser drops it when the user looks at another app
    document.addEventListener("visibilitychange", ask);
    return () => {
      isClosed = true;
      document.removeEventListener("visibilitychange", ask);
      lock?.release();
    };
  }, []);

  return isOn;
}

// The list in large letters to weigh the ingredients and tick them one by one
function KitchenMode({ title, subtitle, items, onClose }) {
  const dialogRef = useRef(null);
  const [done, setDone] = useState([]);
  const isScreenOn = useScreenOn();

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  function toggle(id) {
    setDone((list) =>
      list.includes(id) ? list.filter((item) => item !== id) : [...list, id]
    );
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="kitchen-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <header className={styles.head}>
        <div>
          <h2 id="kitchen-title">{title}</h2>
          <p>{subtitle}</p>
        </div>
        <button type="button" aria-label={text.close} onClick={onClose}>
          <HiOutlineX aria-hidden="true" />
        </button>
      </header>

      <ul className={styles.list}>
        {items.map(({ id, name, dose }) => (
          <li key={id}>
            <label>
              <input
                type="checkbox"
                checked={done.includes(id)}
                onChange={() => toggle(id)}
              />
              <span className={styles.name}>{name}</span>
              <strong>{dose}</strong>
            </label>
          </li>
        ))}
      </ul>

      <footer className={styles.foot}>
        <p role="status">{text.done(done.length, items.length)}</p>
        {isScreenOn && <p>{text.screenOn}</p>}
        <button type="button" disabled={done.length === 0} onClick={() => setDone([])}>
          {text.reset}
        </button>
      </footer>
    </dialog>
  );
}

export default KitchenMode;
