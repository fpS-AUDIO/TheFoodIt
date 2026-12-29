import styles from "./Field.module.css";

// Label, field and unit of measure (€/kg, %) in one block.
// "render" receives the props that connect the field to its label and hint.
function Field({ id, label, suffix, hint, className = "", render }) {
  return (
    <div className={`${styles.field} ${className}`}>
      <label htmlFor={id}>{label}</label>
      <div className={`${styles.box} ${suffix ? styles.withSuffix : ""}`}>
        {render({ id, "aria-describedby": hint ? `${id}-hint` : undefined })}
        {suffix && <span className={styles.suffix}>{suffix}</span>}
      </div>
      {hint && (
        <p id={`${id}-hint`} className={styles.hint}>
          {hint}
        </p>
      )}
    </div>
  );
}

export default Field;
