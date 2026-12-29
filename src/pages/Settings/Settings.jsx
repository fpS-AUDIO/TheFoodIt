import styles from "./Settings.module.css";

// Redux and Store
import { useDispatch, useSelector } from "react-redux";
import {
  deleteAllLocalData,
  saveUserPreferenceTheme,
  setDarkMode,
} from "../../store/slices/appLayoutSlice";

// components
import Switcher from "../../components/Switcher/Switcher";
import ButtonBack from "../../components/ButtonBack/ButtonBack";
import Button from "../../components/Button/Button";
import t from "../../i18n";

function Settings() {
  const dispatch = useDispatch();
  const appLayout = useSelector((store) => store.appLayout);

  function handleThemeChange() {
    const newIsDark = !appLayout.darkMode;

    // update state
    dispatch(setDarkMode(newIsDark));

    // set to local storage
    dispatch(saveUserPreferenceTheme(newIsDark));
  }

  function handleDeleteLocalData() {
    const isConfirmed = window.confirm(
      t.settings.deleteConfirm
    );
    if (!isConfirmed) return;

    dispatch(deleteAllLocalData());
  }

  return (
    <div className={styles.settingsBox}>
      <ButtonBack />
      <h1>{t.settings.title}</h1>
      <div className={styles.mainSettings}>
        {/* DARK MODE */}
        <div className={styles.settingsRow}>
          <p className={styles.settingTitle}>{t.settings.dark}</p>
          <Switcher label={t.settings.dark} isOn={appLayout.darkMode} onChange={handleThemeChange} />
        </div>
        <div className={styles.settingsRow}>
          <p className={styles.settingTitle}>
            {t.settings.deleteLabel}
          </p>
          <Button type="deleteLarge" onClick={handleDeleteLocalData}>
            {t.settings.deleteButton}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Settings;
