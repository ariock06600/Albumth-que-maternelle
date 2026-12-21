import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, ShieldCheck } from 'lucide-react';

interface ShieldRound {
  situation: string;
  options: { text: string; isShield: boolean; feedback: string }[];
}

const ROUNDS: ShieldRound[] = [
  {
    situation: 'Quelqu’un te prend ton carnet spatial sans demander.',
    options: [
      {
        text: '« NON, rends-moi mon carnet s’il te plaît. »',
        isShield: true,
        feedback: 'Bravo ! Tu poses une limite claire et respectueuse.',
      },
      {
        text: '« Tu es vraiment méchant ! »',
        isShield: false,
        feedback: 'Insulter risque de déclencher une dispute.',
      },
    ],
  },
  {
    situation: 'Un camarade veut te chatouiller mais tu n’en as pas envie.',
    options: [
      {
        text: '« Stop ! Je ne veux pas jouer à ça. »',
        isShield: true,
        feedback: 'Parfait ! Ton corps t’appartient et ton NON doit être respecté.',
      },
      {
        text: 'Ne rien dire même si tu es mal à l’aise',
        isShield: false,
        feedback: 'Ose dire NON : tu as le droit de refuser.',
      },
    ],
  },
  {
    situation: 'Le camarade continue malgré ton premier « NON ».',
    options: [
      {
        text: 'Je vais voir un adulte de confiance tout de suite.',
        isShield: true,
        feedback: 'Super réflexe ! Les adultes sont là pour te protéger.',
      },
      {
        text: 'Je pousse très fort.',
        isShield: false,
        feedback: 'On utilise ses mots et l’aide d’un adulte plutôt que la force.',
      },
    ],
  },
];

export function SpaceShieldPowerGame() {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  const round = ROUNDS[idx];
  const chosen = selected !== null ? round.options[selected] : null;

  const next = () => {
    if (idx + 1 < ROUNDS.length) {
      setIdx((i) => i + 1);
      setSelected(null);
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
          Bouclier de mots activé !
        </h3>
        <p className="text-base text-[#5A4D42]">
          Tu sais dire NON calmement, clairement et demander de l’aide si besoin.
        </p>
        <button
          type="button"
          onClick={() => {
            setIdx(0);
            setSelected(null);
            setDone(false);
          }}
          className="min-h-[50px] px-6 py-3 rounded-2xl bg-[#DC2626] text-white font-display font-bold inline-flex items-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-5 h-5" />
          Rejouer
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-display font-extrabold text-[#2B2520]">
          Choisis le bon bouclier de mots
        </h3>
        <span className="text-sm font-bold text-[#DC2626]">
          Bouclier {idx + 1} sur {ROUNDS.length}
        </span>
      </div>

      <div className="p-6 rounded-3xl bg-[#2B3568] border-4 border-[#FCD34D] text-white flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-[#F5B82E] text-[#422006] flex items-center justify-center shrink-0">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <p className="text-lg sm:text-xl font-display font-bold leading-snug">
          {round.situation}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {round.options.map((opt, i) => {
          const active = selected === i;
          const style = active
            ? opt.isShield
              ? 'bg-[#DCFCE7] border-[#16A34A] text-[#166534]'
              : 'bg-[#FEE2E2] border-[#DC2626] text-[#991B1B]'
            : 'bg-[#FFFDF9] border-[#E6D5B8] text-[#2B2520] hover:bg-[#F5EFE3]';
          return (
            <button
              key={opt.text}
              type="button"
              onClick={() => setSelected(i)}
              className={`min-h-[60px] w-full px-5 py-3.5 rounded-2xl border-2 text-left font-display font-bold text-base cursor-pointer transition-all ${style}`}
            >
              {opt.text}
            </button>
          );
        })}
      </div>

      {chosen && (
        <div
          className={`p-4 rounded-2xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            chosen.isShield
              ? 'bg-[#DCFCE7] border-[#16A34A] text-[#166534]'
              : 'bg-[#FEF3C7] border-[#D97706] text-[#92400E]'
          }`}
        >
          <p className="font-bold">{chosen.feedback}</p>
          {chosen.isShield && (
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
