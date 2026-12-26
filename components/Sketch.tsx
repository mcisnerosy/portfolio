import { Block, box, line, range, UNIT, type Point } from "./iso";

// One small drawing per project. They all share the same base plate, size, and line weight,
// and each has a single orange piece.
const TOP = 46;
const PLATE = 0.35;

// blocks further back have to be drawn first
function Blocks({ items }: { items: { at: [number, number]; size: [number, number]; h: number; accent?: boolean }[] }) {
  return [...items]
    .sort((a, b) => a.at[0] + a.at[1] - b.at[0] - b.at[1])
    .map(({ at: [x, y], size: [w, d], h, accent }) => (
      <Block key={`${x}-${y}`} x={x} y={y} w={w} d={d} h={h} top={TOP} className={accent ? "accent-fill" : undefined} />
    ));
}

const flat = (points: Point[]) => <path className="open" d={line(points, TOP)} />;

const sketches: Record<string, React.ReactNode> = {
  // booking calendar with one day picked
  lawn: (
    <>
      {flat([[0, 1.8], [10, 1.8]])}
      {range(16).filter((i) => i !== 9).map((i) => (
        <path key={i} d={box(0.9 + (i % 4) * 2.15, 2.6 + Math.floor(i / 4) * 1.8, 1.6, 1.25, TOP)} />
      ))}
      <Block x={3.05} y={6.2} w={1.6} d={1.25} h={0.9} top={TOP} className="accent-fill" />
    </>
  ),
  // the wearable: controller, motion sensor, battery
  sensor: (
    <>
      {flat([[5.6, 3], [7, 3]])}
      {flat([[3.2, 4.6], [3.2, 6.8]])}
      {flat([[8, 4], [8, 6.8]])}
      <Blocks items={[
        { at: [1, 1.2], size: [4.6, 3.4], h: 0.9 },
        { at: [7, 2], size: [2, 2], h: 1.1, accent: true },
        { at: [1, 6.8], size: [8, 2], h: 1.3 },
      ]} />
    </>
  ),
  // linked tables
  graflix: (
    <>
      {flat([[4, 2.4], [6, 2.4]])}
      {flat([[2.4, 4], [2.4, 6]])}
      {flat([[7.6, 4], [7.6, 6]])}
      {flat([[4, 7.6], [6, 7.6]])}
      <Blocks items={[
        { at: [0.9, 0.9], size: [3.1, 3.1], h: 0.9 },
        { at: [6, 0.9], size: [3.1, 3.1], h: 0.9 },
        { at: [0.9, 6], size: [3.1, 3.1], h: 0.9 },
        { at: [6, 6], size: [3.1, 3.1], h: 0.9, accent: true },
      ]} />
    </>
  ),
  // packaged chip with pins and a core
  chip: (
    <>
      {range(6).map((i) => (
        <g key={i}>
          {flat([[2.5 + i, 0.6], [2.5 + i, 9.4]])}
          {flat([[0.6, 2.5 + i], [9.4, 2.5 + i]])}
        </g>
      ))}
      <Block x={1.7} y={1.7} w={6.6} d={6.6} h={0.8} top={TOP} />
      <g transform={`translate(0 ${-0.8 * UNIT})`}>
        <Block x={3.5} y={3.5} w={3} d={3} h={0.6} top={TOP} className="accent-fill" />
      </g>
    </>
  ),
  // the closer to the end zone, the more points a drive is worth
  "expected-points": (
    <Blocks items={range(5).map((i) => ({
      at: [0.9 + i * 1.7, 1.2], size: [1.4, 7.6], h: 0.35 + i * 0.5, accent: i === 4,
    }))} />
  ),
  // depth chart with open spots
  roster: (
    <>
      {[[2, 1], [3, 2], [1, 3]].map(([col, row]) => (
        <path key={col} className={col === 3 ? "accent-fill" : undefined} d={box(1 + col * 2.2, 1 + row * 2.2, 1.4, 1.4, TOP)} />
      ))}
      <Blocks items={range(16).filter((i) => ![6, 11, 13].includes(i)).map((i) => ({
        at: [1 + (i % 4) * 2.2, 1 + Math.floor(i / 4) * 2.2], size: [1.4, 1.4], h: 0.9,
      }))} />
    </>
  ),
  // recruiting rank in back, wins in front, and they don't line up
  recruiting: (
    <Blocks items={[2.6, 2.1, 1.6, 1.1, 0.6].flatMap((h, i) => [
      { at: [0.9 + i * 1.75, 1.6] as [number, number], size: [1.2, 2.2] as [number, number], h },
      { at: [0.9 + i * 1.75, 6] as [number, number], size: [1.2, 2.2] as [number, number], h: [1, 1.5, 0.6, 1.9, 0.8][i], accent: i === 3 },
    ])} />
  ),
};

export default function Sketch({ name }: { name: string }) {
  return (
    <svg className="sketch" viewBox="48 0 284 214" aria-hidden="true">
      <Block x={0} y={0} w={10} d={10} h={PLATE} top={TOP} />
      <g transform={`translate(0 ${-PLATE * UNIT})`}>{sketches[name]}</g>
    </svg>
  );
}
