import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SpaceSceneKey } from '../../types';
import {
  AlienFriend,
  AstronautHero,
  ColorfulPlanet,
  CometWord,
  CommanderAdult,
  EmotionStar,
  KindHeart,
  LittleRobot,
  MoonRock,
  RocketShip,
  RulesBoard,
  ShieldAura,
  SpaceBackdrop,
  SpaceBackdropVariant,
  SpaceBall,
  SpaceBench,
  SpaceBlocks,
  SpaceBubble,
  SpaceGourd,
  SpaceMood,
  SpaceSpeechBubble,
  SupplyCrystal,
  WalkieTalkie,
} from './SpaceAssets';

interface SpaceInteractiveScenesProps {
  sceneKey: SpaceSceneKey;
  interacted: boolean;
  tapCount: number;
  onTrigger: () => void;
  TouchRing: React.ComponentType<{ cx: number; cy: number }>;
}

type CharacterKind =
  | 'milo'
  | 'lea'
  | 'sacha'
  | 'noam'
  | 'nina'
  | 'max'
  | 'maya'
  | 'ines'
  | 'eva'
  | 'lumi'
  | 'hero'
  | 'kid_pink'
  | 'kid_green'
  | 'robot'
  | 'commander'
  | 'scientist'
  | 'alien_round'
  | 'alien_star'
  | 'alien_tri';

type PropKind =
  | 'rocket'
  | 'star_gold'
  | 'star_blue'
  | 'star_red'
  | 'star_purple'
  | 'comet_hurt'
  | 'comet_kind'
  | 'ball'
  | 'heart'
  | 'rules_1'
  | 'rules_2'
  | 'rules_3'
  | 'rules_4'
  | 'rules_5'
  | 'walkie'
  | 'planet_gold'
  | 'planet_blue'
  | 'planet_red'
  | 'planet_violet'
  | 'crystal'
  | 'rock'
  | 'shield'
  | 'bench'
  | 'blocks_tower'
  | 'blocks_scattered'
  | 'gourd'
  | 'bubble';

interface ActorSpec {
  kind: CharacterKind;
  x: number;
  y: number;
  facing?: 'left' | 'right';
  mood?: SpaceMood;
  afterMood?: SpaceMood;
  waving?: boolean;
  holdingStar?: boolean;
  scale?: number;
}

interface PropSpec {
  kind: PropKind;
  x: number;
  y: number;
  scale?: number;
  label?: string;
}

interface SceneConfig {
  backdrop: SpaceBackdropVariant;
  planetColor?: string;
  tintOverlay?: string;
  actors: ActorSpec[];
  props?: PropSpec[];
  bubble?: string;
  bubbleTone?: 'warm' | 'kind' | 'bold';
  bubbleX?: number;
  bubbleY?: number;
  effect?: 'hearts' | 'stars' | 'sparkles' | 'glow' | 'none';
  touchX?: number;
  touchY?: number;
}

const CHAR_META: Record<
  Exclude<CharacterKind, 'robot' | 'commander' | 'scientist' | 'alien_round' | 'alien_star' | 'alien_tri'>,
  { suit: string; hair: string; skin: string }
> = {
  milo: { suit: '#2563EB', hair: '#4A3228', skin: '#FAD7B8' },
  lea: { suit: '#DB2777', hair: '#6B3F2A', skin: '#F5CBA7' },
  sacha: { suit: '#D97706', hair: '#3B2820', skin: '#E9B993' },
  noam: { suit: '#0284C7', hair: '#2C1E18', skin: '#C68C63' },
  nina: { suit: '#7C3AED', hair: '#522E1E', skin: '#FAD7B8' },
  max: { suit: '#EA580C', hair: '#7C5329', skin: '#F5CBA7' },
  maya: { suit: '#16A34A', hair: '#2C1E18', skin: '#D49A6A' },
  ines: { suit: '#DC2626', hair: '#3A2318', skin: '#F1C29B' },
  eva: { suit: '#D97706', hair: '#63412B', skin: '#FAD7B8' },
  lumi: { suit: '#0EA5E9', hair: '#334155', skin: '#F3D2B8' },
  hero: { suit: '#0F766E', hair: '#4A3228', skin: '#F5CBA7' },
  kid_pink: { suit: '#EC4899', hair: '#5B3A29', skin: '#FAD7B8' },
  kid_green: { suit: '#10B981', hair: '#2C1E18', skin: '#C68C63' },
};

function renderActor(actor: ActorSpec, interacted: boolean) {
  const mood = interacted && actor.afterMood ? actor.afterMood : actor.mood ?? 'happy';
  const facing = actor.facing ?? 'right';
  const scale = actor.scale ?? 1;

  if (actor.kind === 'robot') {
    const rMood =
      mood === 'sad'
        ? 'sad'
        : mood === 'scared'
          ? 'lonely'
          : mood === 'worried' || mood === 'angry'
            ? 'worried'
            : mood === 'shy'
              ? 'shy'
              : mood === 'talking'
                ? 'listening'
                : mood === 'calm'
                  ? 'calm'
                  : mood === 'proud'
                    ? 'proud'
                    : 'happy';
    return <LittleRobot mood={rMood} facing={facing} scale={scale} />;
  }
  if (actor.kind === 'commander') {
    const cMood = mood === 'calm' || mood === 'sad' || mood === 'worried' || mood === 'shy' ? 'listening' : 'kind';
    return <CommanderAdult facing={facing} coatColor="#0F766E" badgeColor="#F5B82E" mood={cMood} scale={scale} />;
  }
  if (actor.kind === 'scientist') {
    const cMood = mood === 'calm' || mood === 'sad' || mood === 'worried' || mood === 'shy' ? 'listening' : 'kind';
    return <CommanderAdult facing={facing} coatColor="#4338CA" badgeColor="#38BDF8" mood={cMood} scale={scale} />;
  }
  if (actor.kind === 'alien_round') {
    const aMood = mood === 'sad' ? 'sad' : mood === 'worried' || mood === 'scared' || mood === 'angry' ? 'worried' : 'happy';
    return <AlienFriend shape="round" color="#F472B6" mood={aMood} scale={scale} />;
  }
  if (actor.kind === 'alien_star') {
    const aMood = mood === 'sad' ? 'sad' : mood === 'worried' || mood === 'scared' || mood === 'angry' ? 'worried' : 'happy';
    return <AlienFriend shape="star" color="#F5B82E" mood={aMood} scale={scale} />;
  }
  if (actor.kind === 'alien_tri') {
    const aMood = mood === 'sad' ? 'sad' : mood === 'worried' || mood === 'scared' || mood === 'angry' ? 'worried' : 'happy';
    return <AlienFriend shape="triangle" color="#34D399" mood={aMood} scale={scale} />;
  }

  const meta = CHAR_META[actor.kind];
  return (
    <AstronautHero
      mood={mood}
      suitColor={meta.suit}
      hairColor={meta.hair}
      skinColor={meta.skin}
      facing={facing}
      waving={actor.waving || (interacted && (mood === 'happy' || mood === 'proud'))}
      holdingStar={actor.holdingStar}
      scale={scale}
    />
  );
}

function renderProp(prop: PropSpec, interacted: boolean) {
  const s = prop.scale ?? 1;
  switch (prop.kind) {
    case 'rocket':
      return <RocketShip scale={s} />;
    case 'star_gold':
      return <EmotionStar color="#F5B82E" scale={s} />;
    case 'star_blue':
      return <EmotionStar color="#38BDF8" scale={s} />;
    case 'star_red':
      return <EmotionStar color="#EF4444" scale={s} />;
    case 'star_purple':
      return <EmotionStar color="#A78BFA" scale={s} />;
    case 'comet_hurt':
      return <CometWord label={prop.label ?? 'Mots qui piquent'} tone="hurt" />;
    case 'comet_kind':
      return <CometWord label={prop.label ?? 'Merci !'} tone="kind" />;
    case 'ball':
      return <SpaceBall color="#38BDF8" scale={s} />;
    case 'heart':
      return <KindHeart color="#EC4899" scale={s} />;
    case 'rules_1':
      return <RulesBoard checked={interacted ? 2 : 1} />;
    case 'rules_2':
      return <RulesBoard checked={interacted ? 3 : 2} />;
    case 'rules_3':
      return <RulesBoard checked={interacted ? 4 : 3} />;
    case 'rules_4':
      return <RulesBoard checked={interacted ? 5 : 4} />;
    case 'rules_5':
      return <RulesBoard checked={5} />;
    case 'walkie':
      return <WalkieTalkie glowing={interacted} />;
    case 'planet_gold':
      return <ColorfulPlanet color="#F5B82E" stripeColor="#FEF3C7" radius={42 * s} />;
    case 'planet_blue':
      return <ColorfulPlanet color="#3B82F6" stripeColor="#BAE6FD" radius={42 * s} />;
    case 'planet_red':
      return <ColorfulPlanet color="#EF4444" stripeColor="#FDBA74" radius={42 * s} />;
    case 'planet_violet':
      return <ColorfulPlanet color="#7C3AED" stripeColor="#FBCFE8" radius={42 * s} />;
    case 'crystal':
      return <SupplyCrystal scale={s} />;
    case 'rock':
      return <MoonRock scale={s} />;
    case 'shield':
      return <ShieldAura active={interacted} radius={86 * s} />;
    case 'bench':
      return <SpaceBench />;
    case 'blocks_tower':
      return <SpaceBlocks variant="tower" />;
    case 'blocks_scattered':
      return <SpaceBlocks variant="scattered" />;
    case 'gourd':
      return <SpaceGourd scale={s} />;
    case 'bubble':
      return <SpaceBubble radius={28 * s} />;
  }
}

