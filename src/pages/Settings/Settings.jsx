import styles from "./Settings.module.css";
import { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";

// general components
import Button from "../../components/Button/Button";
import NumberInput from "../../components/NumberInput/NumberInput";
import RichText from "../../components/RichText/RichText";

// feature components
import Field from "../../features/FoodCost/Field";
import {
  deleteAllSheets,
  importSheets,
  readSheets,
} from "../../features/FoodCost/foodCostStorage";
import { isRecipeEmpty } from "../../features/RecipeScaler/scalerModel";
import {
  deleteRecipe,
  readRecipe,
  saveRecipe,
} from "../../features/RecipeScaler/scalerStorage";
import ConfirmDialog from "../../features/Settings/ConfirmDialog";
import { readDefaults, saveDefaults } from "../../features/Settings/defaultsStorage";
import {
  cleanDefaults,
  createFullBackup,
  readFullBackup,
} from "../../features/Settings/fullBackup";
import { clearStorage } from "../../store/storageHelpers";
import { readTheme, saveTheme, themes } from "../../store/theme";
import { downloadJson, todayForFile } from "../../utils/downloadJson";

// texts
import t from "../../i18n/settings";
import common from "../../i18n";

const buildDate = new Date(__BUILD_DATE__).toLocaleDateString(common.locale, {
  day: "numeric",
  month: "long",
  year: "numeric",
});

function Settings() {
  const dispatch = useDispatch();
  const fileRef = useRef(null);
  const [theme, setTheme] = useState(readTheme);
  const [defaults, setDefaults] = useState(readDefaults);
  const [sheets, setSheets] = useState(readSheets);
  const [recipe, setRecipe] = useState(readRecipe);
  const [asking, setAsking] = useState(null); // "sheets", "recipe" or "all"

  const hasRecipe = !isRecipeEmpty(recipe);
  const cleaned = cleanDefaults(defaults);
  const isWrong = ["vat", "target"].some((name) => defaults[name] && !cleaned[name]);

  function handleTheme(value) {
    setTheme(value);
    saveTheme(value, dispatch);
  }

  function handleDefault(e) {
    const next = { ...defaults, [e.target.name]: e.target.value };
    setDefaults(next);
    saveDefaults(next, dispatch); // what is wrong is saved as empty
  }

  // ----- backup -----

  function handleExport() {
    downloadJson(
      createFullBackup({ sheets, recipe, theme, defaults: cleaned }),
      t.data.fileName(todayForFile())
    );
    toast.success(t.data.exported);
  }

  async function handleImport(e) {
    const [file] = e.target.files;
    e.target.value = ""; // the same file can be chosen again
    if (!file) return;
    const backup = file.size < 10_000_000 ? readFullBackup(await file.text()) : null;
    if (!backup) {
      toast.error(t.data.wrongFile);
      return;
    }

    const { sheets: all, changed } = importSheets(backup.sheets, dispatch);
    setSheets(all);
    if (backup.theme) handleTheme(backup.theme);
    if (backup.defaults) {
      setDefaults(backup.defaults);
      saveDefaults(backup.defaults, dispatch);
    }
    toast.success(t.data.imported(changed));
    if (!backup.recipe) return;
    // the recipe the user is working on is never replaced
    if (hasRecipe) toast(t.data.recipeKept);
    else {
      saveRecipe(backup.recipe, dispatch);
      setRecipe(readRecipe());
    }
  }

  // ----- delete -----

  function handleDelete() {
    if (asking === "all") {
      if (clearStorage()) {
        // starts again from a clean page
        window.location.assign("/");
        return;
      }
      toast.error(common.errors.storageDelete);
    } else {
      if (asking === "sheets") {
        deleteAllSheets();
        setSheets(readSheets());
      } else {
        deleteRecipe();
        setRecipe(readRecipe());
      }
      toast.success(t.confirm.done);
    }
    setAsking(null);
  }

  return (
    <div className={styles.page}>
      <h1>{t.title}</h1>
      <p className={styles.intro}>{t.intro}</p>

      <section className={styles.section}>
        <h2>{t.theme.title}</h2>
        <div className={styles.themes} role="group" aria-label={t.theme.label}>
          {themes.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={theme === name}
              onClick={() => handleTheme(name)}
            >
              {t.theme.options[name]}
            </button>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2>{t.defaults.title}</h2>
        <p className={styles.hint}>{t.defaults.hint}</p>
        <div className={styles.fields}>
          {[
            ["vat", t.defaults.vatExample],
            ["target", t.defaults.targetExample],
          ].map(([name, placeholder]) => (
            <Field
              key={name}
              id={`default-${name}`}
              label={t.defaults[name]}
              suffix="%"
              render={(props) => (
                <NumberInput
                  {...props}
                  name={name}
                  maxLength={5}
                  placeholder={placeholder}
                  value={defaults[name]}
                  onChange={handleDefault}
                />
              )}
            />
          ))}
        </div>
        <p className={isWrong ? styles.warning : styles.hint} role="status">
          {isWrong ? t.defaults.wrong : t.defaults.note}
        </p>
      </section>

      <section className={styles.section}>
        <h2>{t.data.title}</h2>
        <p className={styles.hint}>{t.data.hint}</p>
        <div className={styles.backup}>
          <Button type="cta" htmlType="button" onClick={handleExport}>
            {t.data.export}
          </Button>
          <Button type="add" htmlType="button" onClick={() => fileRef.current.click()}>
            {t.data.import}
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept=".json,application/json"
            hidden
            aria-label={t.data.import}
            onChange={handleImport}
          />
        </div>

        <ul className={styles.data}>
          <li>
            <p>
              <strong>{t.data.sheets}</strong>
              {t.data.sheetsCount(sheets.length)}
            </p>
            <button
              type="button"
              aria-label={`${t.data.delete}: ${t.data.sheets}`}
              disabled={sheets.length === 0}
              onClick={() => setAsking("sheets")}
            >
              {t.data.delete}
            </button>
          </li>
          <li>
            <p>
              <strong>{t.data.recipe}</strong>
              {hasRecipe ? recipe.name.trim() || t.data.recipeNoName : t.data.recipeNone}
            </p>
            <button
              type="button"
              aria-label={`${t.data.delete}: ${t.data.recipe}`}
              disabled={!hasRecipe}
              onClick={() => setAsking("recipe")}
            >
              {t.data.delete}
            </button>
          </li>
          <li>
            <p>
              <strong>{t.data.all}</strong>
              {t.data.allHint}
            </p>
            <button type="button" onClick={() => setAsking("all")}>
              {t.data.all}
            </button>
          </li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>{t.info.title}</h2>
        <ul className={styles.links}>
          {t.info.links.map((link) => (
            <li key={link}>
              <RichText>{link}</RichText>
            </li>
          ))}
        </ul>
        <p className={styles.report}>
          <RichText>{t.info.report}</RichText>
        </p>
        <p className={styles.hint}>{t.info.version(buildDate)}</p>
      </section>

      {asking && (
        <ConfirmDialog
          title={t.confirm[asking].title}
          action={asking === "all" ? t.data.all : t.data.delete}
          onExport={
            asking === "sheets" || (asking === "all" && (sheets.length > 0 || hasRecipe))
              ? handleExport
              : null
          }
          onConfirm={handleDelete}
          onClose={() => setAsking(null)}
        >
          {t.confirm[asking].text(sheets.length)}
        </ConfirmDialog>
      )}
    </div>
  );
}

export default Settings;
