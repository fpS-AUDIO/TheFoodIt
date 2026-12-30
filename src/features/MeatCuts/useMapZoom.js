import { useEffect, useRef, useState } from "react";
import { moveBy, parseBox, toViewBox, wholeView, zoomTo } from "./mapView";

const DRAG_START = 6; // pixels: less than this is a tap, not a drag

// Two fingers (or Ctrl + wheel) zoom, one finger or the mouse moves the drawing.
// At scale 1 one finger scrolls the page as usual.
function useMapZoom(viewBox) {
  const box = parseBox(viewBox);
  const mapRef = useRef(null);
  const pointersRef = useRef(new Map());
  const hasMovedRef = useRef(false);
  const [view, setView] = useState(() => wholeView(box));

  function toPart(x, y) {
    const frame = mapRef.current.getBoundingClientRect();
    return { x: (x - frame.left) / frame.width, y: (y - frame.top) / frame.height };
  }

  function handleDown(e) {
    if (pointersRef.current.size === 0) hasMovedRef.current = false;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
  }

  function handleMove(e) {
    const pointers = pointersRef.current;
    const old = pointers.get(e.pointerId);
    if (!old) return;
    const now = { x: e.clientX, y: e.clientY };
    const from = toPart(old.x, old.y);
    const to = toPart(now.x, now.y);

    if (pointers.size === 2) {
      const [other] = [...pointers].filter(([id]) => id !== e.pointerId).map(([, p]) => p);
      const before = Math.hypot(old.x - other.x, old.y - other.y);
      const after = Math.hypot(now.x - other.x, now.y - other.y);
      const middle = toPart((now.x + other.x) / 2, (now.y + other.y) / 2);
      hasMovedRef.current = true;
      if (before > 0)
        setView((current) =>
          moveBy(
            zoomTo(current, box, (current.scale * after) / before, middle),
            box,
            (to.x - from.x) / 2,
            (to.y - from.y) / 2
          )
        );
    } else {
      if (view.scale === 1) return;
      const isDrag = Math.hypot(now.x - old.x, now.y - old.y) >= DRAG_START;
      if (!hasMovedRef.current && !isDrag) return;
      if (!hasMovedRef.current) {
        hasMovedRef.current = true;
        // the drag goes on even if the finger leaves the map
        mapRef.current.setPointerCapture(e.pointerId);
      }
      setView((current) => moveBy(current, box, to.x - from.x, to.y - from.y));
    }
    pointers.set(e.pointerId, now);
  }

  function handleUp(e) {
    pointersRef.current.delete(e.pointerId);
  }

  // the end of a drag must not choose a cut
  function handleClick(e) {
    if (hasMovedRef.current) e.stopPropagation();
    hasMovedRef.current = false;
  }

  // Trackpads send the two finger zoom as Ctrl + wheel. React can't stop the
  // zoom of the whole page, so the event is added by hand.
  const wheelRef = useRef(null);
  useEffect(() => {
    wheelRef.current = (e) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      const point = toPart(e.clientX, e.clientY);
      const factor = Math.exp(-e.deltaY / 200);
      setView((current) => zoomTo(current, box, current.scale * factor, point));
    };
  });
  useEffect(() => {
    const map = mapRef.current;
    const handleWheel = (e) => wheelRef.current(e);
    map.addEventListener("wheel", handleWheel, { passive: false });
    return () => map.removeEventListener("wheel", handleWheel);
  }, []);

  return {
    scale: view.scale,
    setScale: (scale) => setView((current) => zoomTo(current, box, scale)),
    mapProps: {
      ref: mapRef,
      viewBox: toViewBox(view, box),
      onPointerDown: handleDown,
      onPointerMove: handleMove,
      onPointerUp: handleUp,
      onPointerCancel: handleUp,
      onPointerLeave: (e) => {
        if (!mapRef.current.hasPointerCapture(e.pointerId)) handleUp(e);
      },
      onClickCapture: handleClick,
    },
  };
}

export default useMapZoom;
