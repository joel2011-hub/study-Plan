import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import type { LessonDiagramSpec } from '../types/study';
import { RichInlineText } from './RichInlineText';

interface LessonDiagramProps {
  diagram?: LessonDiagramSpec;
}

const CELL_ORGANELLES = [
  {
    id: 'nucleus',
    name: 'Nucleus',
    role: 'Command center storing DNA instructions for cell growth and protein synthesis.',
  },
  {
    id: 'mitochondria',
    name: 'Mitochondria',
    role: 'Converts glucose + oxygen into usable ATP energy during cellular respiration.',
  },
  {
    id: 'vacuole',
    name: 'Vacuole',
    role: 'Stores water, nutrients, and helps maintain turgor pressure in plant cells.',
  },
  {
    id: 'membrane',
    name: 'Cell Membrane',
    role: 'Semi-permeable phospholipid bilayer controlling what enters and exits the cell.',
  },
] as const;

const EARTH_LAYERS = [
  {
    id: 'crust',
    name: 'Crust',
    depth: '5–70 km',
    temp: '~0–400 °C',
    state: 'Solid silicate rock (tectonic plates)',
  },
  {
    id: 'mantle',
    name: 'Mantle',
    depth: '70–2,900 km',
    temp: '500–3,700 °C',
    state: 'Slow-flowing hot rock (convection currents)',
  },
  {
    id: 'outer-core',
    name: 'Outer Core',
    depth: '2,900–5,150 km',
    temp: '4,000–5,000 °C',
    state: 'Liquid iron-nickel generating Earth’s magnetic field',
  },
  {
    id: 'inner-core',
    name: 'Inner Core',
    depth: '5,150–6,371 km',
    temp: '~5,500 °C',
    state: 'Dense solid iron-nickel under extreme pressure',
  },
] as const;

const ELEMENTS = [
  { z: 1, symbol: 'H', name: 'Hydrogen', neutrons: 0 },
  { z: 2, symbol: 'He', name: 'Helium', neutrons: 2 },
  { z: 3, symbol: 'Li', name: 'Lithium', neutrons: 4 },
  { z: 4, symbol: 'Be', name: 'Beryllium', neutrons: 5 },
  { z: 5, symbol: 'B', name: 'Boron', neutrons: 6 },
  { z: 6, symbol: 'C', name: 'Carbon', neutrons: 6 },
] as const;

const PLOT_STAGES = [
  { name: 'Exposition', x: 70, y: 175, note: 'Introduces characters, setting, and the initial situation.' },
  { name: 'Rising Action', x: 195, y: 120, note: 'Complications and conflicts build tension toward the turning point.' },
  { name: 'Climax', x: 315, y: 45, note: 'Peak emotional or narrative turning point where the main conflict shifts.' },
  { name: 'Falling Action', x: 425, y: 125, note: 'Immediate consequences of the climax unfold and loose threads narrow.' },
  { name: 'Resolution', x: 530, y: 175, note: 'Final outcome settles into a new normal or closing insight.' },
] as const;

const TROPHIC_LEVELS = [
  { name: 'Producer', energy: 1000, role: 'Captures solar energy via photosynthesis.' },
  { name: 'Primary Consumer', energy: 100, role: 'Herbivore eating producers (~10% energy passed).' },
  { name: 'Secondary Consumer', energy: 10, role: 'Carnivore/omnivore feeding on primary consumers.' },
  { name: 'Apex Predator', energy: 1, role: 'Top trophic consumer; remaining energy cycles to decomposers.' },
] as const;

