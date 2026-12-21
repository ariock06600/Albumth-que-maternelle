import React, { useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { SupplyCrystal } from '../illustrations/SpaceAssets';

interface AddRound {
  a: number;
  b: number;
  label: string;
}

const ROUNDS: AddRound[] = [
  { a: 3, b: 2, label: 'Cristaux récoltés ensemble' },
  { a: 4, b: 3, label: 'Messages envoyés à la base' },
  { a: 5, b: 4, label: 'Provisions prêtes dans la fusée' },
];

export function SpaceSupplyAddGame({
  title = 'Additions spatiales jusqu’à 10',
}: {
  title?: string;
}) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  const round = ROUNDS[idx];
  const total = round.a + round.b;
  const options = [total - 1, total, total + 1];
  const ok = picked === total;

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
          Super équipier des nombres !
        </h3>
        <p className="text-base text-[#5A4D42]">
          Tu as réussi toutes les additions de la mission jusqu’à 10.
        </p>
        <button
          type="button"
          onClick={() => {
            setIdx(0);
            setPicked(null);
            setDone(false);
          }}
          className="min-h-[50px] px-6 py-3 rounded-2xl bg-[#15803D] text-white font-display font-bold inline-flex items-center gap-2 cursor-pointer"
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
        <h3 className="text-xl font-display font-extrabold text-[#2B2520]">{title}</h3>
        <span className="text-sm font-bold text-[#15803D]">
          Défi {idx + 1} sur {ROUNDS.length}
        </span>
      </div>

      <div className="p-5 sm:p-6 rounded-3xl bg-[#2B3568] border-4 border-[#6EE7B7] text-center space-y-4">
        <div className="text-sm font-bold text-[#A7F3D0]">{round.label}</div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <div className="p-3 rounded-2xl bg-white/15 flex items-center gap-1.5 flex-wrap justify-center">
            {Array.from({ length: round.a }).map((_, i) => (
              <svg key={i} viewBox="-24 -30 48 60" className="w-9 h-11">
                <SupplyCrystal color="#2DD4BF" />
              </svg>
            ))}
          </div>
          <span className="text-4xl font-display font-extrabold text-[#FDE68A]">+</span>
          <div className="p-3 rounded-2xl bg-white/15 flex items-center gap-1.5 flex-wrap justify-center">
            {Array.from({ length: round.b }).map((_, i) => (
              <svg key={i} viewBox="-24 -30 48 60" className="w-9 h-11">
                <SupplyCrystal color="#F5B82E" />
              </svg>
            ))}
          </div>
        </div>
        <div className="text-2xl font-display font-extrabold text-white">
          {round.a} + {round.b} = {ok ? total : '?'}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {options.map((val) => {
          const active = picked === val;
          const style = active
            ? val === total
              ? 'bg-[#DCFCE7] border-[#16A34A] text-[#166534]'
              : 'bg-[#FEE2E2] border-[#DC2626] text-[#991B1B]'
            : 'bg-[#FFFDF9] border-[#E6D5B8] text-[#2B2520] hover:bg-[#F5EFE3]';
          return (
            <button
              key={val}
              type="button"
              onClick={() => setPicked(val)}
              className={`min-h-[68px] rounded-2xl border-2 font-display font-extrabold text-3xl cursor-pointer transition-all ${style}`}
            >
              {val}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div
          className={`p-4 rounded-2xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            ok
              ? 'bg-[#DCFCE7] border-[#16A34A] text-[#166534]'
              : 'bg-[#FEF3C7] border-[#D97706] text-[#92400E]'
          }`}
        >
          <p className="font-bold">
            {ok
              ? `Exact ! ${round.a} + ${round.b} = ${total}.`
              : 'Compte doucement tous les cristaux un par un et réessaie !'}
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
