// The name gets drawn in marker when the page opens, then turns into the normal heading.
// The motion is all in globals.css, and people who ask for less motion only see the heading.

// tall, narrow brush letters, 120 high, one string per marker stroke
const letters: Record<string, { width: number; strokes: string[] }> = {
  M: { width: 61, strokes: ["M2 122C7 82 12 40 17 3C20 34 25 62 31 80C37 54 42 28 48 -2C50 40 53 82 59 117"] },
  A: { width: 48, strokes: ["M-2 124C10 86 21 42 27 0C31 40 38 84 48 119", "M6 88C18 80 32 77 46 76"] },
  R: { width: 49, strokes: ["M11 2C10 44 7 84 3 124", "M-2 16C18 -8 48 0 43 28C39 48 22 58 9 63C22 80 36 102 53 120"] },
  C: { width: 45, strokes: ["M44 24C40 -2 22 -2 13 24C4 52 1 92 13 111C25 125 39 108 46 88"] },
  O: { width: 47, strokes: ["M29 3C11 6 3 44 5 76C7 108 18 123 29 112C41 98 45 54 39 26C36 6 26 -2 14 11"] },
  S: { width: 44, strokes: ["M45 14C35 -5 14 1 11 24C9 47 41 60 39 87C37 115 13 125 -3 103"] },
  I: { width: 24, strokes: ["M18 -1C15 42 12 82 9 122"] },
  N: { width: 57, strokes: ["M2 124C6 80 10 40 12 3C22 44 34 84 45 115C46 76 49 34 54 -7"] },
  E: { width: 46, strokes: ["M47 1C32 4 19 7 10 12C8 48 6 84 4 114C18 115 32 111 47 105", "M8 63C20 58 30 56 41 54"] },
};

// uneven tilts and heights so it looks written by hand
const tilts = [2, -2, 1, 3, -2, 2, -1, 3];
const drops = [0, 5, -3, 4, -4, 2, -2, 4];

const rows = [
  { word: "MARCOS", x: 16, y: 12, size: 0.98 },
  { word: "CISNEROS", x: 8, y: 149, size: 0.85 },
];

const strokes: { d: string; transform: string }[] = [];
for (const { word, x, y, size } of rows) {
  let left = 0;
  [...word].forEach((char, i) => {
    const { width, strokes: parts } = letters[char];
    const transform = `translate(${x} ${y}) scale(${size}) translate(${left} ${drops[i]}) rotate(${tilts[i]} ${width / 2} 60)`;
    parts.forEach((d) => strokes.push({ d, transform }));
    left += width;
  });
}

export default function ScribbleName() {
  return (
    <h1>
      <span className="name-type">Marcos<br />Cisneros</span>
      <svg className="scribble" viewBox="0 0 330 260" aria-hidden="true">
        <g transform="rotate(-5 0 260)">
          {strokes.map((s, i) => (
            // the second pass is slightly turned, which makes the line swell and taper like a brush
            <g key={i} transform={s.transform} style={{ animationDelay: `${(0.15 + i * 0.09).toFixed(2)}s` }}>
              <path d={s.d} pathLength={1} />
              <path d={s.d} pathLength={1} transform="rotate(3.5 25 40)" />
            </g>
          ))}
        </g>
      </svg>
    </h1>
  );
}
