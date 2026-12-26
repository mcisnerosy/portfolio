// Shared helpers for the 3D line drawings: the computer at the top and the project drawings.
// Everything sits on a 10x10 grid and is projected, so shapes are easy to move.
export type Point = [number, number, number?];

export const UNIT = 16;
const CENTER_X = 190;

// grid position (plus height) to a spot on the page
function project([x, y, z = 0]: Point, top: number) {
  const px = CENTER_X + (x - y) * UNIT * 0.866;
  const py = top + (x + y) * UNIT * 0.5 - z * UNIT;
  return `${px.toFixed(1)} ${py.toFixed(1)}`;
}

export function line(points: Point[], top: number, close = false) {
  return "M" + points.map((p) => project(p, top)).join("L") + (close ? "Z" : "");
}

export function box(x: number, y: number, w: number, d: number, top: number, z = 0) {
  return line([[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]], top, true);
}

// a raised block: the two sides you can see, then the top
export function Block({ x, y, w, d, h, top, className }: { x: number; y: number; w: number; d: number; h: number; top: number; className?: string }) {
  return (
    <>
      <path className={className} d={line([[x, y + d, h], [x, y + d, 0], [x + w, y + d, 0], [x + w, y + d, h]], top, true)} />
      <path className={className} d={line([[x + w, y, h], [x + w, y, 0], [x + w, y + d, 0], [x + w, y + d, h]], top, true)} />
      <path className={className} d={box(x, y, w, d, top, h)} />
    </>
  );
}

export const range = (n: number) => Array.from({ length: n }, (_, i) => i);