const SPACE_SCENES: Record<SpaceSceneKey, SceneConfig> = {
  // === 1. EMOTIONS (Milo) ===
  sp_emotions_1: {
    backdrop: 'station_window',
    planetColor: '#60A5FA',
    actors: [{ kind: 'milo', x: 260, y: 215, mood: 'happy', waving: true }],
    props: [{ kind: 'rocket', x: 520, y: 170, scale: 1.05 }, { kind: 'star_gold', x: 430, y: 120 }],
    bubble: 'Bonjour la station Brillance !',
    effect: 'stars',
  },
  sp_emotions_2: {
    backdrop: 'station_window',
    planetColor: '#93C5FD',
    actors: [{ kind: 'milo', x: 310, y: 218, mood: 'worried', afterMood: 'worried' }],
    props: [{ kind: 'star_blue', x: 500, y: 170 }],
    bubble: 'J’ai une boule dans le ventre…',
    effect: 'none',
  },
  sp_emotions_3: {
    backdrop: 'control_room',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'milo', x: 245, y: 218, mood: 'calm', afterMood: 'happy' },
      { kind: 'commander', x: 485, y: 185, facing: 'left' },
    ],
    props: [{ kind: 'star_gold', x: 385, y: 165 }],
    bubble: 'On va nommer tes émotions !',
    bubbleTone: 'kind',
    effect: 'stars',
  },
  sp_emotions_4: {
    backdrop: 'star_meadow_planet',
    planetColor: '#F5B82E',
    actors: [{ kind: 'milo', x: 320, y: 210, mood: 'happy', waving: true }],
    props: [{ kind: 'planet_gold', x: 175, y: 170, scale: 1.15 }, { kind: 'star_gold', x: 520, y: 165, scale: 1.2 }],
    bubble: 'C’est la JOIE !',
    effect: 'stars',
  },
  sp_emotions_5: {
    backdrop: 'lunar_base',
    planetColor: '#60A5FA',
    tintOverlay: '#3B82F6',
    actors: [
      { kind: 'milo', x: 280, y: 216, mood: 'sad', afterMood: 'sad' },
      { kind: 'robot', x: 480, y: 250, facing: 'left', mood: 'talking' },
    ],
    props: [{ kind: 'planet_blue', x: 160, y: 165, scale: 1.05 }],
    bubble: 'La tristesse a besoin d’un câlin.',
    bubbleTone: 'warm',
    effect: 'hearts',
  },
  sp_emotions_6: {
    backdrop: 'lunar_base',
    planetColor: '#EF4444',
    tintOverlay: '#F87171',
    actors: [{ kind: 'milo', x: 320, y: 214, mood: 'angry', afterMood: 'calm' }],
    props: [{ kind: 'planet_red', x: 560, y: 170, scale: 1.1 }],
    bubble: 'Je souffle fort pour calmer la colère !',
    bubbleTone: 'bold',
    effect: 'sparkles',
  },
  sp_emotions_7: {
    backdrop: 'station_window',
    planetColor: '#A78BFA',
    tintOverlay: '#6D28D9',
    actors: [
      { kind: 'milo', x: 265, y: 215, mood: 'scared', afterMood: 'worried' },
      { kind: 'commander', x: 495, y: 185, facing: 'left', mood: 'worried' },
    ],
    props: [{ kind: 'star_purple', x: 390, y: 165 }],
    bubble: 'J’ai peur, mais je ne suis pas seul.',
    effect: 'none',
  },
  sp_emotions_8: {
    backdrop: 'station_window',
    planetColor: '#60A5FA',
    actors: [
      { kind: 'milo', x: 255, y: 216, mood: 'worried', afterMood: 'calm' },
      { kind: 'max', x: 500, y: 216, facing: 'left', mood: 'angry', afterMood: 'calm' },
    ],
    bubble: 'Je comprends ce que je ressens !',
    effect: 'sparkles',
  },
  sp_emotions_9: {
    backdrop: 'control_room',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'milo', x: 255, y: 216, mood: 'talking', afterMood: 'calm' },
      { kind: 'commander', x: 485, y: 185, facing: 'left', mood: 'worried' },
    ],
    props: [{ kind: 'heart', x: 395, y: 165 }],
    bubble: 'J’en parle avec ma vraie voix !',
    bubbleTone: 'kind',
    effect: 'hearts',
  },
  sp_emotions_10: {
    backdrop: 'control_room',
    planetColor: '#34D399',
    actors: [
      { kind: 'commander', x: 210, y: 185, facing: 'right' },
      { kind: 'milo', x: 365, y: 215, mood: 'calm', afterMood: 'happy' },
      { kind: 'robot', x: 540, y: 250, facing: 'left', mood: 'happy' },
    ],
    props: [{ kind: 'shield', x: 425, y: 295, scale: 1.3 }],
    bubble: 'Les grands veillent sur moi !',
    bubbleTone: 'kind',
    effect: 'hearts',
  },
  sp_emotions_11: {
    backdrop: 'station_window',
    planetColor: '#F472B6',
    actors: [
      { kind: 'lea', x: 185, y: 215, mood: 'happy' },
      { kind: 'milo', x: 345, y: 215, mood: 'happy', holdingStar: true },
      { kind: 'noam', x: 515, y: 215, facing: 'left', mood: 'happy' },
    ],
    bubble: 'Merci les amis !',
    bubbleTone: 'kind',
    effect: 'stars',
  },
  sp_emotions_12: {
    backdrop: 'star_meadow_planet',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'milo', x: 335, y: 210, mood: 'proud', waving: true, holdingStar: true },
      { kind: 'robot', x: 510, y: 250, facing: 'left', mood: 'happy' },
    ],
    props: [
      { kind: 'star_gold', x: 180, y: 150 },
      { kind: 'star_blue', x: 240, y: 110 },
      { kind: 'star_red', x: 560, y: 110 },
      { kind: 'star_purple', x: 625, y: 155 },
    ],
    bubble: 'Le cœur léger parmi les étoiles !',
    effect: 'stars',
  },

  // === 2. MOTS COMETES (Léa & Sacha) ===
  sp_mots_1: {
    backdrop: 'spaceship_bridge',
    planetColor: '#38BDF8',
    actors: [
      { kind: 'lea', x: 215, y: 216, mood: 'happy' },
      { kind: 'sacha', x: 475, y: 216, facing: 'left', mood: 'happy' },
    ],
    props: [{ kind: 'blocks_tower', x: 400, y: 365 }],
    bubble: 'On construit une super tour !',
    effect: 'sparkles',
  },
  sp_mots_2: {
    backdrop: 'spaceship_bridge',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'lea', x: 215, y: 216, mood: 'angry' },
      { kind: 'sacha', x: 475, y: 216, facing: 'left', mood: 'angry' },
    ],
    props: [{ kind: 'blocks_scattered', x: 400, y: 365 }],
    bubble: 'Oh non, un bloc a glissé…',
    bubbleTone: 'bold',
  },
  sp_mots_3: {
    backdrop: 'spaceship_bridge',
    planetColor: '#EF4444',
    tintOverlay: '#FCA5A5',
    actors: [
      { kind: 'sacha', x: 195, y: 216, mood: 'angry' },
      { kind: 'lea', x: 500, y: 216, facing: 'left', mood: 'sad' },
    ],
    props: [{ kind: 'comet_hurt', x: 395, y: 155, label: 'Mots qui piquent' }],
    bubble: 'Aïe, ces mots font mal…',
    bubbleTone: 'bold',
  },
  sp_mots_4: {
    backdrop: 'spaceship_bridge',
    planetColor: '#EF4444',
    tintOverlay: '#FCA5A5',
    actors: [
      { kind: 'lea', x: 195, y: 216, mood: 'angry' },
      { kind: 'sacha', x: 500, y: 216, facing: 'left', mood: 'sad' },
    ],
    props: [{ kind: 'comet_hurt', x: 405, y: 165, label: 'Arrête !' }],
    bubble: 'Les deux cœurs sont serrés.',
    bubbleTone: 'bold',
  },
  sp_mots_5: {
    backdrop: 'spaceship_bridge',
    planetColor: '#94A3B8',
    tintOverlay: '#64748B',
    actors: [
      { kind: 'lea', x: 145, y: 216, facing: 'left', mood: 'sad' },
      { kind: 'sacha', x: 550, y: 216, facing: 'right', mood: 'sad' },
    ],
    props: [{ kind: 'blocks_scattered', x: 400, y: 365 }],
    bubble: 'Comme le vaisseau est silencieux…',
  },
  sp_mots_6: {
    backdrop: 'control_room',
    planetColor: '#38BDF8',
    actors: [
      { kind: 'lea', x: 175, y: 216, mood: 'worried' },
      { kind: 'robot', x: 345, y: 248, mood: 'talking' },
      { kind: 'sacha', x: 525, y: 216, facing: 'left', mood: 'worried' },
    ],
    props: [{ kind: 'star_gold', x: 400, y: 120 }],
    bubble: 'Regardons le pouvoir des mots !',
    effect: 'sparkles',
  },
  sp_mots_7: {
    backdrop: 'spaceship_bridge',
    planetColor: '#EF4444',
    actors: [
      { kind: 'robot', x: 345, y: 246, mood: 'sad', afterMood: 'worried' },
    ],
    props: [
      { kind: 'comet_hurt', x: 200, y: 155, label: 'T’es nul !' },
      { kind: 'comet_hurt', x: 590, y: 155, label: 'Pas ami !' },
    ],
    bubble: 'Les mots méchants piquent comme des épines.',
    bubbleTone: 'bold',
    effect: 'none',
  },
  sp_mots_8: {
    backdrop: 'spaceship_bridge',
    planetColor: '#F5B82E',
    actors: [{ kind: 'robot', x: 345, y: 246, mood: 'happy' }],
    props: [
      { kind: 'comet_kind', x: 200, y: 155, label: 'Merci !' },
      { kind: 'comet_kind', x: 590, y: 155, label: 'Pardon !' },
    ],
    bubble: 'Les mots doux réchauffent le cœur !',
    bubbleTone: 'kind',
    effect: 'hearts',
  },
  sp_mots_9: {
    backdrop: 'spaceship_bridge',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'sacha', x: 240, y: 216, mood: 'talking', afterMood: 'happy' },
      { kind: 'lea', x: 465, y: 216, facing: 'left', mood: 'calm', afterMood: 'happy' },
    ],
    props: [{ kind: 'heart', x: 405, y: 160 }],
    bubble: 'Pardon Léa, je ne voulais pas crier.',
    bubbleTone: 'kind',
    effect: 'hearts',
  },
  sp_mots_10: {
    backdrop: 'spaceship_bridge',
    planetColor: '#34D399',
    actors: [
      { kind: 'sacha', x: 255, y: 216, mood: 'happy' },
      { kind: 'lea', x: 445, y: 216, facing: 'left', mood: 'happy' },
    ],
    props: [{ kind: 'comet_kind', x: 400, y: 135, label: 'On répare ?' }],
    bubble: 'Merci pour tes mots doux !',
    bubbleTone: 'kind',
    effect: 'hearts',
  },
  sp_mots_11: {
    backdrop: 'spaceship_bridge',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'sacha', x: 185, y: 216, mood: 'happy' },
      { kind: 'lea', x: 515, y: 216, facing: 'left', mood: 'happy' },
    ],
    props: [{ kind: 'blocks_tower', x: 400, y: 365 }],
    bubble: 'La tour est encore plus haute !',
    effect: 'stars',
  },
  sp_mots_12: {
    backdrop: 'star_meadow_planet',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'lea', x: 215, y: 212, mood: 'happy', waving: true },
      { kind: 'robot', x: 355, y: 248, mood: 'happy' },
      { kind: 'sacha', x: 500, y: 212, facing: 'left', mood: 'happy', waving: true },
    ],
    props: [{ kind: 'comet_kind', x: 400, y: 120, label: 'Bravo !' }],
    bubble: 'Des étoiles plein la voix !',
    bubbleTone: 'kind',
    effect: 'stars',
  },

  // === 3. BIP-BOP LE ROBOT (Empathie) ===
  sp_robot_1: {
    backdrop: 'lunar_base',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'noam', x: 215, y: 214, mood: 'happy' },
      { kind: 'lea', x: 495, y: 214, facing: 'left', mood: 'happy' },
    ],
    props: [{ kind: 'ball', x: 405, y: 365 }],
    bubble: 'Quelle belle base lunaire !',
    effect: 'stars',
  },
  sp_robot_2: {
    backdrop: 'lunar_base',
    planetColor: '#38BDF8',
    actors: [
      { kind: 'robot', x: 345, y: 246, mood: 'happy' },
      { kind: 'noam', x: 185, y: 214, mood: 'happy' },
    ],
    bubble: 'Bip-Bop veut jouer aussi !',
    effect: 'sparkles',
  },
  sp_robot_3: {
    backdrop: 'lunar_base',
    planetColor: '#94A3B8',
    actors: [
      { kind: 'max', x: 245, y: 214, mood: 'angry' },
      { kind: 'robot', x: 500, y: 248, facing: 'left', mood: 'sad' },
    ],
    props: [{ kind: 'ball', x: 365, y: 365 }],
    bubble: 'Oh… on ne l’a pas laissé jouer.',
    bubbleTone: 'bold',
  },
  sp_robot_4: {
    backdrop: 'lunar_base',
    planetColor: '#60A5FA',
    tintOverlay: '#3B82F6',
    actors: [{ kind: 'robot', x: 445, y: 248, facing: 'left', mood: 'sad', afterMood: 'sad' }],
    props: [{ kind: 'rock', x: 315, y: 356, scale: 1.3 }],
    bubble: 'Tout seul derrière le rocher…',
    effect: 'none',
  },
  sp_robot_5: {
    backdrop: 'lunar_base',
    planetColor: '#38BDF8',
    actors: [
      { kind: 'noam', x: 190, y: 214, mood: 'worried' },
      { kind: 'robot', x: 515, y: 248, facing: 'left', mood: 'sad' },
    ],
    props: [{ kind: 'rock', x: 440, y: 360 }],
    bubble: 'Noam voit que Bip-Bop est triste.',
    effect: 'none',
  },
  sp_robot_6: {
    backdrop: 'lunar_base',
    planetColor: '#A78BFA',
    actors: [{ kind: 'noam', x: 325, y: 212, mood: 'sad', afterMood: 'kind' }],
    props: [{ kind: 'heart', x: 410, y: 155 }],
    bubble: 'Et si c’était moi tout seul ?',
    effect: 'hearts',
  },
  sp_robot_7: {
    backdrop: 'lunar_base',
    planetColor: '#F472B6',
    actors: [
      { kind: 'noam', x: 240, y: 214, mood: 'kind' },
      { kind: 'robot', x: 470, y: 248, facing: 'left', mood: 'calm', afterMood: 'happy' },
    ],
    props: [{ kind: 'heart', x: 395, y: 165, scale: 1.2 }],
    bubble: 'C’est ça, l’empathie !',
    bubbleTone: 'kind',
    effect: 'hearts',
  },
  sp_robot_8: {
    backdrop: 'lunar_base',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'noam', x: 245, y: 214, mood: 'happy', waving: true },
      { kind: 'robot', x: 465, y: 248, facing: 'left', mood: 'happy' },
    ],
    props: [{ kind: 'rock', x: 600, y: 365 }],
    bubble: 'Viens jouer avec nous, Bip-Bop !',
    bubbleTone: 'kind',
    effect: 'stars',
  },
  sp_robot_9: {
    backdrop: 'lunar_base',
    planetColor: '#34D399',
    actors: [
      { kind: 'noam', x: 225, y: 214, mood: 'happy' },
      { kind: 'robot', x: 455, y: 248, facing: 'left', mood: 'proud' },
    ],
    props: [{ kind: 'ball', x: 390, y: 335, scale: 1.15 }],
    bubble: 'Quel super lanceur de balle !',
    effect: 'stars',
  },
  sp_robot_10: {
    backdrop: 'lunar_base',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'noam', x: 185, y: 214, mood: 'talking' },
      { kind: 'lea', x: 360, y: 214, facing: 'left', mood: 'happy' },
      { kind: 'max', x: 520, y: 214, facing: 'left', mood: 'calm', afterMood: 'happy' },
    ],
    bubble: 'Tout le monde a sa place !',
    bubbleTone: 'kind',
    effect: 'hearts',
  },
  sp_robot_11: {
    backdrop: 'lunar_base',
    planetColor: '#60A5FA',
    actors: [
      { kind: 'noam', x: 165, y: 214, mood: 'happy' },
      { kind: 'robot', x: 350, y: 246, mood: 'happy' },
      { kind: 'lea', x: 525, y: 214, facing: 'left', mood: 'happy' },
    ],
    props: [{ kind: 'ball', x: 400, y: 320 }],
    bubble: 'Chouette partie lunaire !',
    effect: 'stars',
  },
  sp_robot_12: {
    backdrop: 'lunar_base',
    planetColor: '#F472B6',
    actors: [
      { kind: 'noam', x: 175, y: 214, mood: 'happy', waving: true },
      { kind: 'robot', x: 345, y: 246, mood: 'happy' },
      { kind: 'max', x: 525, y: 214, facing: 'left', mood: 'happy', waving: true },
    ],
    props: [{ kind: 'heart', x: 265, y: 150 }, { kind: 'heart', x: 515, y: 150 }],
    bubble: 'Tous les cœurs sont allumés !',
    bubbleTone: 'kind',
    effect: 'hearts',
  },

  // === 4. PLANETE ARC-EN-ETOILES (Différences) ===
  sp_planete_1: {
    backdrop: 'colorful_planet',
    planetColor: '#F472B6',
    actors: [
      { kind: 'nina', x: 190, y: 214, mood: 'happy', waving: true },
      { kind: 'alien_round', x: 420, y: 280 },
      { kind: 'alien_star', x: 560, y: 270 },
    ],
    bubble: 'Bienvenue sur Arc-en-Étoiles !',
    effect: 'stars',
  },
  sp_planete_2: {
    backdrop: 'colorful_planet',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'alien_round', x: 170, y: 280 },
      { kind: 'alien_tri', x: 350, y: 278 },
      { kind: 'alien_star', x: 530, y: 272 },
    ],
    bubble: 'Chacun est unique et magnifique !',
    effect: 'sparkles',
  },
  sp_planete_3: {
    backdrop: 'colorful_planet',
    planetColor: '#60A5FA',
    actors: [
      { kind: 'alien_round', x: 205, y: 280 },
      { kind: 'alien_star', x: 485, y: 272 },
    ],
    props: [{ kind: 'ball', x: 400, y: 365 }],
    bubble: 'C’est l’heure des grands jeux !',
    effect: 'stars',
  },
  sp_planete_4: {
    backdrop: 'colorful_planet',
    planetColor: '#94A3B8',
    tintOverlay: '#64748B',
    actors: [
      { kind: 'alien_round', x: 215, y: 280, mood: 'sad' },
      { kind: 'alien_tri', x: 475, y: 278, mood: 'sad' },
    ],
    bubble: 'Oh, on ne veut pas jouer ensemble…',
    bubbleTone: 'bold',
  },
  sp_planete_5: {
    backdrop: 'colorful_planet',
    planetColor: '#94A3B8',
    tintOverlay: '#94A3B8',
    actors: [{ kind: 'nina', x: 325, y: 216, mood: 'sad', afterMood: 'worried' }],
    bubble: 'Sans nos différences, tout est gris.',
    effect: 'none',
  },
  sp_planete_6: {
    backdrop: 'colorful_planet',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'nina', x: 245, y: 214, mood: 'talking', afterMood: 'happy' },
      { kind: 'alien_star', x: 485, y: 274 },
    ],
    props: [{ kind: 'star_gold', x: 390, y: 155, scale: 1.2 }],
    bubble: 'Et si on essayait ensemble ?',
    bubbleTone: 'kind',
    effect: 'stars',
  },
  sp_planete_7: {
    backdrop: 'colorful_planet',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'alien_star', x: 345, y: 268, scale: 1.15 },
      { kind: 'nina', x: 185, y: 214, mood: 'happy' },
    ],
    props: [{ kind: 'star_gold', x: 540, y: 185, scale: 1.3 }],
    bubble: 'Bravo les Étoiles lumineuses !',
    effect: 'stars',
  },
  sp_planete_8: {
    backdrop: 'colorful_planet',
    planetColor: '#34D399',
    actors: [
      { kind: 'alien_tri', x: 345, y: 270, scale: 1.15 },
      { kind: 'nina', x: 525, y: 214, facing: 'left', mood: 'happy' },
    ],
    bubble: 'Quelle jolie musique des Triangles !',
    effect: 'sparkles',
  },
  sp_planete_9: {
    backdrop: 'colorful_planet',
    planetColor: '#F472B6',
    actors: [
      { kind: 'alien_round', x: 345, y: 272, scale: 1.15 },
      { kind: 'nina', x: 185, y: 214, mood: 'happy' },
    ],
    props: [{ kind: 'crystal', x: 530, y: 345, scale: 1.2 }],
    bubble: 'Quelle belle force des Ronds !',
    effect: 'sparkles',
  },
  sp_planete_10: {
    backdrop: 'colorful_planet',
    planetColor: '#A78BFA',
    actors: [
      { kind: 'alien_round', x: 205, y: 280, mood: 'happy' },
      { kind: 'alien_tri', x: 385, y: 280, mood: 'happy' },
      { kind: 'alien_star', x: 555, y: 272, mood: 'happy' },
    ],
    bubble: 'Pardon ! On veut découvrir vos jeux !',
    bubbleTone: 'kind',
    effect: 'hearts',
  },
  sp_planete_11: {
    backdrop: 'colorful_planet',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'nina', x: 335, y: 212, mood: 'happy', waving: true },
    ],
    props: [
      { kind: 'star_gold', x: 210, y: 165 },
      { kind: 'star_red', x: 395, y: 115 },
      { kind: 'star_blue', x: 590, y: 165 },
    ],
    bubble: 'L’arc-en-ciel s’est allumé !',
    effect: 'stars',
  },
  sp_planete_12: {
    backdrop: 'colorful_planet',
    planetColor: '#F472B6',
    actors: [
      { kind: 'nina', x: 120, y: 216, mood: 'happy', waving: true },
      { kind: 'alien_round', x: 290, y: 284 },
      { kind: 'alien_tri', x: 430, y: 284 },
      { kind: 'alien_star', x: 575, y: 274 },
    ],
    bubble: 'Différents et grands amis !',
    bubbleTone: 'kind',
    effect: 'hearts',
  },

  // === 5. VRAIE AMITIE (Planète Zéphyr : Max & Maya) ===
  sp_amitie_1: {
    backdrop: 'star_meadow_planet',
    planetColor: '#34D399',
    actors: [
      { kind: 'hero', x: 175, y: 214, mood: 'happy' },
      { kind: 'max', x: 350, y: 214, mood: 'happy' },
      { kind: 'maya', x: 520, y: 214, facing: 'left', mood: 'happy' },
    ],
    props: [{ kind: 'rocket', x: 645, y: 165, scale: 0.72 }],
    bubble: 'Mission sur la planète Zéphyr !',
    effect: 'stars',
  },
  sp_amitie_2: {
    backdrop: 'star_meadow_planet',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'max', x: 235, y: 214, mood: 'proud' },
      { kind: 'hero', x: 465, y: 214, facing: 'left', mood: 'happy' },
    ],
    bubble: 'On va récolter des cristaux !',
  },
  sp_amitie_3: {
    backdrop: 'star_meadow_planet',
    planetColor: '#F97316',
    actors: [
      { kind: 'hero', x: 245, y: 216, mood: 'sad' },
      { kind: 'max', x: 515, y: 214, facing: 'right', mood: 'angry' },
    ],
    props: [{ kind: 'rock', x: 410, y: 365 }],
    bubble: 'Max file devant sans attendre…',
    bubbleTone: 'bold',
  },
  sp_amitie_4: {
    backdrop: 'star_meadow_planet',
    planetColor: '#34D399',
    actors: [
      { kind: 'hero', x: 245, y: 216, mood: 'sad', afterMood: 'happy' },
      { kind: 'maya', x: 445, y: 214, facing: 'left', mood: 'kind' },
    ],
    props: [{ kind: 'heart', x: 395, y: 160 }],
    bubble: 'Tiens, je te tends la main !',
    bubbleTone: 'kind',
    effect: 'hearts',
  },
  sp_amitie_5: {
    backdrop: 'star_meadow_planet',
    planetColor: '#38BDF8',
    actors: [
      { kind: 'hero', x: 245, y: 214, mood: 'happy' },
      { kind: 'maya', x: 460, y: 214, facing: 'left', mood: 'kind' },
    ],
    props: [{ kind: 'gourd', x: 400, y: 340, scale: 1.15 }],
    bubble: 'On partage la gourde d’eau !',
    bubbleTone: 'kind',
    effect: 'sparkles',
  },
  sp_amitie_6: {
    backdrop: 'star_meadow_planet',
    planetColor: '#94A3B8',
    tintOverlay: '#64748B',
    actors: [
      { kind: 'max', x: 210, y: 214, mood: 'angry' },
      { kind: 'hero', x: 495, y: 216, facing: 'left', mood: 'sad' },
    ],
    bubble: 'Un ami n’exclut pas les autres.',
    bubbleTone: 'bold',
  },
  sp_amitie_7: {
    backdrop: 'star_meadow_planet',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'maya', x: 245, y: 214, mood: 'kind' },
      { kind: 'hero', x: 465, y: 214, facing: 'left', mood: 'proud' },
    ],
    props: [{ kind: 'crystal', x: 400, y: 345, scale: 1.2 }],
    bubble: 'Un vrai ami aide et écoute !',
    bubbleTone: 'kind',
    effect: 'stars',
  },
  sp_amitie_8: {
    backdrop: 'star_meadow_planet',
    planetColor: '#34D399',
    actors: [
      { kind: 'hero', x: 225, y: 214, mood: 'happy' },
      { kind: 'maya', x: 485, y: 214, facing: 'left', mood: 'happy' },
    ],
    props: [{ kind: 'crystal', x: 375, y: 345 }, { kind: 'crystal', x: 430, y: 345 }],
    bubble: 'À deux, c’est tellement plus facile !',
    effect: 'stars',
  },
  sp_amitie_9: {
    backdrop: 'star_meadow_planet',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'max', x: 185, y: 216, mood: 'sad', afterMood: 'shy' },
      { kind: 'maya', x: 410, y: 214, facing: 'left', mood: 'kind' },
      { kind: 'hero', x: 540, y: 214, facing: 'left', mood: 'happy' },
    ],
    bubble: 'Viens Max, tu peux apprendre aussi.',
    bubbleTone: 'kind',
  },
  sp_amitie_10: {
    backdrop: 'star_meadow_planet',
    planetColor: '#34D399',
    actors: [
      { kind: 'max', x: 215, y: 214, mood: 'happy' },
      { kind: 'maya', x: 385, y: 214, mood: 'happy' },
      { kind: 'hero', x: 535, y: 214, facing: 'left', mood: 'happy' },
    ],
    props: [{ kind: 'heart', x: 400, y: 150 }],
    bubble: 'Pardon ! On marche ensemble.',
    bubbleTone: 'kind',
    effect: 'hearts',
  },
  sp_amitie_11: {
    backdrop: 'star_meadow_planet',
    planetColor: '#60A5FA',
    actors: [
      { kind: 'hero', x: 180, y: 214, mood: 'proud', waving: true },
      { kind: 'maya', x: 350, y: 214, mood: 'happy', waving: true },
      { kind: 'max', x: 520, y: 214, facing: 'left', mood: 'happy', waving: true },
    ],
    props: [{ kind: 'rocket', x: 650, y: 165, scale: 0.72 }],
    bubble: 'Retour au vaisseau avec nos cristaux !',
    effect: 'stars',
  },
  sp_amitie_12: {
    backdrop: 'station_window',
    planetColor: '#34D399',
    actors: [
      { kind: 'hero', x: 225, y: 214, mood: 'happy', holdingStar: true },
      { kind: 'maya', x: 475, y: 214, facing: 'left', mood: 'happy', holdingStar: true },
    ],
    props: [{ kind: 'heart', x: 405, y: 160, scale: 1.25 }],
    bubble: 'Un vrai ami partage et protège !',
    bubbleTone: 'kind',
    effect: 'hearts',
  },

  // === 6. LE GRAND NON D'INÈS ===
  sp_dire_non_1: {
    backdrop: 'bubble_lab',
    planetColor: '#F472B6',
    actors: [{ kind: 'ines', x: 320, y: 214, mood: 'happy', waving: true }],
    props: [
      { kind: 'bubble', x: 200, y: 190, scale: 1.1 },
      { kind: 'bubble', x: 540, y: 170, scale: 1.3 },
      { kind: 'bubble', x: 600, y: 265, scale: 0.8 },
    ],
    bubble: 'Le laboratoire des bulles !',
    effect: 'sparkles',
  },
  sp_dire_non_2: {
    backdrop: 'bubble_lab',
    planetColor: '#EF4444',
    tintOverlay: '#FCA5A5',
    actors: [
      { kind: 'ines', x: 230, y: 216, mood: 'worried' },
      { kind: 'max', x: 485, y: 216, facing: 'left', mood: 'angry' },
    ],
    props: [{ kind: 'bubble', x: 390, y: 260 }],
    bubble: 'Hé ! Ne casse pas mes bulles !',
    bubbleTone: 'bold',
    effect: 'none',
  },
  sp_dire_non_3: {
    backdrop: 'bubble_lab',
    planetColor: '#A78BFA',
    actors: [{ kind: 'ines', x: 330, y: 216, mood: 'scared', afterMood: 'worried' }],
    bubble: 'Sa petite voix hésite un peu…',
    effect: 'none',
  },
  sp_dire_non_4: {
    backdrop: 'bubble_lab',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'ines', x: 245, y: 216, mood: 'calm', afterMood: 'proud' },
      { kind: 'scientist', x: 485, y: 185, facing: 'left' },
    ],
    bubble: 'Tu as le droit de dire NON !',
    bubbleTone: 'kind',
    effect: 'stars',
  },
  sp_dire_non_5: {
    backdrop: 'bubble_lab',
    planetColor: '#F5B82E',
    actors: [{ kind: 'ines', x: 335, y: 212, mood: 'proud' }],
    props: [{ kind: 'shield', x: 395, y: 295, scale: 1.3 }],
    bubble: 'Je prépare mon bouclier de mots !',
    effect: 'sparkles',
  },
  sp_dire_non_6: {
    backdrop: 'bubble_lab',
    planetColor: '#DC2626',
    actors: [
      { kind: 'ines', x: 240, y: 214, mood: 'talking', afterMood: 'proud' },
      { kind: 'max', x: 500, y: 214, facing: 'left', mood: 'scared', afterMood: 'calm' },
    ],
    props: [{ kind: 'shield', x: 300, y: 295 }],
    bubble: 'NON ! Arrête, je n’aime pas ça !',
    bubbleTone: 'bold',
  },
  sp_dire_non_7: {
    backdrop: 'bubble_lab',
    planetColor: '#38BDF8',
    actors: [{ kind: 'ines', x: 325, y: 212, mood: 'proud', holdingStar: true }],
    props: [{ kind: 'shield', x: 385, y: 295, scale: 1.2 }],
    bubble: 'Des mots clairs et calmes !',
    bubbleTone: 'kind',
    effect: 'stars',
  },
  sp_dire_non_8: {
    backdrop: 'bubble_lab',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'ines', x: 235, y: 216, mood: 'calm' },
      { kind: 'scientist', x: 485, y: 185, facing: 'left' },
    ],
    props: [{ kind: 'walkie', x: 395, y: 315 }],
    bubble: 'Si on n’écoute pas, j’appelle un adulte !',
    bubbleTone: 'kind',
  },
  sp_dire_non_9: {
    backdrop: 'bubble_lab',
    planetColor: '#34D399',
    actors: [
      { kind: 'scientist', x: 225, y: 185, facing: 'right', mood: 'worried' },
      { kind: 'max', x: 455, y: 216, facing: 'left', mood: 'sad', afterMood: 'shy' },
    ],
    bubble: 'Chacun doit respecter le NON de l’autre.',
    bubbleTone: 'kind',
    effect: 'none',
  },
  sp_dire_non_10: {
    backdrop: 'bubble_lab',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'max', x: 245, y: 216, mood: 'calm', afterMood: 'happy' },
      { kind: 'ines', x: 465, y: 216, facing: 'left', mood: 'calm', afterMood: 'happy' },
    ],
    props: [{ kind: 'heart', x: 405, y: 165 }],
    bubble: 'Pardon Inès, j’ai compris.',
    bubbleTone: 'kind',
    effect: 'hearts',
  },
  sp_dire_non_11: {
    backdrop: 'bubble_lab',
    planetColor: '#93C5FD',
    actors: [{ kind: 'ines', x: 325, y: 214, mood: 'calm', afterMood: 'happy' }],
    props: [{ kind: 'bubble', x: 210, y: 215 }, { kind: 'bubble', x: 565, y: 215 }],
    bubble: 'Je respire doucement… tout va bien.',
    effect: 'sparkles',
  },
  sp_dire_non_12: {
    backdrop: 'bubble_lab',
    planetColor: '#F472B6',
    actors: [
      { kind: 'ines', x: 245, y: 212, mood: 'proud', waving: true, holdingStar: true },
      { kind: 'scientist', x: 495, y: 185, facing: 'left' },
    ],
    props: [{ kind: 'bubble', x: 165, y: 170 }, { kind: 'bubble', x: 640, y: 185 }],
    bubble: 'Fière d’avoir posé mes limites !',
    bubbleTone: 'kind',
    effect: 'stars',
  },

  // === 7. DEMANDER DE L'AIDE (Message vers la commandante) ===
  sp_demander_aide_1: {
    backdrop: 'station_window',
    planetColor: '#60A5FA',
    actors: [{ kind: 'lumi', x: 320, y: 216, mood: 'sad' }],
    bubble: 'Un secret trop lourd à porter…',
    effect: 'none',
  },
  sp_demander_aide_2: {
    backdrop: 'station_window',
    planetColor: '#A78BFA',
    tintOverlay: '#6D28D9',
    actors: [{ kind: 'lumi', x: 320, y: 216, mood: 'scared', afterMood: 'worried' }],
    bubble: 'J’ai peur d’en parler…',
    effect: 'none',
  },
  sp_demander_aide_3: {
    backdrop: 'station_window',
    planetColor: '#38BDF8',
    actors: [
      { kind: 'lumi', x: 240, y: 216, mood: 'worried' },
      { kind: 'robot', x: 465, y: 248, facing: 'left', mood: 'talking' },
    ],
    props: [{ kind: 'heart', x: 405, y: 170 }],
    bubble: 'Tu peux compter sur moi !',
    bubbleTone: 'kind',
    effect: 'hearts',
  },
  sp_demander_aide_4: {
    backdrop: 'control_room',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'commander', x: 180, y: 185, facing: 'right' },
      { kind: 'scientist', x: 350, y: 185, facing: 'right' },
      { kind: 'robot', x: 540, y: 248, facing: 'left', mood: 'happy' },
    ],
    bubble: 'Les adultes de confiance sont là !',
    bubbleTone: 'kind',
    effect: 'stars',
  },
  sp_demander_aide_5: {
    backdrop: 'station_window',
    planetColor: '#2DD4BF',
    actors: [{ kind: 'lumi', x: 290, y: 214, mood: 'talking', afterMood: 'proud' }],
    props: [{ kind: 'walkie', x: 475, y: 300 }],
    bubble: 'Allô Commandante, j’ai besoin d’aide !',
    bubbleTone: 'kind',
    effect: 'sparkles',
  },
  sp_demander_aide_6: {
    backdrop: 'control_room',
    planetColor: '#34D399',
    actors: [
      { kind: 'lumi', x: 240, y: 216, mood: 'worried', afterMood: 'calm' },
      { kind: 'commander', x: 485, y: 185, facing: 'left' },
    ],
    bubble: 'Ma porte est toujours ouverte.',
    bubbleTone: 'kind',
    effect: 'hearts',
  },
  sp_demander_aide_7: {
    backdrop: 'control_room',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'lumi', x: 240, y: 216, mood: 'talking', afterMood: 'calm' },
      { kind: 'commander', x: 485, y: 185, facing: 'left', mood: 'worried' },
    ],
    bubble: 'Merci d’avoir osé tout raconter !',
    bubbleTone: 'kind',
    effect: 'hearts',
  },
  sp_demander_aide_8: {
    backdrop: 'control_room',
    planetColor: '#F472B6',
    actors: [
      { kind: 'lumi', x: 265, y: 214, mood: 'happy' },
      { kind: 'commander', x: 455, y: 185, facing: 'left' },
    ],
    props: [{ kind: 'heart', x: 395, y: 150, scale: 1.25 }],
    bubble: 'Tu n’es jamais tout seul !',
    bubbleTone: 'kind',
    effect: 'hearts',
  },
  sp_demander_aide_9: {
    backdrop: 'control_room',
    planetColor: '#38BDF8',
    actors: [
      { kind: 'lumi', x: 205, y: 214, mood: 'happy' },
      { kind: 'commander', x: 355, y: 185, facing: 'left' },
      { kind: 'robot', x: 540, y: 248, facing: 'left', mood: 'happy' },
    ],
    props: [{ kind: 'rules_3', x: 645, y: 260 }],
    bubble: 'On trouve une solution ensemble !',
    effect: 'stars',
  },
  sp_demander_aide_10: {
    backdrop: 'station_window',
    planetColor: '#2DD4BF',
    actors: [
      { kind: 'lumi', x: 245, y: 214, mood: 'calm', afterMood: 'happy' },
      { kind: 'commander', x: 495, y: 185, facing: 'left' },
    ],
    props: [{ kind: 'shield', x: 305, y: 295 }],
    bubble: 'Une aide douce veille sur toi.',
    bubbleTone: 'kind',
  },
  sp_demander_aide_11: {
    backdrop: 'star_meadow_planet',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'lumi', x: 260, y: 212, mood: 'happy', waving: true },
      { kind: 'robot', x: 485, y: 248, facing: 'left', mood: 'happy' },
    ],
    props: [{ kind: 'rocket', x: 640, y: 170, scale: 0.72 }],
    bubble: 'Le cœur tout léger dans les airs !',
    effect: 'stars',
  },
  sp_demander_aide_12: {
    backdrop: 'station_window',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'lumi', x: 245, y: 212, mood: 'proud', waving: true, holdingStar: true },
      { kind: 'commander', x: 495, y: 185, facing: 'left' },
    ],
    bubble: 'Demander de l’aide, c’est courageux !',
    bubbleTone: 'kind',
    effect: 'stars',
  },

  // === 8. PERSONNE TOUT SEUL SUR ORION (Éva & Lumi) ===
  sp_personne_seul_1: {
    backdrop: 'lunar_base',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'eva', x: 185, y: 214, mood: 'happy' },
      { kind: 'noam', x: 345, y: 214, mood: 'happy' },
      { kind: 'lea', x: 505, y: 214, facing: 'left', mood: 'happy' },
    ],
    props: [{ kind: 'ball', x: 405, y: 365 }],
    bubble: 'La cour d’étoiles d’Orion !',
    effect: 'stars',
  },
  sp_personne_seul_2: {
    backdrop: 'lunar_base',
    planetColor: '#60A5FA',
    actors: [{ kind: 'lumi', x: 340, y: 214, mood: 'sad', afterMood: 'worried' }],
    props: [{ kind: 'bench', x: 400, y: 365 }],
    bubble: 'Lumi attend au bout du banc…',
    effect: 'none',
  },
  sp_personne_seul_3: {
    backdrop: 'lunar_base',
    planetColor: '#94A3B8',
    actors: [
      { kind: 'max', x: 185, y: 214, mood: 'happy' },
      { kind: 'lea', x: 325, y: 214, facing: 'left', mood: 'happy' },
      { kind: 'lumi', x: 560, y: 216, facing: 'left', mood: 'sad' },
    ],
    bubble: 'Oh, il a été oublié…',
    bubbleTone: 'bold',
    effect: 'none',
  },
  sp_personne_seul_4: {
    backdrop: 'lunar_base',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'eva', x: 225, y: 214, mood: 'kind' },
      { kind: 'lumi', x: 515, y: 216, facing: 'left', mood: 'sad', afterMood: 'shy' },
    ],
    props: [{ kind: 'bench', x: 575, y: 365 }],
    bubble: 'Éva regarde autour d’elle !',
    effect: 'sparkles',
  },
  sp_personne_seul_5: {
    backdrop: 'lunar_base',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'eva', x: 245, y: 214, mood: 'happy', waving: true },
      { kind: 'lumi', x: 475, y: 216, facing: 'left', mood: 'shy', afterMood: 'happy' },
    ],
    bubble: 'Viens jouer avec nous, Lumi !',
    bubbleTone: 'kind',
    effect: 'hearts',
  },
  sp_personne_seul_6: {
    backdrop: 'lunar_base',
    planetColor: '#F472B6',
    actors: [
      { kind: 'lumi', x: 335, y: 210, mood: 'happy', waving: true, holdingStar: true },
    ],
    props: [{ kind: 'star_gold', x: 210, y: 170 }, { kind: 'star_gold', x: 585, y: 170 }],
    bubble: 'Des yeux qui pétillent de joie !',
    effect: 'stars',
  },
  sp_personne_seul_7: {
    backdrop: 'lunar_base',
    planetColor: '#34D399',
    actors: [
      { kind: 'eva', x: 165, y: 214, mood: 'happy' },
      { kind: 'lumi', x: 345, y: 214, mood: 'happy' },
      { kind: 'lea', x: 525, y: 214, facing: 'left', mood: 'happy' },
    ],
    bubble: 'Une belle place dans le cercle !',
    bubbleTone: 'kind',
    effect: 'hearts',
  },
  sp_personne_seul_8: {
    backdrop: 'lunar_base',
    planetColor: '#38BDF8',
    actors: [
      { kind: 'lumi', x: 220, y: 214, mood: 'happy' },
      { kind: 'eva', x: 495, y: 214, facing: 'left', mood: 'happy' },
    ],
    props: [{ kind: 'ball', x: 395, y: 315, scale: 1.1 }],
    bubble: 'Attrape la balle d’étoile !',
    effect: 'stars',
  },
  sp_personne_seul_9: {
    backdrop: 'station_window',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'eva', x: 230, y: 214, mood: 'happy' },
      { kind: 'lumi', x: 465, y: 214, facing: 'left', mood: 'happy' },
    ],
    props: [{ kind: 'gourd', x: 375, y: 345 }, { kind: 'star_gold', x: 430, y: 345, scale: 0.7 }],
    bubble: 'Le goûter est meilleur ensemble !',
    effect: 'hearts',
  },
  sp_personne_seul_10: {
    backdrop: 'lunar_base',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'eva', x: 225, y: 214, mood: 'happy' },
      { kind: 'noam', x: 475, y: 214, facing: 'left', mood: 'happy' },
    ],
    props: [{ kind: 'bench', x: 400, y: 365 }],
    bubble: 'Plus personne n’est laissé de côté !',
    bubbleTone: 'kind',
  },
  sp_personne_seul_11: {
    backdrop: 'lunar_base',
    planetColor: '#A78BFA',
    actors: [
      { kind: 'lumi', x: 225, y: 214, mood: 'kind', waving: true },
      { kind: 'robot', x: 495, y: 248, facing: 'left', mood: 'shy', afterMood: 'happy' },
    ],
    bubble: 'À son tour, Lumi invite un ami !',
    bubbleTone: 'kind',
    effect: 'hearts',
  },
  sp_personne_seul_12: {
    backdrop: 'lunar_base',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'eva', x: 115, y: 214, mood: 'happy', waving: true },
      { kind: 'lumi', x: 270, y: 214, mood: 'happy', waving: true },
      { kind: 'robot', x: 435, y: 248, mood: 'happy' },
      { kind: 'lea', x: 585, y: 214, facing: 'left', mood: 'happy', waving: true },
    ],
    bubble: 'Personne seul sur Orion !',
    bubbleTone: 'kind',
    effect: 'stars',
  },

  // === 9. PLUIE DE GESTES DOUX (Gentillesse) ===
  sp_gentillesse_1: {
    backdrop: 'station_window',
    planetColor: '#94A3B8',
    actors: [
      { kind: 'kid_pink', x: 205, y: 216, mood: 'angry' },
      { kind: 'kid_green', x: 495, y: 216, facing: 'left', mood: 'sad' },
    ],
    bubble: 'Un matin un peu pressé…',
  },
  sp_gentillesse_2: {
    backdrop: 'station_window',
    planetColor: '#F472B6',
    actors: [{ kind: 'kid_pink', x: 330, y: 214, mood: 'happy', holdingStar: true }],
    props: [{ kind: 'heart', x: 405, y: 150, scale: 1.2 }],
    bubble: 'Une petite graine de gentillesse !',
    bubbleTone: 'kind',
    effect: 'hearts',
  },
  sp_gentillesse_3: {
    backdrop: 'station_window',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'kid_pink', x: 225, y: 214, mood: 'kind' },
      { kind: 'kid_green', x: 485, y: 214, facing: 'left', mood: 'happy' },
    ],
    props: [{ kind: 'crystal', x: 405, y: 345 }],
    bubble: '1er geste : AIDER un ami !',
    bubbleTone: 'kind',
    effect: 'sparkles',
  },
  sp_gentillesse_4: {
    backdrop: 'station_window',
    planetColor: '#F472B6',
    actors: [
      { kind: 'kid_pink', x: 335, y: 214, mood: 'happy' },
    ],
    props: [{ kind: 'star_gold', x: 200, y: 155, scale: 1.2 }, { kind: 'heart', x: 590, y: 165, scale: 1.2 }],
    bubble: 'La première couleur s’allume !',
    effect: 'stars',
  },
  sp_gentillesse_5: {
    backdrop: 'station_window',
    planetColor: '#38BDF8',
    actors: [
      { kind: 'kid_green', x: 235, y: 214, mood: 'kind' },
      { kind: 'milo', x: 475, y: 214, facing: 'left', mood: 'happy' },
    ],
    props: [{ kind: 'gourd', x: 400, y: 345, scale: 1.15 }],
    bubble: '2e geste : PARTAGER !',
    bubbleTone: 'kind',
    effect: 'hearts',
  },
  sp_gentillesse_6: {
    backdrop: 'station_window',
    planetColor: '#A78BFA',
    actors: [
      { kind: 'lea', x: 245, y: 214, mood: 'kind' },
      { kind: 'robot', x: 465, y: 248, facing: 'left', mood: 'sad', afterMood: 'happy' },
    ],
    props: [{ kind: 'heart', x: 400, y: 165 }],
    bubble: '3e geste : RÉCONFORTER !',
    bubbleTone: 'kind',
    effect: 'hearts',
  },
  sp_gentillesse_7: {
    backdrop: 'station_window',
    planetColor: '#34D399',
    actors: [
      { kind: 'eva', x: 235, y: 214, mood: 'happy', waving: true },
      { kind: 'robot', x: 485, y: 248, facing: 'left', mood: 'happy' },
    ],
    bubble: '4e geste : INVITER !',
    bubbleTone: 'kind',
    effect: 'stars',
  },
  sp_gentillesse_8: {
    backdrop: 'station_window',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'kid_pink', x: 245, y: 214, mood: 'talking', afterMood: 'happy' },
      { kind: 'sacha', x: 475, y: 214, facing: 'left', mood: 'happy' },
    ],
    props: [{ kind: 'comet_kind', x: 405, y: 145, label: 'Tu es chouette !' }],
    bubble: '5e geste : UN MOT DOUX !',
    bubbleTone: 'kind',
    effect: 'hearts',
  },
  sp_gentillesse_9: {
    backdrop: 'colorful_planet',
    planetColor: '#F472B6',
    actors: [
      { kind: 'kid_pink', x: 180, y: 214, mood: 'happy' },
      { kind: 'kid_green', x: 345, y: 214, mood: 'happy' },
      { kind: 'milo', x: 515, y: 214, facing: 'left', mood: 'happy' },
    ],
    bubble: 'Toute la station s’illumine !',
    effect: 'stars',
  },
  sp_gentillesse_10: {
    backdrop: 'control_room',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'commander', x: 335, y: 185, facing: 'right' },
      { kind: 'kid_pink', x: 185, y: 214, mood: 'proud' },
    ],
    props: [{ kind: 'star_gold', x: 550, y: 175, scale: 1.4 }],
    bubble: 'Bravo à toute l’équipe !',
    bubbleTone: 'kind',
    effect: 'stars',
  },
  sp_gentillesse_11: {
    backdrop: 'colorful_planet',
    planetColor: '#F472B6',
    actors: [
      { kind: 'lea', x: 215, y: 214, mood: 'happy', waving: true },
      { kind: 'noam', x: 485, y: 214, facing: 'left', mood: 'happy', waving: true },
    ],
    props: [
      { kind: 'heart', x: 240, y: 120 },
      { kind: 'heart', x: 400, y: 95, scale: 1.2 },
      { kind: 'heart', x: 560, y: 130 },
    ],
    bubble: 'Une pluie de gentillesse !',
    effect: 'hearts',
  },
  sp_gentillesse_12: {
    backdrop: 'station_window',
    planetColor: '#F472B6',
    actors: [
      { kind: 'kid_pink', x: 170, y: 214, mood: 'happy', waving: true },
      { kind: 'commander', x: 340, y: 185, facing: 'right' },
      { kind: 'kid_green', x: 525, y: 214, facing: 'left', mood: 'happy', waving: true },
    ],
    bubble: 'La station des cœurs ouverts !',
    bubbleTone: 'kind',
    effect: 'hearts',
  },

  // === 10. REGLES D'OR BASE STELLA ===
  sp_regles_1: {
    backdrop: 'control_room',
    planetColor: '#6366F1',
    actors: [
      { kind: 'milo', x: 190, y: 214, mood: 'happy' },
      { kind: 'lea', x: 495, y: 214, facing: 'left', mood: 'happy' },
    ],
    props: [{ kind: 'rocket', x: 400, y: 110, scale: 0.7 }],
    bubble: 'La base Stella est toute neuve !',
    effect: 'stars',
  },
  sp_regles_2: {
    backdrop: 'station_window',
    planetColor: '#EF4444',
    actors: [
      { kind: 'max', x: 180, y: 216, mood: 'angry' },
      { kind: 'sacha', x: 495, y: 216, facing: 'left', mood: 'scared' },
    ],
    props: [{ kind: 'blocks_scattered', x: 400, y: 365 }],
    bubble: 'Oh là là, quel bazar !',
    bubbleTone: 'bold',
  },
  sp_regles_3: {
    backdrop: 'station_window',
    planetColor: '#EF4444',
    tintOverlay: '#FCA5A5',
    actors: [
      { kind: 'lea', x: 185, y: 216, mood: 'sad' },
      { kind: 'noam', x: 495, y: 216, facing: 'left', mood: 'angry' },
    ],
    bubble: 'Tout le monde parle en même temps !',
    bubbleTone: 'bold',
  },
  sp_regles_4: {
    backdrop: 'control_room',
    planetColor: '#6366F1',
    actors: [
      { kind: 'commander', x: 205, y: 185, facing: 'right' },
      { kind: 'milo', x: 495, y: 214, facing: 'left', mood: 'calm' },
    ],
    props: [{ kind: 'rules_1', x: 410, y: 260 }],
    bubble: 'Inventons les règles d’or ensemble !',
    bubbleTone: 'kind',
  },
  sp_regles_5: {
    backdrop: 'control_room',
    planetColor: '#34D399',
    actors: [{ kind: 'lea', x: 215, y: 214, mood: 'kind' }],
    props: [{ kind: 'rules_1', x: 500, y: 260 }],
    bubble: 'Règle 1 : Respecter chacun !',
    bubbleTone: 'kind',
    effect: 'hearts',
  },
  sp_regles_6: {
    backdrop: 'control_room',
    planetColor: '#38BDF8',
    actors: [{ kind: 'noam', x: 215, y: 214, mood: 'talking' }],
    props: [{ kind: 'rules_2', x: 500, y: 260 }],
    bubble: 'Règle 2 : Écouter à tour de rôle !',
    bubbleTone: 'kind',
    effect: 'sparkles',
  },
  sp_regles_7: {
    backdrop: 'control_room',
    planetColor: '#F5B82E',
    actors: [{ kind: 'sacha', x: 215, y: 214, mood: 'calm' }],
    props: [{ kind: 'rules_3', x: 500, y: 260 }],
    bubble: 'Règle 3 : Marcher calmement !',
    bubbleTone: 'kind',
  },
  sp_regles_8: {
    backdrop: 'control_room',
    planetColor: '#A78BFA',
    actors: [{ kind: 'eva', x: 215, y: 214, mood: 'happy' }],
    props: [{ kind: 'rules_4', x: 500, y: 260 }, { kind: 'blocks_tower', x: 115, y: 365 }],
    bubble: 'Règle 4 : Ranger ensemble !',
    bubbleTone: 'kind',
    effect: 'stars',
  },
  sp_regles_9: {
    backdrop: 'control_room',
    planetColor: '#2DD4BF',
    actors: [{ kind: 'lumi', x: 215, y: 214, mood: 'happy' }],
    props: [{ kind: 'rules_5', x: 500, y: 260 }, { kind: 'walkie', x: 115, y: 320 }],
    bubble: 'Règle 5 : Demander de l’aide !',
    bubbleTone: 'kind',
    effect: 'stars',
  },
  sp_regles_10: {
    backdrop: 'control_room',
    planetColor: '#F5B82E',
    actors: [
      { kind: 'milo', x: 155, y: 214, mood: 'proud' },
      { kind: 'lea', x: 530, y: 214, facing: 'left', mood: 'proud' },
    ],
    props: [{ kind: 'rules_5', x: 400, y: 255 }],
    bubble: 'Chacun signe la belle charte !',
    bubbleTone: 'kind',
    effect: 'stars',
  },
  sp_regles_11: {
    backdrop: 'station_window',
    planetColor: '#34D399',
    actors: [
      { kind: 'milo', x: 185, y: 214, mood: 'happy' },
      { kind: 'robot', x: 350, y: 248, mood: 'happy' },
      { kind: 'lea', x: 515, y: 214, facing: 'left', mood: 'happy' },
    ],
    bubble: 'Quelle belle ambiance dans la base !',
    bubbleTone: 'kind',
    effect: 'hearts',
  },
  sp_regles_12: {
    backdrop: 'star_meadow_planet',
    planetColor: '#6366F1',
    actors: [
      { kind: 'milo', x: 120, y: 214, mood: 'proud', waving: true },
      { kind: 'commander', x: 335, y: 185, facing: 'right' },
      { kind: 'lea', x: 565, y: 214, facing: 'left', mood: 'proud', waving: true },
    ],
    props: [{ kind: 'star_gold', x: 265, y: 130 }, { kind: 'star_gold', x: 535, y: 130 }],
    bubble: 'Champions du vivre-ensemble !',
    bubbleTone: 'kind',
    effect: 'stars',
  },
};

