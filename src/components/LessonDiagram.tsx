import type { LessonDiagramSpec } from '../types/study';

interface LessonDiagramProps {
  diagram?: LessonDiagramSpec;
}

export function LessonDiagram({ diagram }: LessonDiagramProps) {
  if (!diagram) return null;

  return (
    <div
      role="region"
      aria-label={`Visual diagram: ${diagram.title}`}
      className="my-6 p-5 rounded-2xl bg-white/80 dark:bg-rose-950/70 border border-rose-200/80 dark:border-pink-400/25 shadow-xs space-y-3"
    >
      <div className="flex items-center justify-between gap-2 border-b border-rose-200/50 dark:border-pink-400/15 pb-2.5">
        <div>
          <h3 className="font-display font-semibold text-sm text-rose-950 dark:text-pink-50">
            {diagram.title}
          </h3>
          <p className="text-xs text-rose-800/80 dark:text-pink-200/80 mt-0.5">
            {diagram.caption}
          </p>
        </div>
        <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-pink-100 dark:bg-pink-950 text-pink-700 dark:text-pink-300 uppercase tracking-wider">
          {diagram.type}
        </span>
      </div>

      <div className="w-full flex justify-center py-2 overflow-x-auto">
        <svg
          role="img"
          aria-label={diagram.title}
          viewBox="0 0 600 220"
          className="w-full max-w-lg h-auto text-rose-900 dark:text-pink-100"
        >
          <title>{diagram.title}</title>
          <desc>{diagram.caption}</desc>
          {renderSvgContent(diagram.type)}
        </svg>
      </div>

      {Array.isArray(diagram.labels) && diagram.labels.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-rose-200/50 dark:border-pink-400/15">
          <span className="text-xs font-medium text-rose-950 dark:text-pink-50">Key Nodes:</span>
          {diagram.labels.map((lbl, idx) => (
            <span
              key={idx}
              className="text-xs px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-900/40 border border-rose-200/60 dark:border-pink-400/20 text-rose-900 dark:text-pink-100 font-medium"
            >
              {idx + 1}. {lbl}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function renderSvgContent(type: string) {
  switch (type) {
    case 'number-line':
      return (
        <g stroke="currentColor" fill="currentColor">
          <line x1="50" y1="110" x2="550" y2="110" strokeWidth="3" strokeLinecap="round" />
          {[-4, -2, 0, 2, 4].map((val, i) => {
            const cx = 100 + i * 100;
            return (
              <g key={i}>
                <line x1={cx} y1="100" x2={cx} y2="120" strokeWidth="2.5" />
                <text x={cx} y="150" textAnchor="middle" fontSize="14" fontWeight="600" fill="currentColor">
                  {val}
                </text>
              </g>
            );
          })}
          <circle cx="300" cy="110" r="7" className="text-pink-600 fill-pink-600 dark:text-pink-400 dark:fill-pink-400" />
          <text x="300" y="80" textAnchor="middle" fontSize="13" fontWeight="bold" className="text-pink-700 dark:text-pink-300 fill-current">
            Target Value (0)
          </text>
        </g>
      );

    case 'ratio-bar':
      return (
        <g>
          <rect x="50" y="60" width="220" height="40" rx="8" className="fill-pink-200/80 dark:fill-pink-900/60 stroke-pink-500" strokeWidth="2" />
          <text x="160" y="85" textAnchor="middle" fontSize="14" fontWeight="bold" fill="currentColor">Part A (3 units)</text>
          <rect x="280" y="60" width="270" height="40" rx="8" className="fill-purple-200/80 dark:fill-purple-900/60 stroke-purple-500" strokeWidth="2" />
          <text x="415" y="85" textAnchor="middle" fontSize="14" fontWeight="bold" fill="currentColor">Part B (4 units)</text>
          <text x="300" y="140" textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">Ratio 3 : 4 (Total 7 parts)</text>
        </g>
      );

    case 'cell-structure':
      return (
        <g>
          <ellipse cx="300" cy="110" rx="200" ry="90" className="fill-emerald-100/70 dark:fill-emerald-950/50 stroke-emerald-600" strokeWidth="3" />
          <circle cx="300" cy="110" r="45" className="fill-pink-200/80 dark:fill-pink-900/70 stroke-pink-600" strokeWidth="2.5" />
          <text x="300" y="115" textAnchor="middle" fontSize="13" fontWeight="bold" fill="currentColor">Nucleus</text>
          <ellipse cx="180" cy="90" rx="25" ry="15" className="fill-amber-200 dark:fill-amber-900 stroke-amber-600" strokeWidth="2" />
          <text x="180" y="95" textAnchor="middle" fontSize="11" fontWeight="600" fill="currentColor">Mitochondria</text>
          <ellipse cx="420" cy="120" rx="30" ry="18" className="fill-teal-200 dark:fill-teal-900 stroke-teal-600" strokeWidth="2" />
          <text x="420" y="125" textAnchor="middle" fontSize="11" fontWeight="600" fill="currentColor">Vacuole</text>
        </g>
      );

    case 'food-web':
      return (
        <g>
          <circle cx="100" cy="110" r="30" className="fill-green-200 stroke-green-600" strokeWidth="2" />
          <text x="100" y="115" textAnchor="middle" fontSize="12" fontWeight="bold" fill="currentColor">Producer</text>
          <line x1="130" y1="110" x2="230" y2="110" stroke="currentColor" strokeWidth="2.5" markerEnd="url(#arrow)" />
          <circle cx="260" cy="110" r="30" className="fill-amber-200 stroke-amber-600" strokeWidth="2" />
          <text x="260" y="115" textAnchor="middle" fontSize="12" fontWeight="bold" fill="currentColor">Primary</text>
          <line x1="290" y1="110" x2="390" y2="110" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="420" cy="110" r="30" className="fill-rose-200 stroke-rose-600" strokeWidth="2" />
          <text x="420" y="115" textAnchor="middle" fontSize="12" fontWeight="bold" fill="currentColor">Apex</text>
        </g>
      );

    case 'earth-layers':
      return (
        <g>
          <circle cx="300" cy="110" r="90" className="fill-amber-100 dark:fill-amber-950 stroke-amber-600" strokeWidth="3" />
          <circle cx="300" cy="110" r="60" className="fill-orange-200 dark:fill-orange-900 stroke-orange-600" strokeWidth="2" />
          <circle cx="300" cy="110" r="30" className="fill-red-300 dark:fill-red-900 stroke-red-600" strokeWidth="2" />
          <text x="300" y="115" textAnchor="middle" fontSize="12" fontWeight="bold" fill="currentColor">Core</text>
          <text x="300" y="65" textAnchor="middle" fontSize="11" fontWeight="600" fill="currentColor">Mantle</text>
          <text x="300" y="25" textAnchor="middle" fontSize="11" fontWeight="600" fill="currentColor">Crust</text>
        </g>
      );

    default:
      return (
        <g>
          <rect x="80" y="70" width="440" height="80" rx="12" className="fill-pink-100/80 dark:fill-pink-950/80 stroke-pink-400" strokeWidth="2" />
          <text x="300" y="115" textAnchor="middle" fontSize="16" fontWeight="bold" fill="currentColor">
            Grade 7 Core Subject Model
          </text>
        </g>
      );
  }
}
