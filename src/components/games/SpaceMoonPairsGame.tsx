import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import {
  EmotionStar,
  KindHeart,
  LittleRobot,
  RocketShip,
} from '../illustrations/SpaceAssets';

type SymbolKey = 'robot' | 'rocket' | 'star' | 'heart';

interface Card {
  uid: number;
  symbol: SymbolKey;
}

const SYMBOLS: SymbolKey[] = ['robot', 'rocket', 'star', 'heart'];

function buildDeck(): Card[] {
  const raw: Card[] = [];
  let uid = 0;
  for (const symbol of SYMBOLS) {
    raw.push({ uid: uid++, symbol });
    raw.push({ uid: uid++, symbol });
  }
  for (let i = raw.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [raw[i], raw[j]] = [raw[j], raw[i]];
  }
  return raw;
}

function CardIcon({ symbol }: { symbol: SymbolKey }) {
  return (
    <svg viewBox="0 0 120 120" className="w-16 h-16">
      {symbol === 'robot' && (
        <g transform="translate(22, 16) scale(0.68)">
          <LittleRobot mood="happy" />
        </g>
      )}
      {symbol === 'rocket' && (
        <g transform="translate(20, 6) scale(0.68)">
          <RocketShip />
        </g>
      )}
      {symbol === 'star' && (
        <g transform="translate(60, 60) scale(1.25)">
          <EmotionStar color="#F5B82E" />
        </g>
      )}
      {symbol === 'heart' && (
        <g transform="translate(60, 62) scale(1.5)">
          <KindHeart color="#EC4899" />
        </g>
      )}
    </svg>
  );
}

export function SpaceMoonPairsGame({
  title = 'Paires de la base lunaire',
}: {
  title?: string;
}) {
  const [seed, setSeed] = useState(0);
  const deck = useMemo(() => buildDeck(), [seed]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<SymbolKey[]>([]);
  const [locked, setLocked] = useState(false);

  const done = matched.length === SYMBOLS.length;

  const handleFlip = (uid: number) => {
    if (locked || done || flipped.includes(uid)) return;
    const card = deck.find((c) => c.uid === uid);
    if (!card || matched.includes(card.symbol)) return;

    const next = [...flipped, uid];
    setFlipped(next);

    if (next.length === 2) {
      const a = deck.find((c) => c.uid === next[0]);
      const b = deck.find((c) => c.uid === next[1]);
      if (a && b && a.symbol === b.symbol) {
        setMatched((m) => [...m, a.symbol]);
        setFlipped([]);
      } else {
        setLocked(true);
        setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 750);
      }
    }
  };

  const reset = () => {
    setFlipped([]);
    setMatched([]);
    setLocked(false);
    setSeed((s) => s + 1);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-display font-extrabold text-[#2B2520]">{title}</h3>
        <span className="text-sm font-bold text-[#0284C7]">
          Paires trouvées : {matched.length} / {SYMBOLS.length}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        {deck.map((card) => {
          const isShown = flipped.includes(card.uid) || matched.includes(card.symbol);
          const isMatched = matched.includes(card.symbol);
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleFlip(card.uid)}
              className={`min-h-[116px] rounded-2xl border-3 flex items-center justify-center transition-all cursor-pointer ${
                isMatched
                  ? 'bg-[#DCFCE7] border-[#16A34A]'
                  : isShown
                    ? 'bg-[#FFFDF9] border-[#0284C7]'
                    : 'bg-[#2B3568] border-[#60A5FA] hover:bg-[#374484]'
              }`}
              aria-label={isShown ? card.symbol : 'Carte cachée'}
            >
              {isShown ? (
                <CardIcon symbol={card.symbol} />
              ) : (
                <span className="text-3xl font-display font-extrabold text-[#FDE68A]">
                  ?
                </span>
              )}
            </button>
          );
        })}
      </div>

      {done && (
        <div className="p-5 rounded-2xl bg-[#DCFCE7] border-2 border-[#16A34A] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-[#166534]">
            <CheckCircle2 className="w-8 h-8 shrink-0" />
            <div>
              <div className="font-display font-extrabold text-lg">Toutes les paires sont réunies !</div>
              <div className="text-sm font-medium">Personne n’est laissé de côté.</div>
            </div>
          </div>
          <button
            type="button"
            onClick={reset}
            className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#16A34A] text-white font-display font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Rejouer
          </button>
        </div>
      )}
    </div>
  );
}