export function SpaceInteractiveScenes({
  sceneKey,
  interacted,
  tapCount,
  onTrigger,
  TouchRing,
}: SpaceInteractiveScenesProps) {
  const cfg = SPACE_SCENES[sceneKey];

  return (
    <g onClick={onTrigger} className="cursor-pointer">
      <SpaceBackdrop
        variant={cfg.backdrop}
        planetColor={cfg.planetColor}
        tintOverlay={cfg.tintOverlay}
      />

      {/* Props behind actors */}
      {cfg.props?.map((prop, idx) => (
        <g key={`${prop.kind}_${idx}`} transform={`translate(${prop.x}, ${prop.y})`}>
          <motion.g
            animate={
              interacted
                ? { y: [0, -10, 0], scale: [1, 1.08, 1] }
                : { y: [0, -3, 0] }
            }
            transition={{
              duration: interacted ? 0.55 : 2.8,
              repeat: interacted ? 0 : Infinity,
              ease: 'easeInOut',
              delay: idx * 0.12,
            }}
          >
            {renderProp(prop, interacted)}
          </motion.g>
        </g>
      ))}

      {/* Characters */}
      {cfg.actors.map((actor, idx) => {
        const effectiveMood = interacted && actor.afterMood ? actor.afterMood : actor.mood ?? 'happy';
        const isDistressed =
          effectiveMood === 'sad' ||
          effectiveMood === 'worried' ||
          effectiveMood === 'scared' ||
          effectiveMood === 'angry' ||
          effectiveMood === 'shy';
        const motionAnim = interacted
          ? effectiveMood === 'scared' || effectiveMood === 'angry'
            ? { x: [0, -3, 3, -2, 0] }
            : isDistressed
              ? { y: [0, -2, 0] }
              : { y: [0, -14, 0] }
          : isDistressed
            ? { y: [0, -1.5, 0] }
            : { y: [0, -4, 0] };

        return (
          <g key={`${actor.kind}_${idx}`} transform={`translate(${actor.x}, ${actor.y})`}>
            <motion.g
              animate={motionAnim}
              transition={{
                duration: interacted ? 0.5 : 2.6,
                repeat: interacted ? 0 : Infinity,
                ease: 'easeInOut',
                delay: idx * 0.15,
              }}
            >
              {renderActor(actor, interacted)}
            </motion.g>
          </g>
        );
      })}

      {/* Pulsing Touch Ring before first tap */}
      {!interacted && (
        <TouchRing
          cx={cfg.touchX ?? 400}
          cy={cfg.touchY ?? 295}
        />
      )}

      {/* Interactive Feedback Effect & Speech Bubble */}
      <AnimatePresence>
        {interacted && (
          <motion.g
            key={tapCount}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            {cfg.bubble && (
              <SpaceSpeechBubble
                x={cfg.bubbleX ?? 400}
                y={cfg.bubbleY ?? 108}
                text={cfg.bubble}
                tone={cfg.bubbleTone ?? 'warm'}
              />
            )}

            {cfg.effect === 'hearts' && (
              <motion.g
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: [0, 1, 0], y: -38 }}
                transition={{ duration: 1.3 }}
              >
                <g transform="translate(210, 175)"><KindHeart color="#EC4899" scale={0.9} /></g>
                <g transform="translate(590, 170)"><KindHeart color="#F43F5E" scale={0.8} /></g>
              </motion.g>
            )}

            {(cfg.effect === 'stars' || cfg.effect === 'sparkles') && (
              <motion.g
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: [0, 1, 0], y: -32 }}
                transition={{ duration: 1.2 }}
              >
                <g transform="translate(175, 165)"><EmotionStar color="#F5B82E" scale={0.75} /></g>
                <g transform="translate(625, 165)"><EmotionStar color="#38BDF8" scale={0.75} /></g>
              </motion.g>
            )}
          </motion.g>
        )}
      </AnimatePresence>
    </g>
  );
}
