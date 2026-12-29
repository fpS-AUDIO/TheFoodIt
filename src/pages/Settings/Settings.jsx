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
      "Delete all your saved data and preferences? This cannot be undone."
    );
    if (!isConfirmed) return;

    dispatch(deleteAllLocalData());
  }

  return (
    <div className={styles.settingsBox}>
      <ButtonBack />
      <h1>Settings</h1>
      <div className={styles.mainSettings}>
        {/* DARK MODE */}
        <div className={styles.settingsRow}>
          <p className={styles.settingTitle}>Dark Mode</p>
          <Switcher isOn={appLayout.darkMode} onChange={handleThemeChange} />
        </div>
        <div className={styles.settingsRow}>
          <p className={styles.settingTitle}>
            Warning: Clear all locally stored data
          </p>
          <Button type="deleteLarge" onClick={handleDeleteLocalData}>
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Settings;
