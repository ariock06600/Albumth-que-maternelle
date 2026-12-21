import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Star } from 'lucide-react';

const STAR_COORDS = [
  { n: 1, x: 90, y: 245 },
  { n: 2, x: 165, y: 145 },
  { n: 3, x: 255, y: 215 },
  { n: 4, x: 335, y: 98 },
  { n: 5, x: 425, y: 195 },
  { n: 6, x: 505, y: 112 },
  { n: 7, x: 575, y: 235 },
  { n: 8, x: 645, y: 140 },
  { n: 9, x: 705, y: 225 },
  { n: 10, x: 735, y: 98 },
];

export function SpaceConstellationOrderGame({
  title = 'Relie les étoiles de 1 à 10',
}: {
  title?: string;
}) {
  const [nextNum, setNextNum] = useState(1);
  const [shakeNum, setShakeNum] = useState<number | null>(null);
  const done = nextNum > 10;

  const handleStarClick = (n: number) => {
    if (done) return;
    if (n === nextNum) {
      setNextNum((v) => v + 1);
      setShakeNum(null);
    } else {
      setShakeNum(n);
      setTimeout(() => setShakeNum(null), 500);
    }
  };

  const reset = () => {
    setNextNum(1);
    setShakeNum(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-display font-extrabold text-[#2B2520]">{title}</h3>
        <span className="text-sm font-bold text-[#2563EB]">
          {done ? 'Constellation allumée !' : `Touche l’étoile n° ${nextNum}`}
        </span>
      </div>

      <div className="w-full aspect-[16/7] rounded-2xl overflow-hidden border-2 border-[#E6D5B8] bg-[#242F5F]">
        <svg viewBox="0 0 800 320" className="w-full h-full block">
          <defs>
            <linearGradient id="constSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E2753" />
              <stop offset="100%" stopColor="#3B498B" />
            </linearGradient>
          </defs>
          <rect width="800" height="320" fill="url(#constSky)" />

          {/* Connecting lines between found stars */}
          {STAR_COORDS.slice(0, Math.max(0, nextNum - 2)).map((s, i) => {
            const next = STAR_COORDS[i + 1];
            return (
              <line
                key={s.n}
                x1={s.x}
                y1={s.y}
                x2={next.x}
                y2={next.y}
                stroke="#FDE68A"
                strokeWidth="5"
                strokeLinecap="round"
                opacity="0.9"
              />
            );
          })}

          {STAR_COORDS.map((s) => {
            const lit = s.n < nextNum;
            const isTarget = s.n === nextNum;
            const isWrong = shakeNum === s.n;
            return (
              <g
                key={s.n}
                transform={`translate(${s.x}, ${s.y})`}
                onClick={() => handleStarClick(s.n)}
                className="cursor-pointer"
              >
                {lit && <circle r="34" fill="#FDE68A" opacity="0.28" />}
                {isTarget && (
                  <circle r="30" fill="none" stroke="#60A5FA" strokeWidth="3" strokeDasharray="6 5" />
                )}
                <circle
                  r="22"
                  fill={lit ? '#F5B82E' : isWrong ? '#EF4444' : '#F8FAFC'}
                  stroke={lit ? '#FFFFFF' : isWrong ? '#991B1B' : '#93C5FD'}
                  strokeWidth="3.5"
                />
                <text
                  y="6"
                  textAnchor="middle"
                  fill={lit ? '#422006' : isWrong ? '#FFFFFF' : '#1E3A8A'}
                  fontSize="18"
                  fontWeight="800"
                >
                  {s.n}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {done ? (
        <div className="p-5 rounded-2xl bg-[#DCFCE7] border-2 border-[#16A34A] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-[#166534]">
            <CheckCircle2 className="w-8 h-8 shrink-0" />
            <div>
              <div className="font-display font-extrabold text-lg">Magnifique constellation !</div>
              <div className="text-sm font-medium">Tu sais compter de 1 jusqu’à 10 dans le bon ordre.</div>
            </div>
          </div>
          <button
            type="button"
            onClick={reset}
            className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#16A34A] text-white font-display font-bold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" />
            Rejouer
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2 text-sm text-[#5A4D42]">
          <Star className="w-4 h-4 text-[#F5B82E]" />
          <span>Appuie sur les étoiles de 1 à 10 pour tracer la route lumineuse.</span>
        </div>
      )}
    </div>
  );
}
