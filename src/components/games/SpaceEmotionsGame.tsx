import React, { useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { SpaceBookSlug } from '../../types';
import {
  AlienFriend,
  AstronautHero,
  LittleRobot,
  SpaceBackdrop,
  SpaceMood,
} from '../illustrations/SpaceAssets';

interface EmotionRound {
  question: string;
  actor: 'astronaut' | 'robot' | 'alien';
  mood: SpaceMood;
  suitColor?: string;
  correct: string;
  options: string[];
  hint: string;
}

const EMOTION_QUESTIONS: Record<SpaceBookSlug, EmotionRound[]> = {
  emotions: [
    {
      question: 'Sur Soleil-d’Or, comment se sent Milo ?',
      actor: 'astronaut',
      mood: 'happy',
      suitColor: '#2563EB',
      correct: 'Joyeux',
      options: ['Joyeux', 'Fâché', 'Effrayé'],
      hint: 'Milo a le cœur léger et un grand sourire.',
    },
    {
      question: 'Sur Pluie-Bleue, Milo a une petite larme. Il est…',
      actor: 'astronaut',
      mood: 'sad',
      suitColor: '#2563EB',
      correct: 'Triste',
      options: ['Fier', 'Triste', 'Calme'],
      hint: 'Il a besoin d’un câlin et d’être écouté.',
    },
    {
      question: 'Sur Volcan-Rouge, les sourcils de Milo se froncent. Il est…',
      actor: 'astronaut',
      mood: 'angry',
      suitColor: '#2563EB',
      correct: 'En colère',
      options: ['Calme', 'En colère', 'Joyeux'],
      hint: 'Il souffle doucement pour faire passer l’orage.',
    },
  ],
  mots: [
    {
      question: 'Léa a reçu une comète qui pique. Comment se sent-elle ?',
      actor: 'astronaut',
      mood: 'sad',
      suitColor: '#DB2777',
      correct: 'Blessée / Triste',
      options: ['Blessée / Triste', 'Joyeuse', 'Fière'],
      hint: 'Les mots méchants font de la peine.',
    },
    {
      question: 'Sacha crie très fort pendant la dispute. Il est…',
      actor: 'astronaut',
      mood: 'angry',
      suitColor: '#D97706',
      correct: 'Fâché',
      options: ['Calme', 'Fâché', 'Rassuré'],
      hint: 'Il pourra souffler et s’excuser ensuite.',
    },
    {
      question: 'Après les excuses, comment se sentent Léa et Sacha ?',
      actor: 'astronaut',
      mood: 'happy',
      suitColor: '#DB2777',
      correct: 'Soulagés et heureux',
      options: ['Tristes', 'Soulagés et heureux', 'En colère'],
      hint: 'Les mots doux ont réparé leur amitié !',
    },
  ],
  robot: [
    {
      question: 'Bip-Bop est caché tout seul derrière le rocher. Il est…',
      actor: 'robot',
      mood: 'sad',
      correct: 'Triste et seul',
      options: ['Triste et seul', 'Fier', 'Très joyeux'],
      hint: 'Ses petits yeux LED sont bleus et tout baissés.',
    },
    {
      question: 'Noam lui demande « Viens jouer avec nous ! ». Bip-Bop est…',
      actor: 'robot',
      mood: 'happy',
      correct: 'Content et inclus',
      options: ['Effrayé', 'Content et inclus', 'Fâché'],
      hint: 'Son cœur brille de nouveau sur son écran.',
    },
    {
      question: 'Quand tout le monde joue calmement ensemble, Bip-Bop est…',
      actor: 'robot',
      mood: 'calm',
      correct: 'Apaisé',
      options: ['Apaisé', 'En colère', 'Oublié'],
      hint: 'C’est si doux d’avoir des amis.',
    },
  ],
  planete: [
    {
      question: 'Personne ne veut jouer avec le petit Rond. Comment se sent-il ?',
      actor: 'alien',
      mood: 'sad',
      correct: 'Triste',
      options: ['Triste', 'Fier', 'Excité'],
      hint: 'On a tous besoin d’être accepté comme on est.',
    },
    {
      question: 'Quand Ronds, Triangles et Étoiles dansent ensemble, ils sont…',
      actor: 'alien',
      mood: 'happy',
      correct: 'Joyeux',
      options: ['Fâchés', 'Joyeux', 'Seuls'],
      hint: 'L’arc-en-ciel brille de toutes ses couleurs !',
    },
    {
      question: 'Nina écoute chaque talent avec sourire. Elle est…',
      actor: 'astronaut',
      mood: 'kind',
      suitColor: '#7C3AED',
      correct: 'Bienveillante',
      options: ['Méchante', 'Bienveillante', 'Pressée'],
      hint: 'Elle montre que nos différences sont une richesse.',
    },
  ],
  amitie: [
    {
      question: 'Max est parti sans attendre son équipier. Le héros se sent…',
      actor: 'astronaut',
      mood: 'sad',
      suitColor: '#0F766E',
      correct: 'Déçu et triste',
      options: ['Déçu et triste', 'Fier', 'Amusé'],
      hint: 'Un ami ne laisse pas quelqu’un tout seul derrière.',
    },
    {
      question: 'Maya tend la main et partage sa gourde. Le héros est…',
      actor: 'astronaut',
      mood: 'happy',
      suitColor: '#0F766E',
      correct: 'Rassuré et heureux',
      options: ['Inquiet', 'Rassuré et heureux', 'Fâché'],
      hint: 'Voilà ce qu’est une vraie amie !',
    },
    {
      question: 'Ensemble, ils réussissent toute la mission ! Ils sont…',
      actor: 'astronaut',
      mood: 'proud',
      suitColor: '#16A34A',
      correct: 'Fiers',
      options: ['Tristes', 'Fiers', 'Effrayés'],
      hint: 'À deux, tout devient possible.',
    },
  ],
  dire_non: [
    {
      question: 'Au début, Inès n’ose pas dire non. Elle est…',
      actor: 'astronaut',
      mood: 'scared',
      suitColor: '#DC2626',
      correct: 'Hésitante / Inquiète',
      options: ['Hésitante / Inquiète', 'Très fière', 'Calme'],
      hint: 'Sa petite voix tremble encore un peu.',
    },
    {
      question: 'Après avoir dit « NON ! », comment se sent Inès ?',
      actor: 'astronaut',
      mood: 'proud',
      suitColor: '#DC2626',
      correct: 'Courageuse et fière',
      options: ['Courageuse et fière', 'Coupable', 'Triste'],
      hint: 'Elle a su se protéger avec des mots justes.',
    },
    {
      question: 'Quand le calme revient dans le labo des bulles, Inès est…',
      actor: 'astronaut',
      mood: 'calm',
      suitColor: '#DC2626',
      correct: 'Calme et en sécurité',
      options: ['Fâchée', 'Calme et en sécurité', 'Inquiète'],
      hint: 'Elle peut de nouveau profiter des bulles.',
    },
  ],
  demander_aide: [
    {
      question: 'Avant d’appeler la commandante, le petit astronaute se sent…',
      actor: 'astronaut',
      mood: 'scared',
      suitColor: '#0EA5E9',
      correct: 'Inquiet',
      options: ['Inquiet', 'Joyeux', 'Fier'],
      hint: 'Un secret trop lourd fait peur.',
    },
    {
      question: 'La commandante l’écoute avec douceur. Il se sent…',
      actor: 'astronaut',
      mood: 'calm',
      suitColor: '#0EA5E9',
      correct: 'Soulagé',
      options: ['Soulagé', 'Fâché', 'Seul'],
      hint: 'Demander de l’aide apporte un grand soutien.',
    },
    {
      question: 'De retour dans les airs avec son équipe, il est…',
      actor: 'astronaut',
      mood: 'happy',
      suitColor: '#0EA5E9',
      correct: 'Heureux et confiant',
      options: ['Triste', 'Heureux et confiant', 'Inquiet'],
      hint: 'Il sait qu’il n’est jamais tout seul.',
    },
  ],
  personne_seul: [
    {
      question: 'Lumi est tout seul au bout du banc. Que ressent-il ?',
      actor: 'astronaut',
      mood: 'sad',
      suitColor: '#0EA5E9',
      correct: 'Triste et oublié',
      options: ['Triste et oublié', 'Fier', 'Rieur'],
      hint: 'Il aimerait tellement entrer dans la ronde.',
    },
    {
      question: 'Éva l’invite avec un grand sourire ! Lumi devient…',
      actor: 'astronaut',
      mood: 'happy',
      suitColor: '#0EA5E9',
      correct: 'Joyeux',
      options: ['Fâché', 'Joyeux', 'Inquiet'],
      hint: 'Ses yeux pétillent comme des étoiles.',
    },
    {
      question: 'Quand Lumi invite Bip-Bop à son tour, il est…',
      actor: 'astronaut',
      mood: 'kind',
      suitColor: '#0EA5E9',
      correct: 'Attentionné',
      options: ['Pressé', 'Attentionné', 'Moqueur'],
      hint: 'La gentillesse passe de cœur en cœur.',
    },
  ],
  gentillesse: [
    {
      question: 'Pendant un matin pressé où tout le monde bouscule, on se sent…',
      actor: 'astronaut',
      mood: 'angry',
      suitColor: '#EC4899',
      correct: 'Tendu / Énervé',
      options: ['Tendu / Énervé', 'Serein', 'Émerveillé'],
      hint: 'Il manque un peu de douceur dans la station.',
    },
    {
      question: 'Quand quelqu’un partage et réconforte, le cœur devient…',
      actor: 'astronaut',
      mood: 'happy',
      suitColor: '#EC4899',
      correct: 'Chaud et joyeux',
      options: ['Froid', 'Chaud et joyeux', 'Triste'],
      hint: 'Chaque geste doux ajoute une couleur.',
    },
    {
      question: 'La station pleine de gentillesse rend toute l’équipe…',
      actor: 'astronaut',
      mood: 'proud',
      suitColor: '#10B981',
      correct: 'Unie et heureuse',
      options: ['Unie et heureuse', 'Inquiète', 'Fâchée'],
      hint: 'C’est la station des cœurs ouverts !',
    },
  ],
  regles: [
    {
      question: 'Quand c’est le bazar et que personne n’écoute, comment se sent-on ?',
      actor: 'astronaut',
      mood: 'scared',
      suitColor: '#4338CA',
      correct: 'Perdu et inquiet',
      options: ['Perdu et inquiet', 'Calme', 'Fier'],
      hint: 'On a du mal à s’entendre et à jouer.',
    },
    {
      question: 'Quand chacun écoute à tour de rôle, l’équipe est…',
      actor: 'astronaut',
      mood: 'calm',
      suitColor: '#4338CA',
      correct: 'Respectée et calme',
      options: ['Respectée et calme', 'Bousculée', 'Triste'],
      hint: 'Chacun a sa place pour parler.',
    },
    {
      question: 'Après avoir signé les règles d’or ensemble, tous sont…',
      actor: 'astronaut',
      mood: 'happy',
      suitColor: '#4338CA',
      correct: 'Fiers et heureux',
      options: ['Fiers et heureux', 'Fâchés', 'Seuls'],
      hint: 'Vive les champions du vivre-ensemble !',
    },
  ],
};

export function SpaceEmotionsGame({ slug }: { slug: SpaceBookSlug }) {
  const rounds = EMOTION_QUESTIONS[slug];
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const q = rounds[idx];
  const isRight = picked === q.correct;

  const handleNext = () => {
    if (idx + 1 < rounds.length) {
      setIdx((n) => n + 1);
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
          Bravo champion des émotions !
        </h3>
        <p className="text-base text-[#5A4D42]">
          Tu sais reconnaître ce que ressentent tes amis dans toute la galaxie.
        </p>
        <button
          type="button"
          onClick={() => {
            setIdx(0);
            setPicked(null);
            setDone(false);
          }}
          className="min-h-[50px] px-6 py-3 rounded-2xl bg-[#DB2777] text-white font-display font-bold inline-flex items-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-5 h-5" />
          Rejouer
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-sm font-bold text-[#6B5A4E]">
        <span>Émotion {idx + 1} sur {rounds.length}</span>
        <span>Observe bien le visage</span>
      </div>

      <div className="w-full aspect-[5/2] rounded-2xl overflow-hidden border-2 border-[#E6D5B8]">
        <svg viewBox="0 0 800 320" className="w-full h-full block">
          <SpaceBackdrop variant={q.actor === 'robot' ? 'lunar_base' : q.actor === 'alien' ? 'colorful_planet' : 'station_window'} />
          {q.actor === 'robot' ? (
            <g transform="translate(345, 138)">
              <LittleRobot mood={q.mood === 'sad' ? 'sad' : q.mood === 'calm' ? 'calm' : 'happy'} scale={1.1} />
            </g>
          ) : q.actor === 'alien' ? (
            <g transform="translate(342, 165)">
              <AlienFriend shape="round" color="#F472B6" mood={q.mood === 'sad' ? 'sad' : 'happy'} scale={1.15} />
            </g>
          ) : (
            <g transform="translate(335, 108)">
              <AstronautHero mood={q.mood} suitColor={q.suitColor ?? '#2563EB'} scale={1.08} />
            </g>
          )}
        </svg>
      </div>

      <h3 className="text-xl font-display font-extrabold text-[#2B2520]">
        {q.question}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {q.options.map((opt) => {
          const active = picked === opt;
          const style = active
            ? opt === q.correct
              ? 'bg-[#DCFCE7] border-[#16A34A] text-[#166534]'
              : 'bg-[#FEE2E2] border-[#DC2626] text-[#991B1B]'
            : 'bg-[#FFFDF9] border-[#E6D5B8] text-[#2B2520] hover:bg-[#F5EFE3]';
          return (
            <button
              key={opt}
              type="button"
              onClick={() => setPicked(opt)}
              className={`min-h-[56px] px-4 py-3 rounded-2xl border-2 font-display font-bold text-base cursor-pointer transition-all ${style}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked && (
        <div
          className={`p-4 rounded-2xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            isRight
              ? 'bg-[#DCFCE7] border-[#16A34A] text-[#166534]'
              : 'bg-[#FEF3C7] border-[#D97706] text-[#92400E]'
          }`}
        >
          <p className="font-bold text-sm sm:text-base">
            {isRight ? `Bravo ! ${q.hint}` : `Essaie encore ! Indice : ${q.hint}`}
          </p>
          {isRight && (
            <button
              type="button"
              onClick={handleNext}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-[#16A34A] text-white font-display font-bold whitespace-nowrap cursor-pointer"
            >
              {idx + 1 < rounds.length ? 'Suivant' : 'Terminer'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