export function LessonDiagram({ diagram }: LessonDiagramProps) {
  const [activeNode, setActiveNode] = useState(0);
  const [numVal, setNumVal] = useState(0);
  const [numJump, setNumJump] = useState(2);
  const [ratioScale, setRatioScale] = useState(2);
  const [coordX, setCoordX] = useState(2);
  const [coordY, setCoordY] = useState(3);
  const [angleDeg, setAngleDeg] = useState(60);
  const [cellPart, setCellPart] = useState<(typeof CELL_ORGANELLES)[number]['id']>('nucleus');
  const [earthLayer, setEarthLayer] = useState<(typeof EARTH_LAYERS)[number]['id']>('crust');
  const [atomicNum, setAtomicNum] = useState(6);
  const [appliedForce, setAppliedForce] = useState(14);
  const [frictionForce, setFrictionForce] = useState(4);
  const [marketPrice, setMarketPrice] = useState(6);
  const [plotStageIdx, setPlotStageIdx] = useState(2);
  const [trophicIdx, setTrophicIdx] = useState(0);

  useEffect(() => {
    setActiveNode(0);
    setNumVal(0);
    setNumJump(2);
    setRatioScale(2);
    setCoordX(2);
    setCoordY(3);
    setAngleDeg(60);
    setCellPart('nucleus');
    setEarthLayer('crust');
    setAtomicNum(6);
    setAppliedForce(14);
    setFrictionForce(4);
    setMarketPrice(6);
    setPlotStageIdx(2);
    setTrophicIdx(0);
  }, [diagram?.title, diagram?.type]);

  if (!diagram) return null;

  const labels =
    Array.isArray(diagram.labels) && diagram.labels.length > 0
      ? diagram.labels
      : ['Step 1: Input', 'Step 2: Process', 'Step 3: Output'];

  const renderControlsAndVisual = () => {
    switch (diagram.type) {
      case 'number-line': {
        const endVal = Math.max(-5, Math.min(5, numVal + numJump));
        const valToX = (v: number) => 300 + v * 46;
        const startX = valToX(numVal);
        const endX = valToX(endVal);
        return (
          <div className="space-y-3">
            <svg
              role="img"
              aria-label={diagram.title}
              viewBox="0 0 600 185"
              className="w-full max-w-xl mx-auto h-auto text-rose-900 dark:text-pink-100"
            >
              <title>{diagram.title}</title>
              <defs>
                <marker id="nl-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 Z" fill="#db2777" />
                </marker>
              </defs>
              <line x1="40" y1="115" x2="560" y2="115" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((v) => {
                const cx = valToX(v);
                const isZero = v === 0;
                return (
                  <g key={v}>
                    <line
                      x1={cx}
                      y1={isZero ? 99 : 106}
                      x2={cx}
                      y2={isZero ? 131 : 124}
                      stroke="currentColor"
                      strokeWidth={isZero ? 3 : 1.75}
                    />
                    <text x={cx} y="152" textAnchor="middle" fontSize="13" fontWeight={isZero ? '700' : '500'} fill="currentColor">
                      {v}
                    </text>
                  </g>
                );
              })}
              {numJump !== 0 && (
                <path
                  d={`M ${startX} 102 Q ${(startX + endX) / 2} ${102 - Math.min(55, Math.abs(numJump) * 14)} ${endX} 102`}
                  fill="none"
                  stroke="#db2777"
                  strokeWidth="2.5"
                  strokeDasharray="4 3"
                  markerEnd="url(#nl-arrow)"
                />
              )}
              <circle cx={startX} cy="115" r="6" className="fill-slate-600 dark:fill-pink-200" />
              <circle cx={endX} cy="115" r="8" className="fill-pink-600 dark:fill-pink-400" />
              <text x={endX} y="36" textAnchor="middle" fontSize="13" fontWeight="700" className="fill-pink-700 dark:fill-pink-300">
                {numVal} {numJump >= 0 ? `+ ${numJump}` : `− ${Math.abs(numJump)}`} = {endVal}
              </text>
            </svg>
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs bg-rose-50/75 dark:bg-rose-900/35 rounded-xl px-4 py-2.5">
              <label className="flex items-center gap-2 font-medium">
                <span>Start ({numVal}):</span>
                <input
                  type="range"
                  min={-4}
                  max={4}
                  value={numVal}
                  onChange={(e) => setNumVal(Number(e.target.value))}
                  className="accent-pink-600 w-24"
                />
              </label>
              <label className="flex items-center gap-2 font-medium">
                <span>Move ({numJump >= 0 ? `+${numJump}` : numJump}):</span>
                <input
                  type="range"
                  min={-4}
                  max={4}
                  value={numJump}
                  onChange={(e) => setNumJump(Number(e.target.value))}
                  className="accent-pink-600 w-24"
                />
              </label>
              <span className="font-mono font-semibold text-pink-700 dark:text-pink-300 tabular-nums">
                |Distance| = {Math.abs(endVal - numVal)}
              </span>
            </div>
          </div>
        );
      }

      case 'ratio-bar': {
        const partA = 3 * ratioScale;
        const partB = 4 * ratioScale;
        const total = partA + partB;
        return (
          <div className="space-y-3">
            <svg
              role="img"
              aria-label={diagram.title}
              viewBox="0 0 600 165"
              className="w-full max-w-xl mx-auto h-auto text-rose-900 dark:text-pink-100"
            >
              <title>{diagram.title}</title>
              {/* 3 unit blocks + 4 unit blocks */}
              {[0, 1, 2].map((i) => (
                <g key={`a-${i}`}>
                  <rect
                    x={45 + i * 68}
                    y="42"
                    width="64"
                    height="46"
                    rx="7"
                    className="fill-pink-200/85 dark:fill-pink-900/70 stroke-pink-600"
                    strokeWidth="2"
                  />
                  <text x={77 + i * 68} y="70" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor">
                    {ratioScale}
                  </text>
                </g>
              ))}
              {[0, 1, 2, 3].map((i) => (
                <g key={`b-${i}`}>
                  <rect
                    x={262 + i * 68}
                    y="42"
                    width="64"
                    height="46"
                    rx="7"
                    className="fill-violet-200/85 dark:fill-violet-900/70 stroke-violet-600"
                    strokeWidth="2"
                  />
                  <text x={294 + i * 68} y="70" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor">
                    {ratioScale}
                  </text>
                </g>
              ))}
              <text x="145" y="114" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor">
                Part A = {partA} (3 parts)
              </text>
              <text x="396" y="114" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor">
                Part B = {partB} (4 parts)
              </text>
              <text x="300" y="144" textAnchor="middle" fontSize="13" fontWeight="600" className="fill-pink-700 dark:fill-pink-300">
                Equivalent Ratio {partA} : {partB} · Total = {total} (Scale ×{ratioScale})
              </text>
            </svg>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs bg-rose-50/75 dark:bg-rose-900/35 rounded-xl px-4 py-2.5">
              <span className="font-medium">Scale factor per tape block:</span>
              {[1, 2, 3, 4, 5].map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setRatioScale(k)}
                  className={`px-2.5 py-1 rounded-lg font-mono font-semibold tabular-nums transition-colors ${
                    ratioScale === k
                      ? 'bg-pink-600 text-white'
                      : 'bg-white dark:bg-rose-950/70 border border-rose-200 dark:border-pink-400/25'
                  }`}
                >
                  ×{k}
                </button>
              ))}
            </div>
          </div>
        );
      }

      case 'coordinate-grid': {
        const ox = 300;
        const oy = 110;
        const step = 22;
        const px = ox + coordX * step;
        const py = oy - coordY * step;
        const quadrant =
          coordX === 0 && coordY === 0
            ? 'Origin (0, 0)'
            : coordX === 0
              ? 'y-axis'
              : coordY === 0
                ? 'x-axis'
                : coordX > 0 && coordY > 0
                  ? 'Quadrant I (+, +)'
                  : coordX < 0 && coordY > 0
                    ? 'Quadrant II (−, +)'
                    : coordX < 0 && coordY < 0
                      ? 'Quadrant III (−, −)'
                      : 'Quadrant IV (+, −)';
        return (
          <div className="space-y-3">
            <svg
              role="img"
              aria-label={diagram.title}
              viewBox="0 0 600 220"
              className="w-full max-w-xl mx-auto h-auto text-rose-900 dark:text-pink-100"
            >
              <title>{diagram.title}</title>
              {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((n) => (
                <g key={n}>
                  <line
                    x1={ox + n * step}
                    y1={oy - 4 * step}
                    x2={ox + n * step}
                    y2={oy + 4 * step}
                    stroke="currentColor"
                    strokeOpacity={n === 0 ? 0.85 : 0.16}
                    strokeWidth={n === 0 ? 2 : 1}
                  />
                  <line
                    x1={ox - 4 * step}
                    y1={oy - n * step}
                    x2={ox + 4 * step}
                    y2={oy - n * step}
                    stroke="currentColor"
                    strokeOpacity={n === 0 ? 0.85 : 0.16}
                    strokeWidth={n === 0 ? 2 : 1}
                  />
                </g>
              ))}
              {/* Dashed slope/projection lines */}
              <line x1={ox} y1={oy} x2={px} y2={py} stroke="#db2777" strokeWidth="2" />
              <line x1={px} y1={oy} x2={px} y2={py} stroke="#db2777" strokeWidth="1.5" strokeDasharray="3 3" />
              <line x1={ox} y1={py} x2={px} y2={py} stroke="#db2777" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx={px} cy={py} r="6.5" className="fill-pink-600 dark:fill-pink-400" />
              <text x={450} y="82" fontSize="13" fontWeight="700" className="fill-pink-700 dark:fill-pink-300">
                Point: ({coordX}, {coordY})
              </text>
              <text x={450} y="106" fontSize="12" fill="currentColor">
                Location: {quadrant}
              </text>
              <text x={450} y="128" fontSize="11" fill="currentColor" opacity="0.8">
                {coordX !== 0 ? `Unit rate y/x = ${(coordY / coordX).toFixed(2)}` : 'Vertical line x = 0'}
              </text>
            </svg>
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs bg-rose-50/75 dark:bg-rose-900/35 rounded-xl px-4 py-2.5">
              <label className="flex items-center gap-2 font-medium tabular-nums">
                <span>x = {coordX}</span>
                <input
                  type="range"
                  min={-4}
                  max={4}
                  value={coordX}
                  onChange={(e) => setCoordX(Number(e.target.value))}
                  className="accent-pink-600 w-24"
                />
              </label>
              <label className="flex items-center gap-2 font-medium tabular-nums">
                <span>y = {coordY}</span>
                <input
                  type="range"
                  min={-4}
                  max={4}
                  value={coordY}
                  onChange={(e) => setCoordY(Number(e.target.value))}
                  className="accent-pink-600 w-24"
                />
              </label>
            </div>
          </div>
        );
      }

      case 'angle-geometry': {
        const rad = (angleDeg * Math.PI) / 180;
        const cx = 300;
        const cy = 155;
        const len = 115;
        const rx = cx + len * Math.cos(rad);
        const ry = cy - len * Math.sin(rad);
        const arcR = 46;
        const ax = cx + arcR * Math.cos(rad);
        const ay = cy - arcR * Math.sin(rad);
        const supp = 180 - angleDeg;
        const kind =
          angleDeg === 90 ? 'Right Angle (90°)' : angleDeg < 90 ? 'Acute Angle (< 90°)' : 'Obtuse Angle (> 90°)';

        return (
          <div className="space-y-3">
            <svg
              role="img"
              aria-label={diagram.title}
              viewBox="0 0 600 190"
              className="w-full max-w-xl mx-auto h-auto text-rose-900 dark:text-pink-100"
            >
              <title>{diagram.title}</title>
              {/* Straight baseline 180 degrees */}
              <line x1={cx - len} y1={cy} x2={cx + len} y2={cy} stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              {/* Rotating ray */}
              <line x1={cx} y1={cy} x2={rx} y2={ry} stroke="#db2777" strokeWidth="3.5" strokeLinecap="round" />
              {/* Primary arc */}
              <path
                d={`M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 0 0 ${ax} ${ay}`}
                fill="none"
                stroke="#db2777"
                strokeWidth="2.5"
              />
              {/* Supplementary arc */}
              <path
                d={`M ${ax} ${ay} A ${arcR} ${arcR} 0 0 0 ${cx - arcR} ${cy}`}
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeDasharray="4 3"
                strokeWidth="2"
              />
              <circle cx={cx} cy={cy} r="5" fill="#db2777" />
              <text x="368" y="132" fontSize="13" fontWeight="700" className="fill-pink-700 dark:fill-pink-300">
                θ = {angleDeg}°
              </text>
              <text x="165" y="132" fontSize="12" fontWeight="600" fill="currentColor" opacity="0.8">
                180° − θ = {supp}°
              </text>
              <text x="300" y="26" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor">
                {kind} · Supplementary pair sums to 180°
              </text>
            </svg>
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs bg-rose-50/75 dark:bg-rose-900/35 rounded-xl px-4 py-2.5">
              <label className="flex items-center gap-2 font-medium tabular-nums">
                <span>Adjust angle θ ({angleDeg}°):</span>
                <input
                  type="range"
                  min={15}
                  max={165}
                  step={5}
                  value={angleDeg}
                  onChange={(e) => setAngleDeg(Number(e.target.value))}
                  className="accent-pink-600 w-36"
                />
              </label>
              <button
                type="button"
                onClick={() => setAngleDeg(90)}
                className="px-2.5 py-1 rounded-lg bg-white dark:bg-rose-950/70 border border-rose-200 dark:border-pink-400/25 font-semibold"
              >
                Set 90°
              </button>
            </div>
          </div>
        );
      }

      case 'cell-structure': {
        const selected = CELL_ORGANELLES.find((o) => o.id === cellPart) ?? CELL_ORGANELLES[0];
        const isPlantLesson =
          diagram.title.toLowerCase().includes('plant') ||
          diagram.caption.toLowerCase().includes('chloroplast') ||
          diagram.caption.toLowerCase().includes('wall');
        return (
          <div className="space-y-3">
            <svg
              role="img"
              aria-label={diagram.title}
              viewBox="0 0 600 225"
              className="w-full max-w-xl mx-auto h-auto text-rose-900 dark:text-pink-100"
            >
              <title>{diagram.title}</title>
              {/* Outer Wall (for plant) or Membrane */}
              {isPlantLesson && (
                <rect
                  x="75"
                  y="14"
                  width="450"
                  height="176"
                  rx="28"
                  onClick={() => setCellPart('membrane')}
                  className="cursor-pointer fill-emerald-200/45 dark:fill-emerald-950/40 stroke-emerald-700"
                  strokeWidth="3"
                />
              )}
              <ellipse
                cx="300"
                cy="102"
                rx="210"
                ry="80"
                onClick={() => setCellPart('membrane')}
                className={`cursor-pointer fill-emerald-100/70 dark:fill-emerald-950/55 transition-all ${
                  cellPart === 'membrane' ? 'stroke-pink-600' : 'stroke-emerald-600'
                }`}
                strokeWidth={cellPart === 'membrane' ? 4.5 : 2.5}
              />
              {/* Nucleus */}
              <g onClick={() => setCellPart('nucleus')} className="cursor-pointer">
                <circle
                  cx="300"
                  cy="100"
                  r="40"
                  className={`fill-pink-200/85 dark:fill-pink-900/75 ${
                    cellPart === 'nucleus' ? 'stroke-pink-600' : 'stroke-pink-400'
                  }`}
                  strokeWidth={cellPart === 'nucleus' ? 4 : 2}
                />
                <text x="300" y="104" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor">
                  Nucleus
                </text>
              </g>
              {/* Mitochondria */}
              <g onClick={() => setCellPart('mitochondria')} className="cursor-pointer">
                <ellipse
                  cx="170"
                  cy="86"
                  rx="45"
                  ry="20"
                  className={`fill-amber-200 dark:fill-amber-900 ${
                    cellPart === 'mitochondria' ? 'stroke-pink-600' : 'stroke-amber-600'
                  }`}
                  strokeWidth={cellPart === 'mitochondria' ? 4 : 2}
                />
                <text x="170" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">
                  Mitochondria
                </text>
              </g>
              {/* Vacuole */}
              <g onClick={() => setCellPart('vacuole')} className="cursor-pointer">
                <ellipse
                  cx="428"
                  cy="108"
                  rx={isPlantLesson ? 44 : 38}
                  ry={isPlantLesson ? 28 : 22}
                  className={`fill-teal-200 dark:fill-teal-900 ${
                    cellPart === 'vacuole' ? 'stroke-pink-600' : 'stroke-teal-600'
                  }`}
                  strokeWidth={cellPart === 'vacuole' ? 4 : 2}
                />
                <text x="428" y="112" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">
                  Vacuole
                </text>
              </g>
              <text x="300" y="210" textAnchor="middle" fontSize="11" fontWeight="600" fill="currentColor" opacity="0.8">
                Click any organelle in the diagram or buttons below to inspect its function
              </text>
            </svg>
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
              {CELL_ORGANELLES.map((org) => (
                <button
                  key={org.id}
                  type="button"
                  onClick={() => setCellPart(org.id)}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                    cellPart === org.id
                      ? 'bg-pink-600 text-white'
                      : 'bg-rose-50 dark:bg-rose-900/45 border border-rose-200 dark:border-pink-400/25'
                  }`}
                >
                  {org.name}
                </button>
              ))}
            </div>
            <p className="text-xs text-center text-rose-900 dark:text-pink-100 bg-rose-50/75 dark:bg-rose-900/35 rounded-xl px-4 py-2">
              <strong>{selected.name}:</strong> {selected.role}
            </p>
          </div>
        );
      }

      case 'food-web': {
        const activeTrophic = TROPHIC_LEVELS[trophicIdx] ?? TROPHIC_LEVELS[0];
        return (
          <div className="space-y-3">
            <svg
              role="img"
              aria-label={diagram.title}
              viewBox="0 0 600 175"
              className="w-full max-w-xl mx-auto h-auto text-rose-900 dark:text-pink-100"
            >
              <title>{diagram.title}</title>
              <defs>
                <marker id="fw-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 Z" fill="currentColor" />
                </marker>
              </defs>
              {TROPHIC_LEVELS.map((lvl, i) => {
                const cx = 82 + i * 145;
                const isActive = i === trophicIdx;
                const colors = [
                  'fill-emerald-200/90 dark:fill-emerald-900/75 stroke-emerald-600',
                  'fill-amber-200/90 dark:fill-amber-900/75 stroke-amber-600',
                  'fill-orange-200/90 dark:fill-orange-900/75 stroke-orange-600',
                  'fill-rose-200/90 dark:fill-rose-900/75 stroke-rose-600',
                ][i];
                return (
                  <g key={lvl.name} onClick={() => setTrophicIdx(i)} className="cursor-pointer">
                    {i < 3 && (
                      <line
                        x1={cx + 42}
                        y1="78"
                        x2={cx + 98}
                        y2="78"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        markerEnd="url(#fw-arrow)"
                      />
                    )}
                    <rect
                      x={cx - 42}
                      y="46"
                      width="84"
                      height="64"
                      rx="12"
                      className={colors}
                      strokeWidth={isActive ? 3.5 : 1.75}
                    />
                    <text x={cx} y="73" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">
                      {lvl.name.split(' ')[0]}
                    </text>
                    <text x={cx} y="91" textAnchor="middle" fontSize="11" fontWeight="600" className="fill-pink-700 dark:fill-pink-300">
                      {lvl.energy} kcal
                    </text>
                  </g>
                );
              })}
              <text x="300" y="148" textAnchor="middle" fontSize="12" fontWeight="600" fill="currentColor">
                10% Energy Rule: ~90% lost as heat/life processes at each transfer
              </text>
            </svg>
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
              {TROPHIC_LEVELS.map((lvl, idx) => (
                <button
                  key={lvl.name}
                  type="button"
                  onClick={() => setTrophicIdx(idx)}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                    trophicIdx === idx
                      ? 'bg-pink-600 text-white'
                      : 'bg-rose-50 dark:bg-rose-900/45 border border-rose-200 dark:border-pink-400/25'
                  }`}
                >
                  {lvl.name}
                </button>
              ))}
            </div>
            <p className="text-xs text-center text-rose-900 dark:text-pink-100 bg-rose-50/75 dark:bg-rose-900/35 rounded-xl px-4 py-2">
              <strong>{activeTrophic.name} ({activeTrophic.energy} kcal):</strong> {activeTrophic.role}
            </p>
          </div>
        );
      }

      case 'atom-model': {
        const el = ELEMENTS[atomicNum - 1] ?? ELEMENTS[5];
        const innerCount = Math.min(2, el.z);
        const outerCount = Math.max(0, el.z - 2);
        return (
          <div className="space-y-3">
            <svg
              role="img"
              aria-label={diagram.title}
              viewBox="0 0 600 205"
              className="w-full max-w-xl mx-auto h-auto text-rose-900 dark:text-pink-100"
            >
              <title>{diagram.title}</title>
              {/* Electron shells */}
              <circle cx="240" cy="102" r="46" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.75" strokeDasharray="4 3" />
              {outerCount > 0 && (
                <circle cx="240" cy="102" r="78" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.75" strokeDasharray="4 3" />
              )}
              {/* Nucleus */}
              <circle cx="240" cy="102" r="22" className="fill-pink-500/85 stroke-pink-700" strokeWidth="2" />
              <text x="240" y="107" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">
                {el.symbol}
              </text>
              {/* Inner shell electrons */}
              {Array.from({ length: innerCount }).map((_, idx) => {
                const ang = (idx * Math.PI * 2) / innerCount;
                return (
                  <circle
                    key={`in-${idx}`}
                    cx={240 + 46 * Math.cos(ang)}
                    cy={102 + 46 * Math.sin(ang)}
                    r="5.5"
                    className="fill-sky-500 stroke-white"
                    strokeWidth="1.5"
                  />
                );
              })}
              {/* Outer shell valence electrons */}
              {Array.from({ length: outerCount }).map((_, idx) => {
                const ang = -Math.PI / 2 + (idx * Math.PI * 2) / outerCount;
                return (
                  <circle
                    key={`out-${idx}`}
                    cx={240 + 78 * Math.cos(ang)}
                    cy={102 + 78 * Math.sin(ang)}
                    r="5.5"
                    className="fill-amber-500 stroke-white"
                    strokeWidth="1.5"
                  />
                );
              })}
              <text x="375" y="72" fontSize="15" fontWeight="700" className="fill-pink-700 dark:fill-pink-300">
                {el.name} ({el.symbol})
              </text>
              <text x="375" y="98" fontSize="12" fill="currentColor">
                Protons (+): {el.z} · Neutrons (0): {el.neutrons}
              </text>
              <text x="375" y="120" fontSize="12" fill="currentColor">
                Electrons (−): {el.z} ({outerCount || innerCount} valence)
              </text>
              <text x="375" y="142" fontSize="11" fill="currentColor" opacity="0.75">
                Atomic Mass ≈ {el.z + el.neutrons} u
              </text>
            </svg>
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
              {ELEMENTS.map((item) => (
                <button
                  key={item.z}
                  type="button"
                  onClick={() => setAtomicNum(item.z)}
                  className={`px-3 py-1.5 rounded-lg font-semibold tabular-nums transition-colors ${
                    atomicNum === item.z
                      ? 'bg-pink-600 text-white'
                      : 'bg-rose-50 dark:bg-rose-900/45 border border-rose-200 dark:border-pink-400/25'
                  }`}
                >
                  Z={item.z} {item.symbol}
                </button>
              ))}
            </div>
          </div>
        );
      }

      case 'force-motion': {
        const net = appliedForce - frictionForce;
        const mass = 2;
        const accel = (net / mass).toFixed(1);
        const rightLen = Math.max(24, appliedForce * 6);
        const leftLen = Math.max(0, frictionForce * 6);
        return (
          <div className="space-y-3">
            <svg
              role="img"
              aria-label={diagram.title}
              viewBox="0 0 600 175"
              className="w-full max-w-xl mx-auto h-auto text-rose-900 dark:text-pink-100"
            >
              <title>{diagram.title}</title>
              <defs>
                <marker id="fm-pos" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 Z" fill="#16a34a" />
                </marker>
                <marker id="fm-neg" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 Z" fill="#e11d48" />
                </marker>
              </defs>
              {/* Floor */}
              <line x1="60" y1="125" x2="540" y2="125" stroke="currentColor" strokeWidth="2.5" />
              {/* Mass Box */}
              <rect x="265" y="70" width="70" height="55" rx="8" className="fill-pink-200/85 dark:fill-pink-900/75 stroke-pink-600" strokeWidth="2" />
              <text x="300" y="102" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor">
                m = 2 kg
              </text>
              {/* Applied Force Vector */}
              <line x1="335" y1="98" x2={335 + rightLen} y2="98" stroke="#16a34a" strokeWidth="3.5" markerEnd="url(#fm-pos)" />
              <text x={342 + rightLen / 2} y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="#15803d">
                +{appliedForce} N
              </text>
              {/* Friction Force Vector */}
              {leftLen > 0 && (
                <>
                  <line x1="265" y1="98" x2={265 - leftLen} y2="98" stroke="#e11d48" strokeWidth="3.5" markerEnd="url(#fm-neg)" />
                  <text x={258 - leftLen / 2} y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="#be123c">
                    −{frictionForce} N
                  </text>
                </>
              )}
              <text x="300" y="34" textAnchor="middle" fontSize="14" fontWeight="700" className="fill-pink-700 dark:fill-pink-300">
                F_net = {net} N ({net === 0 ? 'Balanced · Constant Motion' : net > 0 ? 'Accelerates Right' : 'Accelerates Left'}) · a = {accel} m/s²
              </text>
            </svg>
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs bg-rose-50/75 dark:bg-rose-900/35 rounded-xl px-4 py-2.5">
              <label className="flex items-center gap-2 font-medium tabular-nums">
                <span>Applied ({appliedForce} N):</span>
                <input
                  type="range"
                  min={2}
                  max={20}
                  value={appliedForce}
                  onChange={(e) => setAppliedForce(Number(e.target.value))}
                  className="accent-pink-600 w-24"
                />
              </label>
              <label className="flex items-center gap-2 font-medium tabular-nums">
                <span>Friction ({frictionForce} N):</span>
                <input
                  type="range"
                  min={0}
                  max={14}
                  value={frictionForce}
                  onChange={(e) => setFrictionForce(Number(e.target.value))}
                  className="accent-pink-600 w-24"
                />
              </label>
            </div>
          </div>
        );
      }

      case 'earth-layers': {
        const activeLayer = EARTH_LAYERS.find((l) => l.id === earthLayer) ?? EARTH_LAYERS[0];
        return (
          <div className="space-y-3">
            <svg
              role="img"
              aria-label={diagram.title}
              viewBox="0 0 600 205"
              className="w-full max-w-xl mx-auto h-auto text-rose-900 dark:text-pink-100"
            >
              <title>{diagram.title}</title>
              <circle
                cx="220"
                cy="102"
                r="88"
                onClick={() => setEarthLayer('crust')}
                className={`cursor-pointer fill-amber-100 dark:fill-amber-950 ${
                  earthLayer === 'crust' ? 'stroke-pink-600' : 'stroke-amber-600'
                }`}
                strokeWidth={earthLayer === 'crust' ? 4 : 2}
              />
              <circle
                cx="220"
                cy="102"
                r="70"
                onClick={() => setEarthLayer('mantle')}
                className={`cursor-pointer fill-orange-200 dark:fill-orange-900 ${
                  earthLayer === 'mantle' ? 'stroke-pink-600' : 'stroke-orange-600'
                }`}
                strokeWidth={earthLayer === 'mantle' ? 4 : 2}
              />
              <circle
                cx="220"
                cy="102"
                r="42"
                onClick={() => setEarthLayer('outer-core')}
                className={`cursor-pointer fill-rose-300 dark:fill-rose-900 ${
                  earthLayer === 'outer-core' ? 'stroke-pink-600' : 'stroke-rose-600'
                }`}
                strokeWidth={earthLayer === 'outer-core' ? 4 : 2}
              />
              <circle
                cx="220"
                cy="102"
                r="20"
                onClick={() => setEarthLayer('inner-core')}
                className={`cursor-pointer fill-red-500/85 ${
                  earthLayer === 'inner-core' ? 'stroke-pink-200' : 'stroke-red-700'
                }`}
                strokeWidth={earthLayer === 'inner-core' ? 3.5 : 1.5}
              />
              <text x="345" y="64" fontSize="15" fontWeight="700" className="fill-pink-700 dark:fill-pink-300">
                {activeLayer.name}
              </text>
              <text x="345" y="90" fontSize="12" fill="currentColor">
                Depth: {activeLayer.depth}
              </text>
              <text x="345" y="112" fontSize="12" fill="currentColor">
                Temp: {activeLayer.temp}
              </text>
              <text x="345" y="134" fontSize="11" fill="currentColor" opacity="0.85">
                {activeLayer.state}
              </text>
            </svg>
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
              {EARTH_LAYERS.map((layer) => (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setEarthLayer(layer.id)}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                    earthLayer === layer.id
                      ? 'bg-pink-600 text-white'
                      : 'bg-rose-50 dark:bg-rose-900/45 border border-rose-200 dark:border-pink-400/25'
                  }`}
                >
                  {layer.name}
                </button>
              ))}
            </div>
          </div>
        );
      }

      case 'plot-arc': {
        const activeStage = PLOT_STAGES[plotStageIdx] ?? PLOT_STAGES[2];
        return (
          <div className="space-y-3">
            <svg
              role="img"
              aria-label={diagram.title}
              viewBox="0 0 600 205"
              className="w-full max-w-xl mx-auto h-auto text-rose-900 dark:text-pink-100"
            >
              <title>{diagram.title}</title>
              <polyline
                points={PLOT_STAGES.map((s) => `${s.x},${s.y}`).join(' ')}
                fill="none"
                stroke="#db2777"
                strokeWidth="3.5"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              {PLOT_STAGES.map((stage, idx) => {
                const isSel = idx === plotStageIdx;
                return (
                  <g key={stage.name} onClick={() => setPlotStageIdx(idx)} className="cursor-pointer">
                    <circle
                      cx={stage.x}
                      cy={stage.y}
                      r={isSel ? 9 : 6}
                      className={isSel ? 'fill-pink-600 stroke-white' : 'fill-rose-200 dark:fill-rose-800 stroke-pink-600'}
                      strokeWidth="2.5"
                    />
                    <text
                      x={stage.x}
                      y={stage.y - 14}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight={isSel ? '700' : '500'}
                      fill="currentColor"
                    >
                      {stage.name}
                    </text>
                  </g>
                );
              })}
            </svg>
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
              {PLOT_STAGES.map((st, idx) => (
                <button
                  key={st.name}
                  type="button"
                  onClick={() => setPlotStageIdx(idx)}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                    plotStageIdx === idx
                      ? 'bg-pink-600 text-white'
                      : 'bg-rose-50 dark:bg-rose-900/45 border border-rose-200 dark:border-pink-400/25'
                  }`}
                >
                  {idx + 1}. {st.name}
                </button>
              ))}
            </div>
            <p className="text-xs text-center text-rose-900 dark:text-pink-100 bg-rose-50/75 dark:bg-rose-900/35 rounded-xl px-4 py-2">
              <strong>{activeStage.name}:</strong> {activeStage.note}
            </p>
          </div>
        );
      }

      case 'supply-demand': {
        // Price from $2 to $10. Equilibrium at P=$6, Q=60
        const eqY = 180 - marketPrice * 14;
        const qSup = marketPrice * 10;
        const qDem = (12 - marketPrice) * 10;
        const stateText =
          marketPrice === 6
            ? 'Equilibrium (Supply = Demand)'
            : marketPrice > 6
              ? `Surplus (+${qSup - qDem} units)`
              : `Shortage (${qDem - qSup} units short)`;
        return (
          <div className="space-y-3">
            <svg
              role="img"
              aria-label={diagram.title}
              viewBox="0 0 600 205"
              className="w-full max-w-xl mx-auto h-auto text-rose-900 dark:text-pink-100"
            >
              <title>{diagram.title}</title>
              {/* Axes */}
              <line x1="120" y1="30" x2="120" y2="175" stroke="currentColor" strokeWidth="2.5" />
              <line x1="120" y1="175" x2="380" y2="175" stroke="currentColor" strokeWidth="2.5" />
              {/* Supply curve (upward) */}
              <line x1="145" y1="158" x2="355" y2="42" stroke="#16a34a" strokeWidth="3" />
              <text x="360" y="45" fontSize="11" fontWeight="700" fill="#15803d">Supply</text>
              {/* Demand curve (downward) */}
              <line x1="145" y1="42" x2="355" y2="158" stroke="#db2777" strokeWidth="3" />
              <text x="360" y="160" fontSize="11" fontWeight="700" fill="#be185d">Demand</text>
              {/* Price line */}
              <line x1="120" y1={eqY} x2="355" y2={eqY} stroke="currentColor" strokeWidth="2" strokeDasharray="5 3" />
              <circle cx="250" cy="100" r="5" fill="currentColor" />
              <text x="410" y="74" fontSize="14" fontWeight="700" className="fill-pink-700 dark:fill-pink-300">
                Price = ${marketPrice}
              </text>
              <text x="410" y="98" fontSize="12" fill="currentColor">
                Qs: {qSup} · Qd: {qDem}
              </text>
              <text x="410" y="122" fontSize="12" fontWeight="700" fill="currentColor">
                {stateText}
              </text>
            </svg>
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs bg-rose-50/75 dark:bg-rose-900/35 rounded-xl px-4 py-2.5">
              <label className="flex items-center gap-2 font-medium tabular-nums">
                <span>Test Market Price (${marketPrice}):</span>
                <input
                  type="range"
                  min={2}
                  max={10}
                  value={marketPrice}
                  onChange={(e) => setMarketPrice(Number(e.target.value))}
                  className="accent-pink-600 w-36"
                />
              </label>
              <button
                type="button"
                onClick={() => setMarketPrice(6)}
                className="px-2.5 py-1 rounded-lg bg-white dark:bg-rose-950/70 border border-rose-200 dark:border-pink-400/25 font-semibold"
              >
                Reset to Equilibrium ($6)
              </button>
            </div>
          </div>
        );
      }

      case 'conjugation-chart': {
        const slots = labels.slice(0, 6);
        const safeActive = activeNode % slots.length;
        return (
          <div className="space-y-3">
            <svg
              role="img"
              aria-label={diagram.title}
              viewBox="0 0 600 185"
              className="w-full max-w-xl mx-auto h-auto text-rose-900 dark:text-pink-100"
            >
              <title>{diagram.title}</title>
              {slots.map((slotLabel, idx) => {
                const col = idx % 2;
                const row = Math.floor(idx / 2);
                const x = 45 + col * 265;
                const y = 20 + row * 52;
                const isActive = idx === safeActive;
                const trimmed = slotLabel.length > 34 ? `${slotLabel.slice(0, 32)}…` : slotLabel;
                return (
                  <g key={idx} onClick={() => setActiveNode(idx)} className="cursor-pointer">
                    <rect
                      x={x}
                      y={y}
                      width="245"
                      height="42"
                      rx="10"
                      className={
                        isActive
                          ? 'fill-pink-600 stroke-pink-700'
                          : 'fill-rose-50/90 dark:fill-rose-950/75 stroke-rose-300 dark:stroke-pink-400/30'
                      }
                      strokeWidth="2"
                    />
                    <text
                      x={x + 122}
                      y={y + 26}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="600"
                      fill={isActive ? '#ffffff' : 'currentColor'}
                    >
                      {trimmed}
                    </text>
                  </g>
                );
              })}
            </svg>
            <p className="text-xs text-center text-rose-900 dark:text-pink-100 bg-rose-50/75 dark:bg-rose-900/35 rounded-xl px-4 py-2">
              Selected Form ({safeActive + 1}/{slots.length}): <strong>{slots[safeActive]}</strong>
            </p>
          </div>
        );
      }

      case 'algorithm-flow':
      default: {
        const steps = labels.slice(0, 4);
        const safeStep = activeNode % steps.length;
        const boxW = steps.length <= 2 ? 210 : steps.length === 3 ? 160 : 122;
        const gap = 22;
        const totalW = steps.length * boxW + (steps.length - 1) * gap;
        const startX = (600 - totalW) / 2;

        return (
          <div className="space-y-3">
            <svg
              role="img"
              aria-label={diagram.title}
              viewBox="0 0 600 155"
              className="w-full max-w-xl mx-auto h-auto text-rose-900 dark:text-pink-100"
            >
              <title>{diagram.title}</title>
              <defs>
                <marker id="alg-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 Z" fill="currentColor" />
                </marker>
              </defs>
              {steps.map((stepText, idx) => {
                const bx = startX + idx * (boxW + gap);
                const isActive = idx === safeStep;
                const shortTxt = stepText.length > 20 ? `${stepText.slice(0, 18)}…` : stepText;
                return (
                  <g key={idx} onClick={() => setActiveNode(idx)} className="cursor-pointer">
                    {idx < steps.length - 1 && (
                      <line
                        x1={bx + boxW}
                        y1="72"
                        x2={bx + boxW + gap - 4}
                        y2="72"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        markerEnd="url(#alg-arrow)"
                      />
                    )}
                    <rect
                      x={bx}
                      y="38"
                      width={boxW}
                      height="68"
                      rx="12"
                      className={
                        isActive
                          ? 'fill-pink-600 stroke-pink-700'
                          : 'fill-rose-50/90 dark:fill-rose-950/75 stroke-rose-300 dark:stroke-pink-400/35'
                      }
                      strokeWidth={isActive ? 2.5 : 1.75}
                    />
                    <text
                      x={bx + boxW / 2}
                      y="62"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill={isActive ? '#fbcfe8' : 'currentColor'}
                      opacity={isActive ? 1 : 0.7}
                    >
                      Step {idx + 1}
                    </text>
                    <text
                      x={bx + boxW / 2}
                      y="82"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill={isActive ? '#ffffff' : 'currentColor'}
                    >
                      {shortTxt}
                    </text>
                  </g>
                );
              })}
            </svg>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs bg-rose-50/75 dark:bg-rose-900/35 rounded-xl px-4 py-2.5">
              <span className="font-medium text-rose-950 dark:text-pink-50">
                <strong>Step {safeStep + 1}/{steps.length}:</strong>{' '}
                <RichInlineText text={steps[safeStep]} />
              </span>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveNode((prev) => (prev - 1 + steps.length) % steps.length)}
                  aria-label="Previous step"
                  className="p-1.5 rounded-lg bg-white dark:bg-rose-950/70 border border-rose-200 dark:border-pink-400/25 hover:bg-rose-100 dark:hover:bg-rose-900/70"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveNode((prev) => (prev + 1) % steps.length)}
                  aria-label="Next step"
                  className="p-1.5 rounded-lg bg-white dark:bg-rose-950/70 border border-rose-200 dark:border-pink-400/25 hover:bg-rose-100 dark:hover:bg-rose-900/70"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveNode(0)}
                  aria-label="Reset steps"
                  className="p-1.5 rounded-lg bg-white dark:bg-rose-950/70 border border-rose-200 dark:border-pink-400/25 hover:bg-rose-100 dark:hover:bg-rose-900/70"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        );
      }
    }
  };

  return (
    <div
      role="region"
      aria-label={`Interactive visual model: ${diagram.title}`}
      className="my-6 p-5 rounded-2xl bg-white/80 dark:bg-rose-950/70 border border-rose-200/80 dark:border-pink-400/25 shadow-xs space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rose-200/50 dark:border-pink-400/15 pb-3">
        <div>
          <h3 className="font-display font-semibold text-sm text-rose-950 dark:text-pink-50">
            <RichInlineText text={diagram.title} />
          </h3>
          <p className="text-xs text-rose-800/80 dark:text-pink-200/80 mt-0.5">
            <RichInlineText text={diagram.caption} />
          </p>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-pink-100 dark:bg-pink-950 text-pink-700 dark:text-pink-300 uppercase tracking-wider shrink-0">
          Interactive · {diagram.type.replace('-', ' ')}
        </span>
      </div>

      <div className="w-full overflow-x-auto">{renderControlsAndVisual()}</div>

      {Array.isArray(diagram.labels) && diagram.labels.length > 0 && (
        <div className="space-y-2 pt-2 border-t border-rose-200/50 dark:border-pink-400/15">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-rose-950 dark:text-pink-50">Key Nodes:</span>
            {diagram.labels.map((lbl, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setActiveNode(idx);
                  if (diagram.type === 'cell-structure') {
                    const lower = lbl.toLowerCase();
                    if (lower.includes('vacuole')) setCellPart('vacuole');
                    else if (lower.includes('mitochondria')) setCellPart('mitochondria');
                    else if (lower.includes('wall') || lower.includes('membrane')) setCellPart('membrane');
                    else if (lower.includes('nucleus')) setCellPart('nucleus');
                  }
                }}
                className={`text-xs px-2.5 py-1 rounded-lg border font-medium transition-colors ${
                  activeNode === idx
                    ? 'bg-pink-600 text-white border-pink-600'
                    : 'bg-rose-50 dark:bg-rose-900/40 border-rose-200/60 dark:border-pink-400/20 text-rose-900 dark:text-pink-100 hover:bg-rose-100 dark:hover:bg-rose-900/65'
                }`}
              >
                {idx + 1}. <RichInlineText text={lbl} />
              </button>
            ))}
          </div>
          {diagram.type !== 'algorithm-flow' && diagram.type !== 'conjugation-chart' && diagram.labels[activeNode] && (
            <p className="text-xs text-rose-800/90 dark:text-pink-200/90">
              Focused concept ({activeNode + 1}/{diagram.labels.length}):{' '}
              <strong className="text-rose-950 dark:text-pink-50">
                <RichInlineText text={diagram.labels[activeNode]} />
              </strong>
            </p>
          )}
        </div>
      )}
    </div>
  );
}
