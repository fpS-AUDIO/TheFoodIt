// The part of the drawing that is shown: "scale" 1 = the whole animal,
// x and y = the top left corner, in the units of the drawing.
export const MAX_SCALE = 4;

const limit = (value, min, max) => Math.min(Math.max(value, min), max);

export function parseBox(viewBox) {
  const [x, y, width, height] = viewBox.split(" ").map(Number);
  return { x, y, width, height };
}

export function wholeView(box) {
  return { scale: 1, x: box.x, y: box.y };
}

export function toViewBox(view, box) {
  return [view.x, view.y, box.width / view.scale, box.height / view.scale].join(" ");
}

// never shows anything outside the drawing
function keepInside(view, box) {
  const width = box.width / view.scale;
  const height = box.height / view.scale;
  return {
    scale: view.scale,
    x: limit(view.x, box.x, box.x + box.width - width),
    y: limit(view.y, box.y, box.y + box.height - height),
  };
}

// Zooms keeping still the point under the fingers. The point goes from 0 to 1
// on the frame: { x: 0.5, y: 0.5 } is the centre.
export function zoomTo(view, box, wantedScale, point = { x: 0.5, y: 0.5 }) {
  const scale = limit(wantedScale, 1, MAX_SCALE);
  const change = 1 / view.scale - 1 / scale;
  return keepInside(
    {
      scale,
      x: view.x + point.x * box.width * change,
      y: view.y + point.y * box.height * change,
    },
    box
  );
}

// Moves the drawing with the finger: dx and dy are parts of the frame (0.1 = 10%)
export function moveBy(view, box, dx, dy) {
  return keepInside(
    {
      scale: view.scale,
      x: view.x - (dx * box.width) / view.scale,
      y: view.y - (dy * box.height) / view.scale,
    },
    box
  );
}
