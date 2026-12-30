import styles from "./FoodCost.module.css";
import { useEffect, useMemo, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

// general components
import Accordion from "../../components/Accordion/Accordion";
import Disclairmer from "../../components/Disclairmer/Disclairmer";
import NumberInput from "../../components/NumberInput/NumberInput";

// feature components
import Field from "../../features/FoodCost/Field";
import IngredientsEditor from "../../features/FoodCost/IngredientsEditor";
import ResultsPanel from "../../features/FoodCost/ResultsPanel";
import SheetArchive from "../../features/FoodCost/SheetArchive";
import SheetDetails from "../../features/FoodCost/SheetDetails";
import { readDefaults } from "../../features/Settings/defaultsStorage";
import { formatCost } from "../../features/FoodCost/formatCost";
import {
  addIngredient,
  calculateSheet,
  cleanSheet,
  createId,
  createSheet,
  isSheetEmpty,
} from "../../features/FoodCost/foodCostModel";
import {
  deleteSheet,
  importSheets,
  moveOldCalculation,
  readSheets,
  saveSheet,
} from "../../features/FoodCost/foodCostStorage";

// texts
import t from "../../i18n/foodCost";
import { formatNumber } from "../../i18n";

function readAtStart() {
  moveOldCalculation();
  return readSheets();
}

// VAT and target come from the settings or, without them, from the last sheet:
// they are usually the same for the whole menu
function createNewSheet(last) {
  const defaults = readDefaults();
  return createSheet({
    vat: defaults.vat || last?.vat || "",
    target: defaults.target || last?.target || "30",
  });
}

// How it works: "sheet" is the sheet on the screen. Every change recalculates
// the result at once (foodCostModel.js) and, half a second after the last key,
// saves the sheet in the browser (foodCostStorage.js).
function FoodCost() {
  const dispatch = useDispatch();
  const [sheets, setSheets] = useState(readAtStart);
  const [sheet, setSheet] = useState(() => sheets[0] ?? createNewSheet());
  const [status, setStatus] = useState("saved");
  const [isResultVisible, setIsResultVisible] = useState(true);
  const unsavedRef = useRef(null); // the sheet with changes not saved yet
  const resultRef = useRef(null);

  const result = useMemo(() => calculateSheet(sheet), [sheet]);

  // ----- saving -----

  function saveNow() {
    const unsaved = unsavedRef.current;
    if (!unsaved) return;
    unsavedRef.current = null;
    const saved = saveSheet(unsaved, dispatch);
    const isSaved = saved.some(
      ({ id, updatedAt }) => id === unsaved.id && updatedAt === unsaved.updatedAt
    );
    setSheets(saved);
    setStatus(isSaved ? "saved" : "error");
  }

  // always the latest version, for the events below
  const saveNowRef = useRef(saveNow);
  useEffect(() => {
    saveNowRef.current = saveNow;
  });

  useEffect(() => {
    if (!unsavedRef.current) return;
    const timer = setTimeout(() => saveNowRef.current(), 500);
    return () => clearTimeout(timer);
  }, [sheet]);

  // leaving the page or closing the tab doesn't lose the last keys
  useEffect(() => {
    const save = () => saveNowRef.current();
    window.addEventListener("pagehide", save);
    return () => {
      window.removeEventListener("pagehide", save);
      save();
    };
  }, []);

  // "Usa in ricetta" of the meat cuts: the ingredient arrives with the page
  const navigate = useNavigate();
  const { state } = useLocation();
  const receivedRef = useRef(null);
  useEffect(() => {
    const received = state?.ingredient;
    if (!received || receivedRef.current === received) return;
    receivedRef.current = received;
    const known = new Set(sheet.ingredients.map(({ id }) => id));
    const next = addIngredient(sheet, received);
    const added = next.ingredients.find(({ id }) => !known.has(id));
    update(() => next);
    // without this, reloading the page would add it again
    navigate(".", { replace: true, state: null });
    toast.success(t.received(received.name, sheet.name.trim() || t.noName));
    // the new row appears after this update: then the cursor goes to the quantity
    setTimeout(() => document.getElementById(`quantity-${added.id}`)?.focus(), 50);
  });

  // on phones the result is under the form: a small bar shows it meanwhile
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setIsResultVisible(entry.isIntersecting)
    );
    observer.observe(resultRef.current);
    return () => observer.disconnect();
  }, []);

  // ----- changes -----

  function update(change) {
    const next = { ...change(sheet), updatedAt: Date.now() };
    const isKnown = sheets.some(({ id }) => id === next.id);
    setSheet(next);
    if (isKnown || !isSheetEmpty(next)) {
      unsavedRef.current = next;
      setStatus("saving");
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    update((current) => ({ ...current, [name]: value }));
  }

  function show(next, isNew) {
    saveNow();
    setSheet(next);
    setStatus("saved");
    if (isNew) {
      unsavedRef.current = next;
      setStatus("saving");
    }
  }

  function handleNew() {
    show(createNewSheet(sheet), false);
    document.getElementById("dish-name").focus();
  }

  function handleDuplicate(original) {
    show(
      cleanSheet({
        ...original,
        id: createId(),
        updatedAt: Date.now(),
        name: t.copyOf(original.name.trim() || t.noName),
      }),
      true
    );
  }

  function handleDelete(id) {
    if (id === sheet.id) unsavedRef.current = null;
    else saveNow();
    const left = deleteSheet(id, dispatch);
    setSheets(left);
    if (id === sheet.id) {
      setSheet(left[0] ?? createNewSheet(sheet));
      setStatus("saved");
    }
  }

  function handleImport(imported) {
    saveNow();
    const { sheets: all, changed } = importSheets(imported, dispatch);
    setSheets(all);
    // shows the newest version of the open sheet, or the first one after an empty page
    const current = all.find(({ id }) => id === sheet.id);
    if (current) setSheet(current);
    else if (isSheetEmpty(sheet) && all[0]) setSheet(all[0]);
    return changed;
  }

  function handleExample() {
    show(cleanSheet({ ...t.example, id: createId(), updatedAt: Date.now() }), true);
    toast(t.exampleNote);
  }

  async function handlePdf(kitchen) {
    if (result.portions === null || result.count === 0) {
      toast.error(t.pdf.needData);
      document.getElementById("portions").focus();
      return;
    }
    if (result.incomplete > 0) {
      toast.error(t.pdf.needComplete);
      const row = result.rows.find((item) => item.status === "incomplete");
      document.getElementById(`${row.missing[0]}-${row.id}`).focus();
      return;
    }
    try {
      // the PDF library is heavy: it is downloaded only when needed
      const { createFoodCostPdf } = await import("../../features/FoodCost/foodCostPdf");
      const { hasUnknownCharacters } = await createFoodCostPdf(sheet, result, kitchen);
      if (hasUnknownCharacters) toast(t.pdf.characters);
    } catch {
      toast.error(t.pdf.error);
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.intro}>
        <h1>{t.title}</h1>
        <p>{t.intro}</p>
      </div>

      <SheetArchive
        sheets={sheets}
        currentId={sheet.id}
        onNew={handleNew}
        onOpen={(next) => show(next, false)}
        onDuplicate={handleDuplicate}
        onDelete={handleDelete}
        onImport={handleImport}
      />

      <div className={styles.columns}>
        <div className={styles.form}>
          <section className={styles.section}>
            <h2>{t.dish.title}</h2>
            <div className={styles.dish}>
              <Field
                id="dish-name"
                label={t.dish.name}
                className={styles.full}
                render={(props) => (
                  <input
                    {...props}
                    name="name"
                    type="text"
                    maxLength={80}
                    autoComplete="off"
                    placeholder={t.dish.namePlaceholder}
                    value={sheet.name}
                    onChange={handleChange}
                  />
                )}
              />
              <Field
                id="portions"
                label={t.dish.portions}
                render={(props) => (
                  <NumberInput
                    {...props}
                    name="portions"
                    maxLength={6}
                    placeholder="4"
                    value={sheet.portions}
                    onChange={handleChange}
                  />
                )}
              />
              <Field
                id="selling-price"
                label={t.dish.price}
                suffix="€"
                render={(props) => (
                  <NumberInput
                    {...props}
                    name="price"
                    maxLength={10}
                    placeholder="13"
                    value={sheet.price}
                    onChange={handleChange}
                  />
                )}
              />
              <Field
                id="vat"
                label={t.dish.vat}
                suffix="%"
                render={(props) => (
                  <NumberInput
                    {...props}
                    aria-describedby="vat-hint"
                    name="vat"
                    maxLength={5}
                    placeholder="0"
                    value={sheet.vat}
                    onChange={handleChange}
                  />
                )}
              />
              <p id="vat-hint" className={styles.vatHint}>
                {t.dish.vatHint}
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2>{t.ingredients.title}</h2>
            <p className={styles.hint}>{t.ingredients.hint}</p>
            <IngredientsEditor
              key={sheet.id}
              ingredients={sheet.ingredients}
              rows={result.rows}
              onChange={(change) =>
                update((current) => ({
                  ...current,
                  ingredients: change(current.ingredients),
                }))
              }
            />
          </section>

          <SheetDetails
            allergens={sheet.allergens}
            method={sheet.method}
            onChange={handleChange}
          />
        </div>

        <div id="result" ref={resultRef} className={styles.result}>
          <ResultsPanel
            sheet={sheet}
            result={result}
            status={status}
            onChange={handleChange}
            onExample={isSheetEmpty(sheet) ? handleExample : null}
            onPdf={handlePdf}
          />
        </div>

        {result.count > 0 && !isResultVisible && (
          <a className={styles.bar} href="#result">
            <span>
              {t.results.portionCost}{" "}
              <strong>
                {result.portionCost === null ? "—" : formatCost(result.portionCost)}
              </strong>
            </span>
            <span>
              {t.results.foodCost}{" "}
              <strong>
                {result.foodCost === null ? "—" : `${formatNumber(result.foodCost, 1)}%`}
              </strong>
            </span>
            <span className={styles.barLink}>{t.results.seeResult}</span>
          </a>
        )}
      </div>

      <div className={styles.faq}>
        <Accordion topics={t.faq} />
        <Disclairmer message={t.disclaimer} />
      </div>
    </div>
  );
}

export default FoodCost;
