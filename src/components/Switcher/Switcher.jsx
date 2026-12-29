import styles from "./Switcher.module.css";

function Switcher({ isOn, onChange, label }) {
  return (
    <label className={`noSelect ${styles.switch}`}>
      <input type="checkbox" aria-label={label} checked={isOn} onChange={onChange} />
      <span className={styles.slider}></span>
    </label>
  );
}

export default Switcher;
