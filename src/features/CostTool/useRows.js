import { useEffect, useRef, useState } from "react";

// The list of ingredients of a sheet: add, remove with "undo", and the Enter key
// that goes to the next one, like in a spreadsheet. onChange receives a function
// that turns the old list into the new one.
export function useRows({ items, isBlank, createItem, onChange }) {
  const [removed, setRemoved] = useState(null);
  // id of the ingredient whose name must receive the cursor
  const focusRef = useRef(null);

  useEffect(() => {
    if (!focusRef.current) return;
    document.getElementById(`name-${focusRef.current}`)?.focus();
    focusRef.current = null;
  }, [items]);

  function add() {
    const item = createItem(items[items.length - 1]);
    focusRef.current = item.id;
    setRemoved(null);
    onChange((list) => [...list, item]);
  }

  function remove(index) {
    const item = items[index];
    const neighbour = items[index + 1] ?? items[index - 1];
    const replacement = neighbour ? null : createItem();
    focusRef.current = (neighbour ?? replacement).id;
    setRemoved(isBlank(index) ? null : { item, index });
    onChange((list) =>
      replacement ? [replacement] : list.filter(({ id }) => id !== item.id)
    );
  }

  function undo() {
    focusRef.current = removed.item.id;
    onChange((list) => [
      ...list.slice(0, removed.index),
      removed.item,
      ...list.slice(removed.index),
    ]);
    setRemoved(null);
  }

  function handleKeyDown(e, index) {
    if (e.key !== "Enter" || e.target.tagName !== "INPUT") return;
    e.preventDefault();
    const next = items[index + 1];
    if (next) document.getElementById(`name-${next.id}`).focus();
    else add();
  }

  return { removed, add, remove, undo, handleKeyDown };
}
