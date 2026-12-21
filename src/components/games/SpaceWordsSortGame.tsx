import React, { useState } from 'react';
import { CheckCircle2, Heart, RotateCcw, Sparkles } from 'lucide-react';

interface WordCard {
  label: string;
  kind: 'sweet' | 'hurt';
}

const CARDS: WordCard[] = [
  { label: '« Merci ! »', kind: 'sweet' },
  { label: '« T’es nul ! »', kind: 'hurt' },
  { label: '« Pardon, on répare ? »', kind: 'sweet' },
  { label: '« Va-t’en ! »', kind: 'hurt' },
  { label: '« Viens jouer avec nous ! »', kind: 'sweet' },
  { label: '« Bravo pour ton idée ! »', kind: 'sweet' },
];

export function SpaceWordsSortGame({
  title = 'Trie les mots doux et les mots qui piquent',
}: {
  title?: string;
}) {
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [sweetList, setSweetList] = useState<string[]>([]);
  const [hurtList, setHurtList] = useState<string[]>([]);

  const done = idx >= CARDS.length;
  const current = !done ? CARDS[idx] : null;

  const choose = (bucket: 'sweet' | 'hurt') => {
    if (!current) return;
    if (bucket === current.kind) {
      if (bucket === 'sweet') setSweetList((prev) => [...prev, current.label]);
      else setHurtList((prev) => [...prev, current.label]);
      setFeedback({
        ok: true,
        text:
          bucket === 'sweet'
            ? 'Oui ! Ce mot réchauffe le cœur.'
            : 'Bien vu ! Ce mot pique et il faut l’éviter.',
      });
      setTimeout(() => {
        setIdx((i) => i + 1);
        setFeedback(null);
      }, 650);
    } else {
      setFeedback({
        ok: false,
        text: 'Réfléchis : est-ce que ce mot fait du bien ou de la peine ?',
      });
    }
  };

  const reset = () => {
    setIdx(0);
    setFeedback(null);
    setSweetList([]);
    setHurtList([]);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-display font-extrabold text-[#2B2520]">{title}</h3>
        <span className="text-sm font-bold text-[#6B5A4E]">
          {Math.min(idx + 1, CARDS.length)} / {CARDS.length}
        </span>
      </div>

      {!done && current ? (
        <div className="space-y-5">
          <div className="rounded-3xl bg-[#2B3568] border-4 border-[#93C5FD] p-8 text-center text-white space-y-2">
            <div className="text-xs font-bold uppercase tracking-wide text-[#FDE68A]">
              Comète de mot
            </div>
            <div className="text-2xl sm:text-3xl font-display font-extrabold">
              {current.label}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => choose('sweet')}
              className="min-h-[68px] px-5 py-4 rounded-2xl bg-[#DCFCE7] border-2 border-[#16A34A] text-[#166534] font-display font-extrabold text-lg flex items-center justify-center gap-2 cursor-pointer hover:opacity-95 active:scale-[0.98]"
            >
              <Heart className="w-5 h-5" />
              Mot qui fait du bien
            </button>

            <button
              type="button"
              onClick={() => choose('hurt')}
              className="min-h-[68px] px-5 py-4 rounded-2xl bg-[#FEE2E2] border-2 border-[#DC2626] text-[#991B1B] font-display font-extrabold text-lg flex items-center justify-center gap-2 cursor-pointer hover:opacity-95 active:scale-[0.98]"
            >
              <Sparkles className="w-5 h-5" />
              Mot qui pique
            </button>
          </div>
        </div>
      ) : (
        <div className="p-6 rounded-2xl bg-[#DCFCE7] border-2 border-[#16A34A] text-center space-y-4">
          <CheckCircle2 className="w-10 h-10 text-[#16A34A] mx-auto" />
          <h4 className="text-2xl font-display font-extrabold text-[#166534]">
            Bravo ! Tu connais le pouvoir des mots !
          </h4>
          <button
            type="button"
            onClick={reset}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#16A34A] text-white font-display font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Rejouer
          </button>
        </div>
      )}

      {feedback && (
        <div
          className={`p-3.5 rounded-2xl text-center font-bold ${
            feedback.ok ? 'bg-[#DCFCE7] text-[#166534]' : 'bg-[#FEF3C7] text-[#92400E]'
          }`}
        >
          {feedback.text}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <div className="p-4 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0]">
          <div className="font-bold text-[#166534] mb-2">Mots doux ({sweetList.length})</div>
          <div className="flex flex-wrap gap-1.5">
            {sweetList.map((w) => (
              <span key={w} className="px-2.5 py-1 rounded-lg bg-white text-[#166534] font-semibold">
                {w}
              </span>
            ))}
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-[#FEF2F2] border border-[#FECACA]">
          <div className="font-bold text-[#991B1B] mb-2">Mots à éviter ({hurtList.length})</div>
          <div className="flex flex-wrap gap-1.5">
            {hurtList.map((w) => (
              <span key={w} className="px-2.5 py-1 rounded-lg bg-white text-[#991B1B] font-semibold">
                {w}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
