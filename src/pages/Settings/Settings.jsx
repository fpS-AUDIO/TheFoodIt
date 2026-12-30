import styles from "./Settings.module.css";
import { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";

// general components
import Button from "../../components/Button/Button";
import NumberInput from "../../components/NumberInput/NumberInput";
import RichText from "../../components/RichText/RichText";

// feature components
import Field from "../../components/Field/Field";
import { beverageStorage } from "../../features/BeverageCost/beverageStorage";
import { foodCostStorage } from "../../features/FoodCost/foodCostStorage";
import { quoteStorage } from "../../features/Quote/quoteStorage";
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

// the archives of the site: the names are the same in the backup and in the texts
const archives = {
  sheets: foodCostStorage,
  drinks: beverageStorage,
  quotes: quoteStorage,
};

const readArchives = () =>
  Object.fromEntries(Object.entries(archives).map(([name, { read }]) => [name, read()]));

function Settings() {
  const dispatch = useDispatch();
  const fileRef = useRef(null);
  const [theme, setTheme] = useState(readTheme);
  const [defaults, setDefaults] = useState(readDefaults);
  const [saved, setSaved] = useState(readArchives); // { sheets, drinks, quotes }
  const [recipe, setRecipe] = useState(readRecipe);
  const [asking, setAsking] = useState(null); // an archive, "recipe" or "all"

  const hasRecipe = !isRecipeEmpty(recipe);
  const cleaned = cleanDefaults(defaults);
  const isWrong = Object.keys(cleaned).some((name) => defaults[name] && !cleaned[name]);

  // the recipe alone is quick to write again
  const canExport =
    asking !== "recipe" && (hasRecipe || Object.values(saved).some(({ length }) => length > 0));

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
      createFullBackup({ ...saved, recipe, theme, defaults: cleaned }),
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

    const added = Object.entries(archives).map(
      ([name, storage]) => storage.add(backup[name], dispatch).changed
    );
    setSaved(readArchives());
    if (backup.theme) handleTheme(backup.theme);
    if (backup.defaults) {
      setDefaults(backup.defaults);
      saveDefaults(backup.defaults, dispatch);
    }
    toast.success(t.data.imported(added.reduce((sum, count) => sum + count, 0)));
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
      if (archives[asking]) {
        archives[asking].removeAll();
        setSaved(readArchives());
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
            ["beverageTarget", t.defaults.beverageTargetExample],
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
          {Object.entries(saved).map(([name, { length: count }]) => (
            <li key={name}>
              <p>
                <strong>{t.data[name]}</strong>
                {t.data.count(name, count)}
              </p>
              <button
                type="button"
                aria-label={`${t.data.delete}: ${t.data[name]}`}
                disabled={count === 0}
                onClick={() => setAsking(name)}
              >
                {t.data.delete}
              </button>
            </li>
          ))}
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
          onExport={canExport ? handleExport : null}
          onConfirm={handleDelete}
          onClose={() => setAsking(null)}
        >
          {t.confirm[asking].text(saved[asking]?.length)}
        </ConfirmDialog>
      )}
    </div>
  );
}

export default Settings;
