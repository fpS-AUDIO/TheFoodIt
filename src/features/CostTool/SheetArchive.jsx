import styles from "./SheetArchive.module.css";
import { useRef } from "react";
import toast from "react-hot-toast";
import common, { formatNumber } from "../../i18n";
import { downloadJson, todayForFile } from "../../utils/downloadJson";

// what is written under the name: a tool can have its own text
function describe(sheet, { model, t, describeSheet }) {
  const text = t.archive;
  const { foodCost } = model.calculate(sheet);
  const date = new Date(sheet.updatedAt).toLocaleDateString(common.locale);
  if (describeSheet) return `${describeSheet(sheet)}, ${date}`;
  const cost = foodCost === null ? text.noFoodCost : text.foodCost(formatNumber(foodCost, 1));
  return `${cost}, ${date}`;
}

function SheetArchive({
  tool,
  sheets,
  currentId,
  onNew,
  onOpen,
  onDuplicate,
  onDelete,
  onImport,
}) {
  const { model, t } = tool;
  const text = t.archive;
  const fileRef = useRef(null);

  async function handleFile(e) {
    const [file] = e.target.files;
    e.target.value = ""; // the same file can be chosen again
    if (!file) return;
    const imported = file.size < 10_000_000 ? model.readBackup(await file.text()) : null;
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
                      <span>{describe(sheet, tool)}</span>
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
                onClick={() =>
                  downloadJson(model.createBackup(sheets), text.fileName(todayForFile()))
                }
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
