import React, { useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { AlienFriend } from '../illustrations/SpaceAssets';

type Shape = 'round' | 'star' | 'triangle';

interface PatternRound {
  sequence: Shape[];
  answer: Shape;
  label: Record<Shape, string>;
}

const SHAPE_COLORS: Record<Shape, string> = {
  round: '#F472B6',
  star: '#F5B82E',
  triangle: '#34D399',
};

const SHAPE_LABELS: Record<Shape, string> = {
  round: 'Rond',
  star: 'Étoile',
  triangle: 'Triangle',
};

const ROUNDS: PatternRound[] = [
  { sequence: ['round', 'star', 'round', 'star'], answer: 'round', label: SHAPE_LABELS },
  { sequence: ['triangle', 'triangle', 'star', 'triangle', 'triangle'], answer: 'star', label: SHAPE_LABELS },
  { sequence: ['round', 'triangle', 'star', 'round', 'triangle'], answer: 'star', label: SHAPE_LABELS },
];

function ShapeBadge({ shape }: { shape: Shape }) {
  return (
    <svg viewBox="0 0 110 124" className="w-16 h-18 sm:w-20 sm:h-22">
      <AlienFriend shape={shape} color={SHAPE_COLORS[shape]} />
    </svg>
  );
}

export function SpacePatternRocketGame() {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<Shape | null>(null);
  const [done, setDone] = useState(false);

  const round = ROUNDS[idx];
  const ok = picked === round.answer;

  const next = () => {
    if (idx + 1 < ROUNDS.length) {
      setIdx((i) => i + 1);
      setPicked(null);
    } else {
      setDone(true);
    }
  };

  if (done) {
    return (
      <div className="text-center py-8 space-y-5">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#DCFCE7] text-[#15803D] flex items-center justify-center">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h3 className="text-2xl font-display font-extrabold text-[#2B2520]">
          Arc-en-Étoiles est complet !
        </h3>
        <p className="text-base text-[#5A4D42]">
          Tu as retrouvé toutes les suites logiques avec nos amis différents.
        </p>
        <button
          type="button"
          onClick={() => {
            setIdx(0);
            setPicked(null);
            setDone(false);
          }}
          className="min-h-[50px] px-6 py-3 rounded-2xl bg-[#7C3AED] text-white font-display font-bold inline-flex items-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-5 h-5" />
          Rejouer
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-display font-extrabold text-[#2B2520]">
          Complète la suite des amis
        </h3>
        <span className="text-sm font-bold text-[#7C3AED]">
          Suite {idx + 1} sur {ROUNDS.length}
        </span>
      </div>

      <div className="p-4 sm:p-6 rounded-3xl bg-[#2B3568] border-4 border-[#C4B5FD] flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {round.sequence.map((s, i) => (
          <div key={i} className="bg-white/15 rounded-2xl p-1.5">
            <ShapeBadge shape={s} />
          </div>
        ))}
        <div className="w-16 h-20 sm:w-20 sm:h-24 rounded-2xl border-4 border-dashed border-[#FDE68A] flex items-center justify-center text-3xl font-display font-extrabold text-[#FDE68A]">
          {ok ? <ShapeBadge shape={round.answer} /> : '?'}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {(['round', 'triangle', 'star'] as Shape[]).map((s) => {
          const active = picked === s;
          const style = active
            ? s === round.answer
              ? 'bg-[#DCFCE7] border-[#16A34A]'
              : 'bg-[#FEE2E2] border-[#DC2626]'
            : 'bg-[#FFFDF9] border-[#E6D5B8] hover:bg-[#F5EFE3]';
          return (
            <button
              key={s}
              type="button"
              onClick={() => setPicked(s)}
              className={`min-h-[112px] p-3 rounded-2xl border-2 flex flex-col items-center justify-center gap-1 cursor-pointer transition-all ${style}`}
            >
              <ShapeBadge shape={s} />
              <span className="font-display font-bold text-sm text-[#2B2520]">
                {SHAPE_LABELS[s]}
              </span>
            </button>
          );
        })}
      </div>

      {picked && (
        <div
          className={`p-4 rounded-2xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            ok
              ? 'bg-[#DCFCE7] border-[#16A34A] text-[#166534]'
              : 'bg-[#FEF3C7] border-[#D97706] text-[#92400E]'
          }`}
        >
          <p className="font-bold">
            {ok
              ? `Bravo ! C’est bien ${SHAPE_LABELS[round.answer]} qui complète la suite !`
              : 'Regarde bien le rythme qui se répète et essaie encore.'}
          </p>
          {ok && (
            <button
              type="button"
              onClick={next}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-[#16A34A] text-white font-display font-bold whitespace-nowrap cursor-pointer"
            >
              {idx + 1 < ROUNDS.length ? 'Suivant' : 'Terminer'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
