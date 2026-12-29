import styles from "./SheetArchive.module.css";
import { useRef } from "react";
import toast from "react-hot-toast";
import { calculateSheet, createBackup, readBackup } from "./foodCostModel";
import t from "../../i18n/foodCost";
import common, { formatNumber } from "../../i18n";

const text = t.archive;

function exportBackup(sheets) {
  const url = URL.createObjectURL(
    new Blob([createBackup(sheets)], { type: "application/json" })
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = text.fileName(
    // year-month-day in the local time zone
    new Date().toLocaleDateString("sv-SE")
  );
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function describe(sheet) {
  const { foodCost } = calculateSheet(sheet);
  const date = new Date(sheet.updatedAt).toLocaleDateString(common.locale);
  const cost = foodCost === null ? text.noFoodCost : text.foodCost(formatNumber(foodCost, 1));
  return `${cost}, ${date}`;
}

function SheetArchive({ sheets, currentId, onNew, onOpen, onDuplicate, onDelete, onImport }) {
  const fileRef = useRef(null);

  async function handleFile(e) {
    const [file] = e.target.files;
    e.target.value = ""; // the same file can be chosen again
    if (!file) return;
    const imported = file.size < 10_000_000 ? readBackup(await file.text()) : null;
    if (!imported) {
      toast.error(text.wrongFile);
      return;
    }
    const changed = onImport(imported);
    toast.success(changed ? text.imported(changed) : text.nothingNew);
  }

  return (
    <div className={styles.archive}>
      <details className={styles.details}>
        <summary>
          {text.title} ({sheets.length})
        </summary>

        <div className={styles.panel}>
          {sheets.length === 0 ? (
            <p>{text.empty}</p>
          ) : (
            <ul>
              {sheets.map((sheet) => {
                const name = sheet.name.trim() || t.noName;
                const isCurrent = sheet.id === currentId;
                return (
                  <li key={sheet.id}>
                    <div className={styles.info}>
                      <strong>{name}</strong>
                      <span>{describe(sheet)}</span>
                    </div>
                    <div className={styles.buttons}>
                      <button
                        type="button"
                        disabled={isCurrent}
                        aria-label={`${isCurrent ? text.current : text.open}: ${name}`}
                        onClick={(e) => {
                          e.currentTarget.closest("details").open = false;
                          onOpen(sheet);
                        }}
                      >
                        {isCurrent ? text.current : text.open}
                      </button>
                      <button
                        type="button"
                        aria-label={`${text.duplicate}: ${name}`}
                        onClick={() => onDuplicate(sheet)}
                      >
                        {text.duplicate}
                      </button>
                      <button
                        type="button"
                        className={styles.delete}
                        aria-label={`${text.delete}: ${name}`}
                        onClick={() => {
                          if (window.confirm(text.deleteConfirm(name))) onDelete(sheet.id);
                        }}
                      >
                        {text.delete}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          <div className={styles.backup}>
            <p>{text.backupHint}</p>
            <div className={styles.buttons}>
              <button
                type="button"
                disabled={sheets.length === 0}
                onClick={() => exportBackup(sheets)}
              >
                {text.export}
              </button>
              <button type="button" onClick={() => fileRef.current.click()}>
                {text.import}
              </button>
              <input
                ref={fileRef}
                type="file"
                accept=".json,application/json"
                hidden
                aria-label={text.import}
                onChange={handleFile}
              />
            </div>
          </div>
        </div>
      </details>

      <button type="button" className={styles.new} onClick={onNew}>
        {text.new}
      </button>
    </div>
  );
}

export default SheetArchive;
