import React, { useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { SpaceBookSlug } from '../../types';
import {
  AlienFriend,
  AstronautHero,
  CommanderAdult,
  LittleRobot,
  SpaceBackdrop,
} from '../illustrations/SpaceAssets';

interface ScenarioRound {
  prompt: string;
  choices: { label: string; isCorrect: boolean; feedback: string }[];
  visual: 'milo' | 'lea_sacha' | 'robot' | 'aliens' | 'friends' | 'ines' | 'commander' | 'bench' | 'kind' | 'rules';
}

const SCENARIO_DATA: Record<SpaceBookSlug, ScenarioRound[]> = {
  emotions: [
    {
      prompt: 'Milo a le cœur qui bat vite et les joues rouges après une moquerie. Que faire ?',
      visual: 'milo',
      choices: [
        { label: 'En parler à la commandante', isCorrect: true, feedback: 'Bravo ! Parler de ses émotions aide à se sentir protégé.' },
        { label: 'Tout garder en secret', isCorrect: false, feedback: 'Il ne faut pas rester tout seul avec une émotion lourde.' },
        { label: 'Crier sur tout le monde', isCorrect: false, feedback: 'Mieux vaut nommer son émotion avec des mots calmes.' },
      ],
    },
    {
      prompt: 'Sur la planète Soleil-d’Or, Milo a envie de sauter et sourire. Quelle émotion ressent-il ?',
      visual: 'milo',
      choices: [
        { label: 'La peur', isCorrect: false, feedback: 'La peur donne plutôt envie de se cacher ou de tenir une main.' },
        { label: 'La joie', isCorrect: true, feedback: 'Oui ! La joie donne le cœur léger et envie de danser.' },
        { label: 'La colère', isCorrect: false, feedback: 'La colère serre les poings et chauffe les joues.' },
      ],
    },
    {
      prompt: 'Quand un camarade est triste dans la station, que peux-tu dire ?',
      visual: 'commander',
      choices: [
        { label: '« Je t’écoute, tu veux de l’aide ? »', isCorrect: true, feedback: 'Super ! Une écoute douce réconforte tout de suite.' },
        { label: '« C’est pas grave, pars »', isCorrect: false, feedback: 'Toutes les émotions ont le droit d’être écoutées.' },
      ],
    },
  ],
  mots: [
    {
      prompt: 'Un bloc tombe à bord du vaisseau Éclair. Quel mot est doux ?',
      visual: 'lea_sacha',
      choices: [
        { label: '« Ce n’est rien, on répare ensemble ! »', isCorrect: true, feedback: 'Oui ! Ce mot fait du bien et répare l’amitié.' },
        { label: '« T’es nul ! »', isCorrect: false, feedback: 'Aïe, c’est une comète qui pique et qui fait mal.' },
      ],
    },
    {
      prompt: 'Sacha a crié un mot méchant. Comment peut-il réparer ?',
      visual: 'lea_sacha',
      choices: [
        { label: 'Dire « Pardon, je n’aurais pas dû »', isCorrect: true, feedback: 'Bravo ! Les excuses réchauffent le cœur.' },
        { label: 'Continuer à bouder', isCorrect: false, feedback: 'Bouder laisse le silence tout froid dans le vaisseau.' },
      ],
    },
    {
      prompt: 'Quelle phrase met des étoiles dans la voix ?',
      visual: 'lea_sacha',
      choices: [
        { label: '« Merci, tu es un super équipier ! »', isCorrect: true, feedback: 'Oui ! Les compliments donnent du courage.' },
        { label: '« Tu ne sais rien faire ! »', isCorrect: false, feedback: 'Non, cette phrase blesse le cœur.' },
      ],
    },
  ],
  robot: [
    {
      prompt: 'Bip-Bop est caché tout seul derrière un rocher lunaire. Que ressent-il ?',
      visual: 'robot',
      choices: [
        { label: 'Il est triste et se sent exclu', isCorrect: true, feedback: 'Exact ! Se mettre à la place de l’autre, c’est l’empathie.' },
        { label: 'Il est super content tout seul', isCorrect: false, feedback: 'Il aimerait vraiment être invité avec les autres.' },
      ],
    },
    {
      prompt: 'Noam décide d’agir avec empathie. Que fait-il ?',
      visual: 'robot',
      choices: [
        { label: 'Il va voir Bip-Bop pour l’inviter', isCorrect: true, feedback: 'Génial ! Tout le monde mérite une place dans le jeu.' },
        { label: 'Il part jouer sans le regarder', isCorrect: false, feedback: 'Cela laisserait Bip-Bop tout triste derrière le rocher.' },
      ],
    },
    {
      prompt: 'Comment parler aux autres enfants pour inclure Bip-Bop ?',
      visual: 'robot',
      choices: [
        { label: '« Et si on lui donnait un rôle génial ? »', isCorrect: true, feedback: 'Bravo ! Chacun a des talents précieux.' },
        { label: '« Les robots ne jouent pas »', isCorrect: false, feedback: 'On peut toujours adapter un jeu pour tous.' },
      ],
    },
  ],
  planete: [
    {
      prompt: 'Les Ronds, les Triangles et les Étoiles sont tous différents. Que faire ?',
      visual: 'aliens',
      choices: [
        { label: 'Jouer tous ensemble et s’amuser', isCorrect: true, feedback: 'Oui ! Nos différences rendent la planète joyeuse !' },
        { label: 'Séparer tout le monde par forme', isCorrect: false, feedback: 'Séparer les amis rend le festival tout gris.' },
      ],
    },
    {
      prompt: 'Un nouvel habitant parle autrement que toi. Comment réagir ?',
      visual: 'aliens',
      choices: [
        { label: 'L’écouter avec curiosité et sourire', isCorrect: true, feedback: 'Bravo ! Chacun a sa façon unique de s’exprimer.' },
        { label: 'Se moquer de sa voix', isCorrect: false, feedback: 'Se moquer fait de la peine et ferme la porte aux amis.' },
      ],
    },
    {
      prompt: 'Qu’est-ce qui rallume l’arc-en-ciel d’Arc-en-Étoiles ?',
      visual: 'aliens',
      choices: [
        { label: 'La force de chacun réunie ensemble', isCorrect: true, feedback: 'Super ! Différents mais unis, c’est magique.' },
        { label: 'Vouloir que tout le monde soit pareil', isCorrect: false, feedback: 'C’est justement la variété qui fait briller les couleurs.' },
      ],
    },
  ],
  amitie: [
    {
      prompt: 'Sur la planète Zéphyr, tu trébuches. Que fait un vrai ami comme Maya ?',
      visual: 'friends',
      choices: [
        { label: 'Elle s’arrête et tend la main', isCorrect: true, feedback: 'Oui ! Un vrai ami aide et veille sur toi.' },
        { label: 'Elle court loin devant en riant', isCorrect: false, feedback: 'Courir sans attendre n’est pas un geste d’amitié.' },
      ],
    },
    {
      prompt: 'Il ne reste qu’une gorgée dans la gourde spatiale. Que fait un vrai ami ?',
      visual: 'friends',
      choices: [
        { label: 'Il partage volontiers', isCorrect: true, feedback: 'Bravo ! Le partage est le trésor de l’amitié.' },
        { label: 'Il garde tout pour lui', isCorrect: false, feedback: 'Penser seulement à soi ne construit pas une belle équipe.' },
      ],
    },
    {
      prompt: 'Max veut se rattraper après avoir exclu son camarade. Que peut-il dire ?',
      visual: 'friends',
      choices: [
        { label: '« Pardon, on marche ensemble ? »', isCorrect: true, feedback: 'Super ! Reconnaître son erreur permet un nouveau départ.' },
        { label: '« C’est pas moi le problème »', isCorrect: false, feedback: 'Il vaut mieux écouter et s’excuser sincèrement.' },
      ],
    },
  ],
  dire_non: [
    {
      prompt: 'Un camarade éclate les bulles d’Inès malgré ses demandes. Que doit dire Inès ?',
      visual: 'ines',
      choices: [
        { label: '« NON ! Arrête, je n’aime pas ça ! »', isCorrect: true, feedback: 'Bravo ! Dire NON clairement pose une limite respectueuse.' },
        { label: 'Rien dire et pleurer dans un coin', isCorrect: false, feedback: 'Tu as toujours le droit de refuser un jeu qui t’embête.' },
      ],
    },
    {
      prompt: 'Si l’autre n’écoute pas le « NON », que faut-il faire ?',
      visual: 'ines',
      choices: [
        { label: 'Aller voir la scientifique ou un adulte', isCorrect: true, feedback: 'Exact ! Les adultes sont là pour faire respecter ton NON.' },
        { label: 'Pousser ou frapper fort', isCorrect: false, feedback: 'On se protège avec sa voix et l’aide d’un adulte.' },
      ],
    },
    {
      prompt: 'Quelle posture aide à dire un bon « NON » ?',
      visual: 'ines',
      choices: [
        { label: 'Voix ferme, dos droit, main en stop', isCorrect: true, feedback: 'Parfait ! C’est le vrai bouclier des mots clairs.' },
        { label: 'Chuchoter tout bas en baissant la tête', isCorrect: false, feedback: 'Redresse-toi : ta voix mérite d’être entendue.' },
      ],
    },
  ],
  demander_aide: [
    {
      prompt: 'Tu portes un secret qui te fait peur ou de la peine. Que faire ?',
      visual: 'commander',
      choices: [
        { label: 'Envoyer un message à la commandante', isCorrect: true, feedback: 'Bravo ! Demander de l’aide est un grand acte de courage.' },
        { label: 'Le garder caché pour toujours', isCorrect: false, feedback: 'Un secret lourd s’allège quand on en parle à un adulte.' },
      ],
    },
    {
      prompt: 'Qui sont les adultes de confiance dans la station ?',
      visual: 'commander',
      choices: [
        { label: 'La commandante, la scientifique, le robot protecteur', isCorrect: true, feedback: 'Oui ! Plusieurs personnes de confiance peuvent t’aider.' },
        { label: 'Personne, il faut se débrouiller seul', isCorrect: false, feedback: 'Tu n’as jamais à rester tout seul face à un problème.' },
      ],
    },
    {
      prompt: 'Si le premier adulte est occupé, que peux-tu faire ?',
      visual: 'commander',
      choices: [
        { label: 'Aller parler à un autre adulte de confiance', isCorrect: true, feedback: 'Super ! Il faut continuer jusqu’à être écouté.' },
        { label: 'Abandonner et ne plus rien dire', isCorrect: false, feedback: 'Ta sécurité compte trop pour abandonner.' },
      ],
    },
  ],
  personne_seul: [
    {
      prompt: 'Sur Orion, Lumi est assis tout seul au bout du banc. Que fait Éva ?',
      visual: 'bench',
      choices: [
        { label: '« Tu veux jouer avec nous, Lumi ? »', isCorrect: true, feedback: 'Bravo ! Un seul mot gentil change toute une journée.' },
        { label: 'Elle fait semblant de ne pas le voir', isCorrect: false, feedback: 'Regarder autour de soi aide à ne laisser personne seul.' },
      ],
    },
    {
      prompt: 'On fait deux équipes pour la mission des balles. Que faut-il vérifier ?',
      visual: 'bench',
      choices: [
        { label: 'Que personne n’est oublié', isCorrect: true, feedback: 'Génial ! Tout le monde a sa place dans l’équipe.' },
        { label: 'Choisir seulement ses deux copains', isCorrect: false, feedback: 'Inviter aussi les autres rend le jeu encore plus chouette.' },
      ],
    },
    {
      prompt: 'Quel geste chaleureux peut-on offrir au goûter spatial ?',
      visual: 'bench',
      choices: [
        { label: 'Faire une place à côté de soi', isCorrect: true, feedback: 'Oui ! Le goûter est meilleur quand on est ensemble.' },
        { label: 'Tourner le dos à son voisin', isCorrect: false, feedback: 'Ouvrir le cercle fait briller les yeux.' },
      ],
    },
  ],
  gentillesse: [
    {
      prompt: 'Un camarade fait tomber sa boîte de cristaux. Quel geste doux choisir ?',
      visual: 'kind',
      choices: [
        { label: 'Aider à tout ramasser avec le sourire', isCorrect: true, feedback: 'Oui ! Aider allume la première couleur de la station.' },
        { label: 'Passer à côté sans s’arrêter', isCorrect: false, feedback: 'Un petit coup de main fait tellement plaisir.' },
      ],
    },
    {
      prompt: 'Que se passe-t-il quand on offre un geste gentil ?',
      visual: 'kind',
      choices: [
        { label: 'L’autre a envie d’être gentil à son tour', isCorrect: true, feedback: 'Exact ! C’est une vraie pluie de gestes doux.' },
        { label: 'Rien ne change', isCorrect: false, feedback: 'La gentillesse illumine toute la station !' },
      ],
    },
    {
      prompt: 'Lequel de ces choix est un geste de gentillesse ?',
      visual: 'kind',
      choices: [
        { label: 'Réconforter un ami qui a de la peine', isCorrect: true, feedback: 'Bravo ! Réconforter réchauffe les cœurs.' },
        { label: 'Pousser pour passer premier', isCorrect: false, feedback: 'On peut attendre son tour calmement.' },
      ],
    },
  ],
  regles: [
    {
      prompt: 'Pourquoi la base Stella a-t-elle besoin de règles d’or ?',
      visual: 'rules',
      choices: [
        { label: 'Pour que chacun soit heureux et en sécurité', isCorrect: true, feedback: 'Oui ! Les règles protègent et apaisent tout l’équipage.' },
        { label: 'Pour empêcher les enfants de s’amuser', isCorrect: false, feedback: 'Au contraire, on joue beaucoup mieux quand on se respecte !' },
      ],
    },
    {
      prompt: 'Tout le monde parle en même temps. Quelle règle d’or appliquer ?',
      visual: 'rules',
      choices: [
        { label: 'Écouter chacun à tour de rôle', isCorrect: true, feedback: 'Parfait ! Ainsi personne n’est coupé.' },
        { label: 'Crier encore plus fort', isCorrect: false, feedback: 'Si tout le monde crie, plus personne ne s’entend.' },
      ],
    },
    {
      prompt: 'Dans le couloir spatial, comment se déplace-t-on en sécurité ?',
      visual: 'rules',
      choices: [
        { label: 'On marche calmement', isCorrect: true, feedback: 'Bravo ! C’est plus sûr pour toute la base Stella.' },
        { label: 'On court sans regarder devant', isCorrect: false, feedback: 'Courir risque de bousculer un camarade.' },
      ],
    },
  ],
};

function ScenarioIllustration({ kind }: { kind: ScenarioRound['visual'] }) {
  return (
    <svg viewBox="0 0 800 320" className="w-full h-full block">
      <SpaceBackdrop
        variant={
          kind === 'aliens'
            ? 'colorful_planet'
            : kind === 'robot' || kind === 'bench'
              ? 'lunar_base'
              : kind === 'ines'
                ? 'bubble_lab'
                : kind === 'friends'
                  ? 'star_meadow_planet'
                  : kind === 'commander' || kind === 'rules'
                    ? 'control_room'
                    : kind === 'lea_sacha'
                      ? 'spaceship_bridge'
                      : 'station_window'
        }
      />
      {kind === 'milo' && (
        <g transform="translate(340, 118)"><AstronautHero mood="calm" suitColor="#2563EB" /></g>
      )}
      {kind === 'lea_sacha' && (
        <>
          <g transform="translate(220, 120)"><AstronautHero mood="happy" suitColor="#DB2777" /></g>
          <g transform="translate(460, 120)"><AstronautHero mood="happy" suitColor="#D97706" facing="left" /></g>
        </>
      )}
      {kind === 'robot' && (
        <>
          <g transform="translate(240, 120)"><AstronautHero mood="kind" suitColor="#0284C7" /></g>
          <g transform="translate(450, 150)"><LittleRobot mood="happy" facing="left" /></g>
        </>
      )}
      {kind === 'aliens' && (
        <>
          <g transform="translate(190, 175)"><AlienFriend shape="round" color="#F472B6" /></g>
          <g transform="translate(350, 175)"><AlienFriend shape="triangle" color="#34D399" /></g>
          <g transform="translate(510, 168)"><AlienFriend shape="star" color="#F5B82E" /></g>
        </>
      )}
      {kind === 'friends' && (
        <>
          <g transform="translate(220, 120)"><AstronautHero mood="happy" suitColor="#0F766E" /></g>
          <g transform="translate(460, 120)"><AstronautHero mood="kind" suitColor="#16A34A" facing="left" /></g>
        </>
      )}
      {kind === 'ines' && (
        <g transform="translate(340, 118)"><AstronautHero mood="proud" suitColor="#DC2626" /></g>
      )}
      {kind === 'commander' && (
        <>
          <g transform="translate(230, 122)"><AstronautHero mood="talking" suitColor="#0EA5E9" /></g>
          <g transform="translate(455, 92)"><CommanderAdult facing="left" /></g>
        </>
      )}
      {kind === 'bench' && (
        <>
          <g transform="translate(220, 120)"><AstronautHero mood="kind" suitColor="#D97706" waving /></g>
          <g transform="translate(465, 120)"><AstronautHero mood="happy" suitColor="#0EA5E9" facing="left" /></g>
        </>
      )}
      {kind === 'kind' && (
        <>
          <g transform="translate(220, 120)"><AstronautHero mood="happy" suitColor="#EC4899" /></g>
          <g transform="translate(460, 120)"><AstronautHero mood="happy" suitColor="#10B981" facing="left" /></g>
        </>
      )}
      {kind === 'rules' && (
        <>
          <g transform="translate(215, 120)"><AstronautHero mood="proud" suitColor="#4338CA" /></g>
          <g transform="translate(460, 92)"><CommanderAdult facing="left" /></g>
        </>
      )}
    </svg>
  );
}

export function SpaceScenarioGame({ slug }: { slug: SpaceBookSlug }) {
  const rounds = SCENARIO_DATA[slug];
  const [roundIdx, setRoundIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);

  const current = rounds[roundIdx];
  const chosen = selected !== null ? current.choices[selected] : null;

  const handleNext = () => {
    if (roundIdx + 1 < rounds.length) {
      setRoundIdx((i) => i + 1);
      setSelected(null);
    } else {
      setCompleted(true);
    }
  };

  const handleReset = () => {
    setRoundIdx(0);
    setSelected(null);
    setCompleted(false);
  };

  if (completed) {
    return (
      <div className="text-center py-8 space-y-5">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#DCFCE7] text-[#15803D] flex items-center justify-center">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h3 className="text-2xl font-display font-extrabold text-[#2B2520]">
          Mission réussie !
        </h3>
        <p className="text-base text-[#5A4D42] max-w-md mx-auto">
          Tu as trouvé toutes les bonnes réponses pour bien vivre ensemble dans l’espace.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="min-h-[50px] px-6 py-3 rounded-2xl bg-[#2563EB] text-white font-display font-bold inline-flex items-center gap-2 cursor-pointer hover:opacity-95"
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
        <span>Situation {roundIdx + 1} sur {rounds.length}</span>
        <span>Choisis la meilleure idée</span>
      </div>

      <div className="w-full aspect-[5/2] rounded-2xl overflow-hidden border-2 border-[#E6D5B8]">
        <ScenarioIllustration kind={current.visual} />
      </div>

      <h3 className="text-xl font-display font-extrabold text-[#2B2520]">
        {current.prompt}
      </h3>

      <div className="grid grid-cols-1 gap-3">
        {current.choices.map((choice, idx) => {
          const isSelected = selected === idx;
          const style = isSelected
            ? choice.isCorrect
              ? 'bg-[#DCFCE7] border-[#16A34A] text-[#166534]'
              : 'bg-[#FEE2E2] border-[#DC2626] text-[#991B1B]'
            : 'bg-[#FFFDF9] border-[#E6D5B8] text-[#2B2520] hover:bg-[#F5EFE3]';
          return (
            <button
              key={choice.label}
              type="button"
              onClick={() => setSelected(idx)}
              className={`min-h-[56px] w-full px-5 py-3 rounded-2xl border-2 font-display font-bold text-left text-base transition-all cursor-pointer ${style}`}
            >
              {choice.label}
            </button>
          );
        })}
      </div>

      {chosen && (
        <div
          className={`p-4 rounded-2xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            chosen.isCorrect
              ? 'bg-[#DCFCE7] border-[#16A34A] text-[#166534]'
              : 'bg-[#FEF3C7] border-[#D97706] text-[#92400E]'
          }`}
        >
          <p className="font-bold text-sm sm:text-base">{chosen.feedback}</p>
          {chosen.isCorrect && (
            <button
              type="button"
              onClick={handleNext}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-[#16A34A] text-white font-display font-bold whitespace-nowrap cursor-pointer"
            >
              {roundIdx + 1 < rounds.length ? 'Suivant' : 'Terminer'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
