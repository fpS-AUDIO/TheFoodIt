import styles from "./ConfirmDialog.module.css";
import { useEffect, useRef } from "react";
import Button from "../../components/Button/Button";
import t from "../../i18n/settings";

const text = t.confirm;

// Asks before deleting. With "onExport" it offers the backup first: the dialog
// stays open, so the user deletes only after seeing the file.
function ConfirmDialog({ title, children, action, onExport, onConfirm, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="confirm-title"
      aria-describedby="confirm-text"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <h2 id="confirm-title">{title}</h2>
      <p id="confirm-text">{children}</p>
      <div className={styles.buttons}>
        <Button type="add" htmlType="button" onClick={onClose}>
          {text.cancel}
        </Button>
        {onExport && (
          <Button type="submitLarge" htmlType="button" onClick={onExport}>
            {text.export}
          </Button>
        )}
        <Button type="deleteLarge" htmlType="button" onClick={onConfirm}>
          {action}
        </Button>
      </div>
    </dialog>
  );
}

export default ConfirmDialog;
