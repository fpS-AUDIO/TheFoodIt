import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { createId } from "../FoodCost/foodCostModel";

// The sheet on the screen and the archive of a tool (food cost, beverage cost,
// quotes). Half a second after the last key the sheet is saved in the browser.
// createNew(last) gives a new sheet, "last" is the one that was open.
export function useSheets({ tool, createNew, firstFieldId }) {
  const { t, model, storage } = tool;
  const dispatch = useDispatch();
  const [sheets, setSheets] = useState(tool.readAtStart);
  const [sheet, setSheet] = useState(() => sheets[0] ?? createNew());
  const [status, setStatus] = useState("saved");
  const unsavedRef = useRef(null); // the sheet with changes not saved yet

  // ----- saving -----

  function saveNow() {
    const unsaved = unsavedRef.current;
    if (!unsaved) return;
    unsavedRef.current = null;
    const saved = storage.save(unsaved, dispatch);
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

  // ----- changes -----

  function update(change) {
    const next = { ...change(sheet), updatedAt: Date.now() };
    const isKnown = sheets.some(({ id }) => id === next.id);
    setSheet(next);
    if (isKnown || !model.isEmpty(next)) {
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
    show(createNew(sheet), false);
    document.getElementById(firstFieldId).focus();
  }

  function handleDuplicate(original) {
    show(
      model.clean({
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
    const left = storage.remove(id, dispatch);
    setSheets(left);
    if (id === sheet.id) {
      setSheet(left[0] ?? createNew(sheet));
      setStatus("saved");
    }
  }

  function handleImport(imported) {
    saveNow();
    const { sheets: all, changed } = storage.add(imported, dispatch);
    setSheets(all);
    // shows the newest version of the open sheet, or the first one after an empty page
    const current = all.find(({ id }) => id === sheet.id);
    if (current) setSheet(current);
    else if (model.isEmpty(sheet) && all[0]) setSheet(all[0]);
    return changed;
  }

  return {
    sheet,
    status,
    update,
    handleChange,
    show,
    archiveProps: {
      tool,
      sheets,
      currentId: sheet.id,
      onNew: handleNew,
      onOpen: (next) => show(next, false),
      onDuplicate: handleDuplicate,
      onDelete: handleDelete,
      onImport: handleImport,
    },
  };
}
