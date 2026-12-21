import React from 'react';

export type PetitGuerrierMood =
  | 'happy'
  | 'jumping'
  | 'sad'
  | 'crying'
  | 'angry'
  | 'calm'
  | 'scared'
  | 'safe';

export function VillageBackdrop({
  variant = 'campfire',
  sunlit = true,
}: {
  variant?:
    | 'campfire'
    | 'meadow_tall_grass'
    | 'orchard_crate'
    | 'forest_edge'
    | 'rainy_village'
    | 'river_crossing'
    | 'dusk_meadow'
    | 'cozy_evening';
  sunlit?: boolean;
}) {
  const skyTop =
    variant === 'dusk_meadow'
      ? '#1E1B4B'
      : variant === 'cozy_evening'
        ? '#FBCFE8'
        : variant === 'rainy_village'
          ? '#94A3B8'
          : variant === 'forest_edge' && !sunlit
            ? '#BBD6DB'
            : variant === 'meadow_tall_grass' || variant === 'river_crossing'
              ? '#BAE6FD'
              : '#FDE68A';

  const skyBot =
    variant === 'dusk_meadow'
      ? '#4338CA'
      : variant === 'cozy_evening'
        ? '#FEF3C7'
        : variant === 'rainy_village'
          ? '#CBD5E1'
          : variant === 'forest_edge' && !sunlit
            ? '#E2EFEA'
            : variant === 'meadow_tall_grass' || variant === 'river_crossing'
              ? '#F0F9FF'
              : '#FFFBEB';

  const meadowMain =
    variant === 'dusk_meadow'
      ? '#355E44'
      : variant === 'rainy_village'
        ? '#73AA7E'
        : variant === 'forest_edge' && !sunlit
          ? '#82BA8F'
          : '#95D69B';
  const meadowBack =
    variant === 'dusk_meadow'
      ? '#437354'
      : variant === 'rainy_village'
        ? '#8FBF99'
        : variant === 'forest_edge' && !sunlit
          ? '#70AD80'
          : '#B4E3B2';

  const skyGradId = `pg_sky_${variant}_${sunlit ? 's' : 'm'}`;
  const fireGlowId = `pg_fire_${variant}`;

  return (
    <g>
      <defs>
        <linearGradient id={skyGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="100%" stopColor={skyBot} />
        </linearGradient>
        <radialGradient id={fireGlowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FDE047" stopOpacity="0.48" />
          <stop offset="60%" stopColor="#FB923C" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#FB923C" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Luminous Storybook Sky */}
      <rect x="0" y="0" width="800" height="330" fill={`url(#${skyGradId})`} />

      {/* Dusk twinkling diamond stars + crescent moon */}
      {variant === 'dusk_meadow' && (
        <g opacity="0.9">
          <circle cx="110" cy="64" r="24" fill="#FEF3C7" />
          <circle cx="121" cy="57" r="21" fill="#2A246E" />
          <circle cx="240" cy="48" r="2.8" fill="#FEF08A" />
          <circle cx="342" cy="72" r="2" fill="#FEF9C3" />
          <circle cx="430" cy="52" r="3.2" fill="#FEF08A" />
          <circle cx="536" cy="84" r="2.2" fill="#FBCFE8" />
          <circle cx="620" cy="46" r="3" fill="#FEF08A" />
          <circle cx="715" cy="86" r="2.4" fill="#FEF08A" />
        </g>
      )}

      {/* Radiant Warm Sun with Soft Halo */}
      {sunlit && variant !== 'rainy_village' && variant !== 'dusk_meadow' && (
        <g>
          <circle cx="675" cy="78" r="88" fill="#FDE68A" opacity="0.18" />
          <circle cx="675" cy="78" r="62" fill="#FDE68A" opacity="0.34" />
          <circle cx="675" cy="78" r="42" fill="#FEF08A" />
          <circle cx="663" cy="68" r="12" fill="#FFFFFF" opacity="0.45" />
        </g>
      )}

      {/* Fluffy Layered Clouds */}
      <g opacity={sunlit ? 0.92 : 0.72}>
        <g transform="translate(145, 76)">
          <ellipse cx="0" cy="6" rx="50" ry="18" fill={variant === 'rainy_village' ? '#94A3B8' : variant === 'dusk_meadow' ? '#4F46E5' : '#FFFFFF'} />
          <circle cx="-18" cy="-4" r="20" fill={variant === 'rainy_village' ? '#94A3B8' : variant === 'dusk_meadow' ? '#4F46E5' : '#FFFFFF'} />
          <circle cx="8" cy="-10" r="22" fill={variant === 'rainy_village' ? '#94A3B8' : variant === 'dusk_meadow' ? '#4F46E5' : '#FFFFFF'} />
          <circle cx="30" cy="-2" r="16" fill={variant === 'rainy_village' ? '#94A3B8' : variant === 'dusk_meadow' ? '#4F46E5' : '#FFFFFF'} />
        </g>
        <g transform="translate(422, 58)">
          <ellipse cx="0" cy="5" rx="42" ry="15" fill={variant === 'rainy_village' ? '#94A3B8' : variant === 'dusk_meadow' ? '#4F46E5' : '#FFFFFF'} />
          <circle cx="-14" cy="-3" r="17" fill={variant === 'rainy_village' ? '#94A3B8' : variant === 'dusk_meadow' ? '#4F46E5' : '#FFFFFF'} />
          <circle cx="10" cy="-7" r="19" fill={variant === 'rainy_village' ? '#94A3B8' : variant === 'dusk_meadow' ? '#4F46E5' : '#FFFFFF'} />
        </g>
      </g>

      {/* Distant Pastel Mountain/Hill Layer */}
      <path d="M 0 252 Q 160 198 340 242 Q 560 190 800 236 L 800 340 L 0 340 Z" fill={meadowBack} opacity="0.72" />
      <path d="M 0 272 Q 200 218 420 264 T 800 250 L 800 340 L 0 340 Z" fill={meadowBack} />
      <path d="M 0 272 Q 200 218 420 264 T 800 250" fill="none" stroke="#FFFFFF" strokeWidth="3.5" opacity="0.35" />

      {/* Charming Gaulish Thatched Cottages with Warm Windows & Chimney Smoke */}
      <g transform="translate(76, 174)">
        <path d="M 68 8 Q 76 -4 68 -14 Q 60 -24 72 -32" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
        <rect x="62" y="14" width="12" height="20" rx="3" fill="#A67C52" stroke="#7C4D2B" strokeWidth="2" />
        <rect x="14" y="42" width="74" height="54" rx="8" fill="#FAF0DC" stroke="#A67C52" strokeWidth="2.5" />
        <path d="M 0 49 L 51 8 L 102 49 Z" fill="#D99B52" stroke="#9C662C" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M 22 46 L 51 18 L 80 46" fill="none" stroke="#B45309" strokeWidth="2" opacity="0.35" />
        <rect x="40" y="64" width="22" height="32" rx="6" fill="#8D5B3A" stroke="#5C3820" strokeWidth="2" />
        <circle cx="56" cy="80" r="2.2" fill="#FDE68A" />
        <circle cx="28" cy="64" r="8" fill="#FEF08A" stroke="#A67C52" strokeWidth="2" />
      </g>
      {variant !== 'forest_edge' && (
        <g transform="translate(612, 184)">
          <rect x="12" y="38" width="66" height="48" rx="8" fill="#FAF0DC" stroke="#A67C52" strokeWidth="2.5" />
          <path d="M 0 45 L 45 9 L 90 45 Z" fill="#C97B3A" stroke="#8C4F20" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="36" y="58" width="18" height="28" rx="5" fill="#8D5B3A" stroke="#5C3820" strokeWidth="2" />
          <circle cx="64" cy="58" r="7" fill="#FEF08A" stroke="#A67C52" strokeWidth="1.8" />
        </g>
      )}

      {/* Meadow Ground with Sunlit Glade */}
      <rect x="0" y="305" width="800" height="195" fill={meadowMain} />
      <ellipse cx="400" cy="408" rx="368" ry="76" fill="#C2ECC0" opacity="0.72" />

      {/* Variant specific scenery */}
      {variant === 'campfire' && (
        <g>
          {/* Warm glowing village campfire */}
          <g transform="translate(385, 345)">
            <circle cx="15" cy="22" r="88" fill={`url(#${fireGlowId})`} />
            <ellipse cx="15" cy="48" rx="64" ry="18" fill="#6D9168" opacity="0.38" />
            <rect x="-18" y="34" width="66" height="12" rx="5" fill="#7C4D2B" transform="rotate(-12 15 40)" />
            <rect x="-18" y="34" width="66" height="12" rx="5" fill="#633A1D" transform="rotate(14 15 40)" />
            <circle cx="-26" cy="44" r="9.5" fill="#94A3B8" stroke="#64748B" strokeWidth="2" />
            <circle cx="-8" cy="50" r="10.5" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
            <circle cx="16" cy="52" r="10.5" fill="#94A3B8" stroke="#64748B" strokeWidth="2" />
            <circle cx="38" cy="50" r="10" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
            <circle cx="54" cy="43" r="9.5" fill="#94A3B8" stroke="#64748B" strokeWidth="2" />
            <path d="M 15 -24 C 34 -2, 40 22, 15 39 C -10 22, -4 -2, 15 -24 Z" fill="#F97316" />
            <path d="M 15 -8 C 27 8, 30 24, 15 36 C 0 24, 3 8, 15 -8 Z" fill="#FACC15" />
            <path d="M 15 6 C 21 15, 22 26, 15 34 C 8 26, 9 15, 15 6 Z" fill="#FEF9C3" />
          </g>
        </g>
      )}

      {variant === 'meadow_tall_grass' && (
        <g>
          <g transform="translate(80, 95)">
            <ellipse cx="34" cy="266" rx="46" ry="10" fill="#276749" opacity="0.2" />
            <path d="M 18 140 Q 24 215 10 265 L 58 265 Q 44 215 50 140 Z" fill="#8D5B3A" stroke="#633D24" strokeWidth="2.5" />
            <circle cx="0" cy="95" r="46" fill="#2F855A" stroke="#1E5C3D" strokeWidth="2.5" />
            <circle cx="68" cy="98" r="44" fill="#2F855A" stroke="#1E5C3D" strokeWidth="2.5" />
            <circle cx="34" cy="52" r="56" fill="#38A169" stroke="#1E5C3D" strokeWidth="2.5" />
            <circle cx="18" cy="34" r="18" fill="#68D391" opacity="0.48" />
          </g>
          <TallGrassCluster x={470} y={375} />
          <TallGrassCluster x={580} y={355} />
          <TallGrassCluster x={665} y={395} />
        </g>
      )}

      {variant === 'orchard_crate' && (
        <g>
          <g transform="translate(95, 70)">
            <ellipse cx="45" cy="292" rx="52" ry="11" fill="#276749" opacity="0.2" />
            <path d="M 28 155 Q 34 235 20 290 L 70 290 Q 56 235 62 155 Z" fill="#8D5B3A" stroke="#633D24" strokeWidth="2.5" />
            <circle cx="8" cy="105" r="52" fill="#2F855A" stroke="#1E5C3D" strokeWidth="2.5" />
            <circle cx="84" cy="108" r="50" fill="#2F855A" stroke="#1E5C3D" strokeWidth="2.5" />
            <circle cx="46" cy="58" r="58" fill="#38A169" stroke="#1E5C3D" strokeWidth="2.5" />
            <circle cx="28" cy="40" r="18" fill="#68D391" opacity="0.45" />
            <circle cx="24" cy="86" r="9.5" fill="#DC2626" stroke="#991B1B" strokeWidth="1.5" />
            <circle cx="21" cy="83" r="2.5" fill="#FFFFFF" opacity="0.65" />
            <circle cx="66" cy="72" r="9.5" fill="#DC2626" stroke="#991B1B" strokeWidth="1.5" />
            <circle cx="63" cy="69" r="2.5" fill="#FFFFFF" opacity="0.65" />
            <circle cx="52" cy="116" r="9" fill="#DC2626" stroke="#991B1B" strokeWidth="1.5" />
            <circle cx="49" cy="113" r="2.4" fill="#FFFFFF" opacity="0.65" />
          </g>
          <path d="M 150 435 Q 400 390 690 442 L 730 480 Q 400 430 120 475 Z" fill="#EAD4A8" opacity="0.78" />
        </g>
      )}

      {variant === 'forest_edge' && (
        <g>
          <g transform="translate(555, 65)">
            <rect x="42" y="135" width="26" height="145" rx="6" fill="#7C4D2B" stroke="#543219" strokeWidth="2.5" />
            <rect x="135" y="125" width="28" height="160" rx="6" fill="#7C4D2B" stroke="#543219" strokeWidth="2.5" />
            <circle cx="55" cy="95" r="58" fill="#1E5C3D" stroke="#144029" strokeWidth="2.5" />
            <circle cx="150" cy="85" r="64" fill="#1E5C3D" stroke="#144029" strokeWidth="2.5" />
            <circle cx="102" cy="55" r="56" fill="#276749" stroke="#144029" strokeWidth="2.5" />
            <circle cx="88" cy="38" r="18" fill="#48BB78" opacity="0.4" />
            <circle cx="185" cy="128" r="46" fill="#2F855A" />
          </g>
          <g transform="translate(570, 315)">
            <circle cx="-26" cy="16" r="30" fill="#2F855A" stroke="#1E5C3D" strokeWidth="2.5" />
            <circle cx="28" cy="18" r="28" fill="#2F855A" stroke="#1E5C3D" strokeWidth="2.5" />
            <circle cx="0" cy="2" r="34" fill="#38A169" stroke="#1E5C3D" strokeWidth="2.5" />
          </g>
        </g>
      )}

      {/* Richer Meadow Wildflowers */}
      {[
        { x: 220, y: 452, p: '#FFFFFF' },
        { x: 312, y: 468, p: '#FDE68A' },
        { x: 535, y: 462, p: '#FFFFFF' },
        { x: 645, y: 446, p: '#FBCFE8' },
      ].map((f, i) => (
        <g key={i} transform={`translate(${f.x}, ${f.y})`}>
          <circle cx="-4" cy="0" r="3.5" fill={f.p} />
          <circle cx="4" cy="0" r="3.5" fill={f.p} />
          <circle cx="0" cy="-4" r="3.5" fill={f.p} />
          <circle cx="0" cy="4" r="3.5" fill={f.p} />
          <circle cx="0" cy="0" r="2.6" fill="#F59E0B" />
        </g>
      ))}
    </g>
  );
}

export function TallGrassCluster({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path
        d="M -26 24 Q -32 -12 -18 -26 Q -14 0 -10 24 Z"
        fill="#48BB78"
        stroke="#276749"
        strokeWidth="2"
      />
      <path
        d="M -10 24 Q -6 -24 6 -36 Q 8 -6 6 24 Z"
        fill="#38A169"
        stroke="#276749"
        strokeWidth="2"
      />
      <path
        d="M 8 24 Q 18 -14 30 -24 Q 24 4 20 24 Z"
        fill="#48BB78"
        stroke="#276749"
        strokeWidth="2"
      />
    </g>
  );
}

export function PetitGuerrierCharacter({
  mood = 'happy',
  facing = 'right',
  sitting = false,
  holdingShield = false,
  holdingFlower = false,
  holdingApple = false,
}: {
  mood?: PetitGuerrierMood;
  facing?: 'right' | 'left';
  sitting?: boolean;
  holdingShield?: boolean;
  holdingFlower?: boolean;
  holdingApple?: boolean;
}) {
  const isAngry = mood === 'angry';
  const isSad = mood === 'sad' || mood === 'crying';
  const isScared = mood === 'scared';
  const isJumping = mood === 'jumping';

  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-120, 0)' : undefined}>
      {/* Ground shadow */}
      <ellipse cx="60" cy="148" rx="34" ry="8" fill="#276749" opacity="0.22" />

      {/* Flowing little ochre/rust cape with inner fold shadow */}
      <path
        d="M 38 74 Q 18 104 24 130 Q 42 128 58 122 L 56 76 Z"
        fill="#C2410C"
        stroke="#7C2D12"
        strokeWidth="2.4"
      />
      <path
        d="M 35 80 Q 25 104 29 124"
        fill="none"
        stroke="#EA580C"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M 46 84 Q 42 104 44 120"
        fill="none"
        stroke="#9A3412"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* Legs / Boots */}
      {sitting ? (
        <g>
          <rect x="44" y="122" width="32" height="14" rx="7" fill="#5B4636" stroke="#3E2723" strokeWidth="1.5" />
          <ellipse cx="80" cy="129" rx="10" ry="7" fill="#7C4D2B" stroke="#4A2E19" strokeWidth="2" />
          <ellipse cx="78" cy="126.5" rx="4.5" ry="2" fill="#A46B3E" opacity="0.65" />
        </g>
      ) : (
        <g>
          <rect x="42" y="114" width="12" height="24" rx="5" fill="#FDE3C8" stroke="#E2B28A" strokeWidth="1.2" />
          <rect x="66" y="114" width="12" height="24" rx="5" fill="#FDE3C8" stroke="#E2B28A" strokeWidth="1.2" />
          <ellipse cx="48" cy="139" rx="10.5" ry="6.8" fill="#7C4D2B" stroke="#4A2E19" strokeWidth="2" />
          <ellipse cx="46" cy="136.5" rx="4.5" ry="1.8" fill="#B57B4C" opacity="0.65" />
          <ellipse cx="72" cy="139" rx="10.5" ry="6.8" fill="#7C4D2B" stroke="#4A2E19" strokeWidth="2" />
          <ellipse cx="70" cy="136.5" rx="4.5" ry="1.8" fill="#B57B4C" opacity="0.65" />
        </g>
      )}

      {/* Tunic with woven hem & soft side shading */}
      <path
        d="M 36 74 Q 60 66 84 74 L 90 118 Q 60 124 30 118 Z"
        fill="#2F855A"
        stroke="#1E5C3D"
        strokeWidth="2.6"
      />
      <path
        d="M 73 73 L 84 74 L 90 118 Q 80 121 71 120 Z"
        fill="#1E5C3D"
        opacity="0.18"
      />
      <path
        d="M 32 112 Q 60 118 88 112"
        fill="none"
        stroke="#FDE68A"
        strokeWidth="2"
        strokeDasharray="4 4"
        opacity="0.7"
      />
      {/* Leather belt with stitched edges & golden buckle */}
      <rect x="33" y="96" width="54" height="8.5" rx="3" fill="#7C4D2B" stroke="#4A2E19" strokeWidth="1.8" />
      <line x1="36" y1="100.2" x2="84" y2="100.2" stroke="#D99B52" strokeWidth="1" strokeDasharray="3 3" opacity="0.65" />
      <rect x="53.5" y="93.5" width="13" height="13" rx="3" fill="#F59E0B" stroke="#92400E" strokeWidth="1.8" />
      <rect x="56.5" y="96.5" width="7" height="7" rx="1.5" fill="#FDE68A" stroke="#B45309" strokeWidth="1" />
      {/* Cape clasp */}
      <circle cx="48" cy="75" r="4" fill="#FBBF24" stroke="#92400E" strokeWidth="1.4" />
      <circle cx="47" cy="74" r="1.2" fill="#FFFBEB" />

      {/* Arms */}
      {isAngry ? (
        <g>
          {/* Clenched fists at sides */}
          <path d="M 36 80 L 22 96" stroke="#2F855A" strokeWidth="13" strokeLinecap="round" />
          <path d="M 36 80 L 22 96" stroke="#FDE3C8" strokeWidth="9.5" strokeLinecap="round" />
          <circle cx="21" cy="99" r="7" fill="#FDE3C8" stroke="#C58B5B" strokeWidth="2" />
          <path d="M 84 80 L 98 96" stroke="#2F855A" strokeWidth="13" strokeLinecap="round" />
          <path d="M 84 80 L 98 96" stroke="#FDE3C8" strokeWidth="9.5" strokeLinecap="round" />
          <circle cx="99" cy="99" r="7" fill="#FDE3C8" stroke="#C58B5B" strokeWidth="2" />
        </g>
      ) : isJumping ? (
        <g>
          <path d="M 38 80 L 18 60" stroke="#FDE3C8" strokeWidth="11" strokeLinecap="round" />
          <circle cx="17" cy="58" r="6.8" fill="#FDE3C8" stroke="#E2B28A" strokeWidth="1.2" />
          <path d="M 82 80 L 102 60" stroke="#FDE3C8" strokeWidth="11" strokeLinecap="round" />
          <circle cx="103" cy="58" r="6.8" fill="#FDE3C8" stroke="#E2B28A" strokeWidth="1.2" />
        </g>
      ) : isSad ? (
        <g>
          {/* Dropped shoulders & arms */}
          <path d="M 38 82 L 32 108" stroke="#FDE3C8" strokeWidth="10" strokeLinecap="round" />
          <circle cx="32" cy="110" r="6.2" fill="#FDE3C8" stroke="#E2B28A" strokeWidth="1.2" />
          <path d="M 82 82 L 88 108" stroke="#FDE3C8" strokeWidth="10" strokeLinecap="round" />
          <circle cx="88" cy="110" r="6.2" fill="#FDE3C8" stroke="#E2B28A" strokeWidth="1.2" />
        </g>
      ) : (
        <g>
          <path d="M 38 80 L 24 98" stroke="#FDE3C8" strokeWidth="10" strokeLinecap="round" />
          <circle cx="23" cy="100" r="6.2" fill="#FDE3C8" stroke="#E2B28A" strokeWidth="1.2" />
          <path d="M 82 80 L 97 94" stroke="#FDE3C8" strokeWidth="10" strokeLinecap="round" />
          <circle cx="99" cy="95" r="6.2" fill="#FDE3C8" stroke="#E2B28A" strokeWidth="1.2" />
        </g>
      )}

      {/* Optional held props */}
      {holdingShield && (
        <g transform="translate(8, 80) scale(0.55)">
          <WoodenShield />
        </g>
      )}
      {holdingFlower && (
        <g transform="translate(95, 72) scale(0.65)">
          <YellowFlower />
        </g>
      )}
      {holdingApple && (
        <g transform="translate(92, 82) scale(0.55)">
          <RedApple />
        </g>
      )}

      {/* Braids behind head with golden ties */}
      <path d="M 32 54 Q 20 72 26 88" fill="none" stroke="#92400E" strokeWidth="8.5" strokeLinecap="round" />
      <path d="M 32 54 Q 21 72 26 86" fill="none" stroke="#D97706" strokeWidth="4" strokeLinecap="round" opacity="0.65" />
      <ellipse cx="26" cy="84" rx="4.5" ry="2.2" fill="#FBBF24" stroke="#92400E" strokeWidth="1" />
      <path d="M 88 54 Q 100 72 94 88" fill="none" stroke="#92400E" strokeWidth="8.5" strokeLinecap="round" />
      <path d="M 88 54 Q 99 72 94 86" fill="none" stroke="#D97706" strokeWidth="4" strokeLinecap="round" opacity="0.65" />
      <ellipse cx="94" cy="84" rx="4.5" ry="2.2" fill="#FBBF24" stroke="#92400E" strokeWidth="1" />

      {/* Little ears */}
      <circle cx="32" cy="51" r="5" fill="#FDE3C8" stroke="#D9A87E" strokeWidth="1.6" />
      <circle cx="88" cy="51" r="5" fill="#FDE3C8" stroke="#D9A87E" strokeWidth="1.6" />

      {/* Head with warm inner shading */}
      <circle cx="60" cy="48" r="28" fill="#FDE3C8" stroke="#D9A87E" strokeWidth="2.4" />
      <path d="M 38 66 Q 60 80 82 66 Q 74 75 60 76 Q 46 75 38 66 Z" fill="#F5C9A0" opacity="0.45" />

      {/* Rosy / Red angry cheeks */}
      <ellipse
        cx="40"
        cy="54"
        rx={isAngry ? 8.5 : 6.2}
        ry={isAngry ? 5.5 : 3.8}
        fill={isAngry ? '#EF4444' : '#F48B82'}
        opacity={isAngry ? 0.65 : 0.48}
      />
      <ellipse
        cx="80"
        cy="54"
        rx={isAngry ? 8.5 : 6.2}
        ry={isAngry ? 5.5 : 3.8}
        fill={isAngry ? '#EF4444' : '#F48B82'}
        opacity={isAngry ? 0.65 : 0.48}
      />
      {/* Cute tiny nose */}
      <path d="M 59 52 Q 61 54 59.5 55.5" fill="none" stroke="#D9A87E" strokeWidth="1.6" strokeLinecap="round" />

      {/* Warm hair fringe with golden sheen */}
      <path
        d="M 33 38 Q 48 25 62 34 Q 76 25 87 38 Q 74 21 60 21 Q 44 21 33 38 Z"
        fill="#B45309"
      />
      <path
        d="M 38 33 Q 48 26 57 31"
        fill="none"
        stroke="#F59E0B"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Cute winged metallic-bronze Gaulish helmet cap */}
      <g>
        <path
          d="M 31 35 C 31 11, 89 11, 89 35 Z"
          fill="#94A3B8"
          stroke="#475569"
          strokeWidth="2.4"
        />
        <path
          d="M 38 30 C 40 18, 52 14, 62 15 C 50 18, 43 23, 41 31 Z"
          fill="#E2E8F0"
          opacity="0.65"
        />
        <path
          d="M 75 18 C 82 22, 85 28, 86 33 L 78 33 C 77 27, 75 22, 71 17 Z"
          fill="#64748B"
          opacity="0.3"
        />
        <circle cx="60" cy="14" r="3.5" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
        <rect x="29" y="31" width="62" height="7" rx="3.5" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
        <line x1="36" y1="33.5" x2="82" y2="33.5" stroke="#FEF3C7" strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
        {/* Layered white feather wings on sides of helmet */}
        <path d="M 31 28 Q 14 14 19 4 Q 28 14 34 22 Z" fill="#FFFDF9" stroke="#CBD5E1" strokeWidth="1.8" />
        <path d="M 28 24 Q 20 15 21 9" fill="none" stroke="#E2E8F0" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M 89 28 Q 106 14 101 4 Q 92 14 86 22 Z" fill="#FFFDF9" stroke="#CBD5E1" strokeWidth="1.8" />
        <path d="M 92 24 Q 100 15 99 9" fill="none" stroke="#E2E8F0" strokeWidth="1.3" strokeLinecap="round" />
      </g>

      {/* Eyes & Eyebrows with double specular catchlights */}
      {isScared ? (
        <g>
          <circle cx="49" cy="48" r="6.2" fill="#FFFFFF" stroke="#2B2520" strokeWidth="1.8" />
          <circle cx="49" cy="48" r="3" fill="#2B2520" />
          <circle cx="50.2" cy="46.8" r="1.2" fill="#FFFFFF" />
          <circle cx="71" cy="48" r="6.2" fill="#FFFFFF" stroke="#2B2520" strokeWidth="1.8" />
          <circle cx="71" cy="48" r="3" fill="#2B2520" />
          <circle cx="72.2" cy="46.8" r="1.2" fill="#FFFFFF" />
          <path d="M 43 39 Q 49 35 55 39" fill="none" stroke="#5B3A1E" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 65 39 Q 71 35 77 39" fill="none" stroke="#5B3A1E" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <circle cx="49" cy="48" r="4.1" fill="#2B2520" />
          <circle cx="50.3" cy="46.6" r="1.45" fill="#FFFFFF" />
          <circle cx="48" cy="49.5" r="0.7" fill="#FFFFFF" opacity="0.8" />
          <circle cx="71" cy="48" r="4.1" fill="#2B2520" />
          <circle cx="72.3" cy="46.6" r="1.45" fill="#FFFFFF" />
          <circle cx="70" cy="49.5" r="0.7" fill="#FFFFFF" opacity="0.8" />
          {isAngry && (
            <g>
              <line x1="42" y1="39" x2="55" y2="44" stroke="#5B3A1E" strokeWidth="3" strokeLinecap="round" />
              <line x1="78" y1="39" x2="65" y2="44" stroke="#5B3A1E" strokeWidth="3" strokeLinecap="round" />
            </g>
          )}
          {isSad && (
            <g>
              <line x1="42" y1="43" x2="54" y2="40" stroke="#5B3A1E" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="78" y1="43" x2="66" y2="40" stroke="#5B3A1E" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}

      {/* Tear when crying */}
      {mood === 'crying' && (
        <g>
          <path
            d="M 74 52 C 74 52, 79 59, 76 63 C 73 66, 69 62, 74 52 Z"
            fill="#60A5FA"
            stroke="#2563EB"
            strokeWidth="1.2"
          />
          <circle cx="74" cy="59" r="1.2" fill="#FFFFFF" opacity="0.9" />
        </g>
      )}

      {/* Mouth */}
      {isAngry ? (
        <path d="M 52 63 Q 60 57 68 63" fill="none" stroke="#7C2D12" strokeWidth="2.8" strokeLinecap="round" />
      ) : isSad ? (
        <path d="M 53 63 Q 60 58 67 63" fill="none" stroke="#4A3525" strokeWidth="2.5" strokeLinecap="round" />
      ) : isScared ? (
        <ellipse cx="60" cy="62" rx="4.5" ry="5.5" fill="#7C2D12" />
      ) : mood === 'calm' || mood === 'safe' ? (
        <path d="M 52 59 Q 60 65 68 59" fill="none" stroke="#4A3525" strokeWidth="2.5" strokeLinecap="round" />
      ) : (
        <path d="M 49 58 Q 60 69 71 58" fill="none" stroke="#4A3525" strokeWidth="2.8" strokeLinecap="round" />
      )}
    </g>
  );
}

export function WoodenShield({ scale = 1, rotation = 0 }: { scale?: number; rotation?: number }) {
  return (
    <g transform={`scale(${scale}) rotate(${rotation})`}>
      <circle cx="0" cy="0" r="34" fill="#B45309" stroke="#78350F" strokeWidth="3.5" />
      <circle cx="0" cy="0" r="27" fill="#D97706" stroke="#92400E" strokeWidth="2" />
      <line x1="-26" y1="-8" x2="26" y2="-8" stroke="#92400E" strokeWidth="1.8" opacity="0.55" />
      <line x1="-26" y1="8" x2="26" y2="8" stroke="#92400E" strokeWidth="1.8" opacity="0.55" />
      <circle cx="0" cy="0" r="10" fill="#CBD5E1" stroke="#475569" strokeWidth="2.5" />
      <circle cx="-2" cy="-2" r="3" fill="#FFFFFF" opacity="0.7" />
    </g>
  );
}

export function VillageDrum({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <ellipse cx="0" cy="34" rx="40" ry="10" fill="#276749" opacity="0.2" />
      {/* Wooden cylinder */}
      <path d="M -34 -8 L -30 28 Q 0 38 30 28 L 34 -8 Z" fill="#B45309" stroke="#78350F" strokeWidth="2.8" />
      {/* Zigzag rope */}
      <polyline
        points="-32,-2 -20,28 -8,-2 4,28 16,-2 28,28 32,-2"
        fill="none"
        stroke="#FDE68A"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Drumhead */}
      <ellipse cx="0" cy="-8" rx="34" ry="12" fill="#FEF3C7" stroke="#92400E" strokeWidth="2.8" />
      <ellipse cx="0" cy="-8" rx="22" ry="7" fill="none" stroke="#F59E0B" strokeWidth="1.8" strokeDasharray="4 4" />
      {/* Drumsticks */}
      <line x1="-24" y1="-30" x2="-4" y2="-10" stroke="#7C4D2B" strokeWidth="4" strokeLinecap="round" />
      <circle cx="-4" cy="-10" r="5" fill="#FDE68A" stroke="#92400E" strokeWidth="1.8" />
      <line x1="24" y1="-30" x2="6" y2="-10" stroke="#7C4D2B" strokeWidth="4" strokeLinecap="round" />
      <circle cx="6" cy="-10" r="5" fill="#FDE68A" stroke="#92400E" strokeWidth="1.8" />
    </g>
  );
}

export function FlowerCrown({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <ellipse cx="0" cy="0" rx="28" ry="11" fill="none" stroke="#2F855A" strokeWidth="6" />
      {[
        { x: -24, y: 0, c: '#FACC15' },
        { x: -12, y: -9, c: '#F472B6' },
        { x: 2, y: -11, c: '#FDE047' },
        { x: 16, y: -8, c: '#FB923C' },
        { x: 25, y: 1, c: '#FACC15' },
        { x: 10, y: 10, c: '#F472B6' },
        { x: -10, y: 10, c: '#FFFDF9' },
      ].map((f, idx) => (
        <g key={idx} transform={`translate(${f.x}, ${f.y})`}>
          <circle cx="0" cy="0" r="6.5" fill={f.c} stroke="#B45309" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="2.2" fill="#92400E" />
        </g>
      ))}
    </g>
  );
}

export function YellowFlower({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <path d="M 0 0 Q 2 18 0 36" fill="none" stroke="#2F855A" strokeWidth="4.5" strokeLinecap="round" />
      <ellipse cx="-8" cy="22" rx="8" ry="4" fill="#38A169" transform="rotate(-25 -8 22)" />
      <circle cx="0" cy="-10" r="7" fill="#FACC15" />
      <circle cx="10" cy="-2" r="7" fill="#FACC15" />
      <circle cx="6" cy="9" r="7" fill="#FACC15" />
      <circle cx="-6" cy="9" r="7" fill="#FACC15" />
      <circle cx="-10" cy="-2" r="7" fill="#FACC15" />
      <circle cx="0" cy="0" r="6" fill="#D97706" />
    </g>
  );
}

export function FruitBasket({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <ellipse cx="0" cy="36" rx="44" ry="10" fill="#276749" opacity="0.2" />
      {/* Fruits piled high */}
      <circle cx="-18" cy="-8" r="12" fill="#DC2626" stroke="#991B1B" strokeWidth="2" />
      <circle cx="0" cy="-14" r="13" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
      <circle cx="18" cy="-8" r="12" fill="#DC2626" stroke="#991B1B" strokeWidth="2" />
      <circle cx="-8" cy="-2" r="11" fill="#7C3AED" stroke="#5B21B6" strokeWidth="2" />
      <circle cx="10" cy="-2" r="11" fill="#16A34A" stroke="#166534" strokeWidth="2" />
      {/* Woven basket */}
      <path d="M -36 0 L -26 32 Q 0 38 26 32 L 36 0 Z" fill="#D99B52" stroke="#92400E" strokeWidth="2.8" />
      <line x1="-32" y1="10" x2="32" y2="10" stroke="#92400E" strokeWidth="2" />
      <line x1="-29" y1="21" x2="29" y2="21" stroke="#92400E" strokeWidth="2" />
    </g>
  );
}

export function DruidessCharacter({ facing = 'left' }: { facing?: 'right' | 'left' }) {
  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-120, 0)' : undefined}>
      <ellipse cx="60" cy="154" rx="34" ry="8" fill="#276749" opacity="0.22" />
      {/* White & sage tunic dress with soft hem fold */}
      <path d="M 38 72 Q 60 66 82 72 L 94 146 Q 60 154 26 146 Z" fill="#FFFDF9" stroke="#CBD5E1" strokeWidth="2.4" />
      <path d="M 70 72 L 82 72 L 94 146 Q 80 151 66 151 Z" fill="#E2E8F0" opacity="0.4" />
      <path d="M 34 74 Q 60 95 86 74 L 82 104 Q 60 112 38 104 Z" fill="#48BB78" stroke="#2F855A" strokeWidth="1.6" opacity="0.9" />
      <path d="M 36 141 Q 60 148 84 141" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 4" opacity="0.7" />
      {/* Arms */}
      <path d="M 36 80 L 24 102" stroke="#FDE3C8" strokeWidth="9" strokeLinecap="round" />
      <path d="M 84 80 L 98 96" stroke="#FDE3C8" strokeWidth="9" strokeLinecap="round" />
      {/* Layered silver hair */}
      <path d="M 32 45 Q 23 85 29 116" fill="none" stroke="#94A3B8" strokeWidth="10" strokeLinecap="round" />
      <path d="M 32 45 Q 25 82 30 112" fill="none" stroke="#E2E8F0" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
      <path d="M 88 45 Q 97 85 91 116" fill="none" stroke="#94A3B8" strokeWidth="10" strokeLinecap="round" />
      <path d="M 88 45 Q 95 82 90 112" fill="none" stroke="#E2E8F0" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
      {/* Head */}
      <circle cx="60" cy="46" r="24" fill="#FDE3C8" stroke="#D9A87E" strokeWidth="2.2" />
      <ellipse cx="44" cy="52" rx="5" ry="3" fill="#F48B82" opacity="0.45" />
      <ellipse cx="76" cy="52" rx="5" ry="3" fill="#F48B82" opacity="0.45" />
      {/* Soft top hair */}
      <path d="M 36 42 Q 44 20 60 20 Q 76 20 84 42 Q 72 28 60 30 Q 48 28 36 42 Z" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.2" />
      {/* Golden leaf wreath with glowing jewel */}
      <path d="M 38 30 Q 60 22 82 30" fill="none" stroke="#F59E0B" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="46" cy="26" r="4" fill="#22C55E" stroke="#15803D" strokeWidth="1" />
      <circle cx="60" cy="23.5" r="4.5" fill="#FACC15" stroke="#B45309" strokeWidth="1.2" />
      <circle cx="60" cy="23.5" r="9" fill="#FEF08A" opacity="0.28" />
      <circle cx="74" cy="26" r="4" fill="#22C55E" stroke="#15803D" strokeWidth="1" />
      {/* Friendly eyes & warm smile */}
      <circle cx="51" cy="46" r="3.4" fill="#2B2520" />
      <circle cx="52.2" cy="44.8" r="1.2" fill="#FFFFFF" />
      <circle cx="69" cy="46" r="3.4" fill="#2B2520" />
      <circle cx="70.2" cy="44.8" r="1.2" fill="#FFFFFF" />
      <path d="M 52 55 Q 60 62 68 55" fill="none" stroke="#4A3525" strokeWidth="2.3" strokeLinecap="round" />
    </g>
  );
}

export function OldBardCharacter({ facing = 'right' }: { facing?: 'right' | 'left' }) {
  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-120, 0)' : undefined}>
      <ellipse cx="60" cy="154" rx="34" ry="8" fill="#276749" opacity="0.22" />
      {/* Long amber/brown tunic with cream sash */}
      <path d="M 36 74 Q 60 68 84 74 L 92 146 Q 60 154 28 146 Z" fill="#B45309" stroke="#78350F" strokeWidth="2.4" />
      <path d="M 70 73 L 84 74 L 92 146 Q 80 151 67 151 Z" fill="#78350F" opacity="0.22" />
      <path d="M 40 74 L 78 118 L 72 126 L 36 82 Z" fill="#FDE68A" opacity="0.55" />
      <rect x="33" y="106" width="54" height="7" rx="3" fill="#78350F" stroke="#451A03" strokeWidth="1.2" />
      <rect x="55" y="104.5" width="10" height="10" rx="2" fill="#FBBF24" stroke="#92400E" strokeWidth="1.2" />
      {/* Gleaming wooden lyre held gently */}
      <g transform="translate(88, 92)">
        <ellipse cx="0" cy="4" rx="16" ry="20" fill="#FEF08A" opacity="0.2" />
        <path d="M -8 18 C -14 0, -10 -14, -4 -14 M 8 18 C 14 0, 10 -14, 4 -14" fill="none" stroke="#F59E0B" strokeWidth="3.8" />
        <ellipse cx="0" cy="18" rx="11" ry="7" fill="#D97706" stroke="#78350F" strokeWidth="2" />
        <ellipse cx="-2" cy="16" rx="5" ry="2" fill="#FBBF24" opacity="0.6" />
        <line x1="-6" y1="-12" x2="6" y2="-12" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="-3" y1="-12" x2="-3" y2="12" stroke="#FFFBEB" strokeWidth="1.2" />
        <line x1="0" y1="-12" x2="0" y2="12" stroke="#FFFBEB" strokeWidth="1.2" />
        <line x1="3" y1="-12" x2="3" y2="12" stroke="#FFFBEB" strokeWidth="1.2" />
      </g>
      {/* Head & soft layered white beard */}
      <circle cx="60" cy="46" r="24" fill="#FDE3C8" stroke="#D9A87E" strokeWidth="2.2" />
      <ellipse cx="44" cy="49" rx="4.5" ry="2.8" fill="#F48B82" opacity="0.45" />
      <ellipse cx="76" cy="49" rx="4.5" ry="2.8" fill="#F48B82" opacity="0.45" />
      <path d="M 38 48 Q 60 94 82 48 Q 68 62 52 62 Z" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="2" />
      <path d="M 46 60 Q 60 80 74 60" fill="none" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <path d="M 36 36 Q 60 17 84 36" fill="none" stroke="#CBD5E1" strokeWidth="9.5" strokeLinecap="round" />
      <path d="M 44 27 Q 60 20 74 26" fill="none" stroke="#F8FAFC" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      <circle cx="51" cy="44" r="3.3" fill="#2B2520" />
      <circle cx="52.1" cy="42.9" r="1.15" fill="#FFFFFF" />
      <circle cx="69" cy="44" r="3.3" fill="#2B2520" />
      <circle cx="70.1" cy="42.9" r="1.15" fill="#FFFFFF" />
      <path d="M 54 53 Q 60 58 66 53" fill="none" stroke="#4A3525" strokeWidth="2.2" strokeLinecap="round" />
    </g>
  );
}

export function FluffyDog({ facing = 'left' }: { facing?: 'right' | 'left' }) {
  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-76, 0)' : undefined}>
      <ellipse cx="38" cy="64" rx="26" ry="7" fill="#276749" opacity="0.22" />
      {/* Fluffy wagging tail */}
      <path d="M 16 44 Q 4 30 12 22" fill="none" stroke="#D99B52" strokeWidth="7.5" strokeLinecap="round" />
      <path d="M 15 41 Q 6 31 12 24" fill="none" stroke="#FDE68A" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      {/* Fluffy body with tummy patch */}
      <ellipse cx="34" cy="46" rx="20" ry="15" fill="#FDE68A" stroke="#B45309" strokeWidth="2.2" />
      <ellipse cx="38" cy="50" rx="11" ry="8" fill="#FFFBEB" opacity="0.6" />
      <ellipse cx="24" cy="58" rx="5.5" ry="7" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
      <ellipse cx="44" cy="58" rx="5.5" ry="7" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
      {/* Cute little collar */}
      <path d="M 41 39 Q 50 45 57 38" fill="none" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
      <circle cx="50" cy="44" r="3" fill="#FBBF24" stroke="#92400E" strokeWidth="1" />
      {/* Head */}
      <circle cx="52" cy="30" r="16" fill="#FDE68A" stroke="#B45309" strokeWidth="2.2" />
      {/* Floppy caramel ears */}
      <ellipse cx="40" cy="32" rx="6" ry="11.5" fill="#B45309" stroke="#78350F" strokeWidth="1.2" transform="rotate(14 40 32)" />
      <ellipse cx="64" cy="32" rx="6" ry="11.5" fill="#B45309" stroke="#78350F" strokeWidth="1.2" transform="rotate(-14 64 32)" />
      {/* Face */}
      <circle cx="48" cy="28" r="2.8" fill="#2B2520" />
      <circle cx="49" cy="27" r="1" fill="#FFFFFF" />
      <circle cx="58" cy="28" r="2.8" fill="#2B2520" />
      <circle cx="59" cy="27" r="1" fill="#FFFFFF" />
      <ellipse cx="53" cy="33" rx="3.8" ry="2.6" fill="#2B2520" />
      <ellipse cx="52" cy="32.2" rx="1.2" ry="0.7" fill="#FFFFFF" opacity="0.6" />
      <path d="M 49 38 Q 53 42 57 38" fill="none" stroke="#4A3525" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

export function VillageFriend({
  facing = 'left',
  tunicColor = '#2563EB',
  hairColor = '#F59E0B',
  holdingShield = false,
  holdingApple = false,
}: {
  facing?: 'right' | 'left';
  tunicColor?: string;
  hairColor?: string;
  holdingShield?: boolean;
  holdingApple?: boolean;
}) {
  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-110, 0)' : undefined}>
      <ellipse cx="55" cy="146" rx="30" ry="7" fill="#276749" opacity="0.22" />
      <rect x="40" y="112" width="10" height="24" rx="4" fill="#FDE3C8" stroke="#E2B28A" strokeWidth="1" />
      <rect x="60" y="112" width="10" height="24" rx="4" fill="#FDE3C8" stroke="#E2B28A" strokeWidth="1" />
      <ellipse cx="45" cy="137" rx="8.8" ry="5.8" fill="#7C4D2B" stroke="#4A2E19" strokeWidth="1.5" />
      <ellipse cx="65" cy="137" rx="8.8" ry="5.8" fill="#7C4D2B" stroke="#4A2E19" strokeWidth="1.5" />
      <path d="M 34 74 Q 55 68 76 74 L 82 115 Q 55 120 28 115 Z" fill={tunicColor} stroke="#1E3A8A" strokeWidth="2.2" />
      <rect x="31" y="96" width="48" height="6" rx="2.5" fill="#7C4D2B" opacity="0.85" />
      <circle cx="55" cy="99" r="3.5" fill="#FBBF24" />
      <path d="M 35 80 L 22 96" stroke="#FDE3C8" strokeWidth="9" strokeLinecap="round" />
      <path d="M 75 80 L 90 92" stroke="#FDE3C8" strokeWidth="9" strokeLinecap="round" />
      {holdingShield && (
        <g transform="translate(88, 76) scale(0.5)">
          <WoodenShield />
        </g>
      )}
      {holdingApple && (
        <g transform="translate(88, 80) scale(0.5)">
          <RedApple halved />
        </g>
      )}
      <circle cx="55" cy="48" r="24" fill="#FDE3C8" stroke="#D9A87E" strokeWidth="2.2" />
      <ellipse cx="40" cy="53" rx="4.5" ry="2.8" fill="#F48B82" opacity="0.45" />
      <ellipse cx="70" cy="53" rx="4.5" ry="2.8" fill="#F48B82" opacity="0.45" />
      <path d="M 31 44 Q 36 20 55 20 Q 74 20 79 44 Q 65 30 55 34 Q 44 30 31 44 Z" fill={hairColor} />
      <path d="M 42 29 Q 52 23 63 26" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
      <circle cx="47" cy="47" r="3.3" fill="#2B2520" />
      <circle cx="48.1" cy="45.9" r="1.15" fill="#FFFFFF" />
      <circle cx="63" cy="47" r="3.3" fill="#2B2520" />
      <circle cx="64.1" cy="45.9" r="1.15" fill="#FFFFFF" />
      <path d="M 48 56 Q 55 63 62 56" fill="none" stroke="#4A3525" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

export function VillageAdult({ facing = 'left' }: { facing?: 'right' | 'left' }) {
  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-120, 0)' : undefined}>
      <ellipse cx="60" cy="172" rx="34" ry="8" fill="#276749" opacity="0.22" />
      <rect x="44" y="136" width="12" height="28" rx="5" fill="#5B4636" />
      <rect x="66" y="136" width="12" height="28" rx="5" fill="#5B4636" />
      <ellipse cx="50" cy="166" rx="10" ry="6" fill="#4A2E19" />
      <ellipse cx="72" cy="166" rx="10" ry="6" fill="#4A2E19" />
      <path d="M 34 72 Q 60 65 86 72 L 92 140 Q 60 146 28 140 Z" fill="#0F766E" stroke="#115E59" strokeWidth="2.4" />
      <path d="M 70 71 L 86 72 L 92 140 Q 80 143 68 143 Z" fill="#115E59" opacity="0.22" />
      <rect x="33" y="106" width="54" height="8" rx="3" fill="#92400E" stroke="#451A03" strokeWidth="1.2" />
      <rect x="55" y="104.5" width="10" height="11" rx="2" fill="#FBBF24" stroke="#92400E" strokeWidth="1.2" />
      {/* Reassuring extended arm */}
      <path d="M 82 80 L 104 102" stroke="#FDE3C8" strokeWidth="10" strokeLinecap="round" />
      <circle cx="106" cy="104" r="6.5" fill="#FDE3C8" stroke="#E2B28A" strokeWidth="1.2" />
      <path d="M 38 80 L 24 104" stroke="#FDE3C8" strokeWidth="10" strokeLinecap="round" />
      <circle cx="60" cy="44" r="24" fill="#FDE3C8" stroke="#D9A87E" strokeWidth="2.2" />
      <ellipse cx="44" cy="49" rx="4.5" ry="2.8" fill="#F48B82" opacity="0.4" />
      <ellipse cx="76" cy="49" rx="4.5" ry="2.8" fill="#F48B82" opacity="0.4" />
      <path d="M 35 40 Q 42 16 60 18 Q 78 16 85 40 Q 68 28 60 30 Q 52 28 35 40 Z" fill="#633D24" />
      <path d="M 44 26 Q 55 21 68 24" fill="none" stroke="#9A6B4A" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <circle cx="51" cy="44" r="3.3" fill="#2B2520" />
      <circle cx="52.1" cy="42.9" r="1.15" fill="#FFFFFF" />
      <circle cx="69" cy="44" r="3.3" fill="#2B2520" />
      <circle cx="70.1" cy="42.9" r="1.15" fill="#FFFFFF" />
      <path d="M 52 53 Q 60 60 68 53" fill="none" stroke="#4A3525" strokeWidth="2.3" strokeLinecap="round" />
    </g>
  );
}

export function RedApple({ scale = 1, halved = false }: { scale?: number; halved?: boolean }) {
  return (
    <g transform={`scale(${scale})`}>
      {halved ? (
        <g>
          {/* Half apple showing crisp cream inside & seeds */}
          <path d="M -2 -18 C -20 -18, -22 14, -2 20 Z" fill="#DC2626" stroke="#991B1B" strokeWidth="2.5" />
          <path d="M 0 -17 C 18 -17, 20 14, 0 19 Z" fill="#FEF3C7" stroke="#DC2626" strokeWidth="3.5" />
          <ellipse cx="6" cy="0" rx="2" ry="3.5" fill="#4A2E19" />
          <ellipse cx="10" cy="3" rx="2" ry="3.5" fill="#4A2E19" />
        </g>
      ) : (
        <g>
          <path d="M 0 -18 Q 3 -28 8 -30" fill="none" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="10" cy="-24" rx="9" ry="4.5" fill="#2F855A" transform="rotate(-20 10 -24)" />
          <path
            d="M 0 -16 C -18 -20, -24 6, -12 18 C -4 24, 0 20, 0 20 C 0 20, 4 24, 12 18 C 24 6, 18 -20, 0 -16 Z"
            fill="#DC2626"
            stroke="#991B1B"
            strokeWidth="2.5"
          />
          <ellipse cx="-8" cy="-4" rx="3.5" ry="6.5" fill="#FCA5A5" opacity="0.65" transform="rotate(-18 -8 -4)" />
        </g>
      )}
    </g>
  );
}

export function SquirrelCharacter({ facing = 'left' }: { facing?: 'right' | 'left' }) {
  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-72, 0)' : undefined}>
      <ellipse cx="34" cy="60" rx="22" ry="6" fill="#276749" opacity="0.2" />
      {/* Big bushy tail */}
      <path
        d="M 20 46 C 0 42, -2 12, 16 8 C 28 6, 30 22, 22 32"
        fill="#C2642A"
        stroke="#7C2D12"
        strokeWidth="2.2"
      />
      <path d="M 14 14 C 8 20, 10 32, 18 36" fill="none" stroke="#FDBA74" strokeWidth="4" strokeLinecap="round" />
      {/* Body */}
      <ellipse cx="34" cy="44" rx="14" ry="15" fill="#B45309" stroke="#7C2D12" strokeWidth="2.2" />
      <ellipse cx="38" cy="45" rx="7" ry="10" fill="#FDE68A" />
      {/* Head */}
      <circle cx="42" cy="24" r="13" fill="#B45309" stroke="#7C2D12" strokeWidth="2.2" />
      {/* Cute pointed ears */}
      <polygon points="33,14 36,2 42,12" fill="#B45309" stroke="#7C2D12" strokeWidth="1.8" />
      <polygon points="44,12 49,2 51,14" fill="#B45309" stroke="#7C2D12" strokeWidth="1.8" />
      {/* Eye & nose */}
      <circle cx="46" cy="22" r="2.6" fill="#2B2520" />
      <circle cx="47" cy="21" r="0.9" fill="#FFFFFF" />
      <circle cx="54" cy="25" r="2.2" fill="#2B2520" />
      {/* Acorn in paws */}
      <ellipse cx="52" cy="40" rx="5" ry="6" fill="#D97706" stroke="#78350F" strokeWidth="1.5" />
      <path d="M 46 37 Q 52 32 58 37 Z" fill="#78350F" />
    </g>
  );
}

export function AngerCloud({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <circle cx="-20" cy="6" r="18" fill="#FCA5A5" stroke="#DC2626" strokeWidth="2.2" />
      <circle cx="18" cy="8" r="16" fill="#FCA5A5" stroke="#DC2626" strokeWidth="2.2" />
      <circle cx="0" cy="-6" r="22" fill="#FECACA" stroke="#DC2626" strokeWidth="2.2" />
      <ellipse cx="0" cy="10" rx="28" ry="12" fill="#FECACA" />
      <line x1="-8" y1="-6" x2="-2" y2="-2" stroke="#991B1B" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="8" y1="-6" x2="2" y2="-2" stroke="#991B1B" strokeWidth="2.2" strokeLinecap="round" />
    </g>
  );
}

export function VillageLantern({ lit = true, scale = 1 }: { lit?: boolean; scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      {lit && <circle cx="0" cy="14" r="32" fill="#FDE047" opacity="0.28" />}
      <path d="M -8 -16 Q 0 -24 8 -16" fill="none" stroke="#475569" strokeWidth="3" />
      <polygon points="-16,-8 16,-8 0,-18" fill="#78350F" stroke="#451A03" strokeWidth="2" />
      <rect
        x="-13"
        y="-8"
        width="26"
        height="34"
        rx="4"
        fill={lit ? '#FEF08A' : '#E2E8F0'}
        stroke="#78350F"
        strokeWidth="2.5"
      />
      {lit && <circle cx="0" cy="10" r="8" fill="#F59E0B" opacity="0.85" />}
      <rect x="-15" y="26" width="30" height="6" rx="3" fill="#78350F" />
    </g>
  );
}

export function RainCloudProp({ raining = true, scale = 1 }: { raining?: boolean; scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <ellipse cx="0" cy="8" rx="46" ry="20" fill="#94A3B8" stroke="#64748B" strokeWidth="2.5" />
      <circle cx="-18" cy="-4" r="20" fill="#CBD5E1" />
      <circle cx="12" cy="-6" r="22" fill="#94A3B8" />
      {raining && (
        <g stroke="#38BDF8" strokeWidth="3" strokeLinecap="round">
          <line x1="-22" y1="34" x2="-28" y2="52" />
          <line x1="0" y1="36" x2="-6" y2="56" />
          <line x1="22" y1="34" x2="16" y2="52" />
        </g>
      )}
    </g>
  );
}

export function PicnicBasket({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <ellipse cx="0" cy="30" rx="42" ry="10" fill="#276749" opacity="0.2" />
      <path d="M -22 -4 Q 0 -30 22 -4" fill="none" stroke="#92400E" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="-12" cy="-6" r="10" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
      <circle cx="10" cy="-6" r="10" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
      <path d="M -32 -2 L -24 26 Q 0 32 24 26 L 32 -2 Z" fill="#D99B52" stroke="#78350F" strokeWidth="2.6" />
      <rect x="-26" y="4" width="52" height="10" rx="2" fill="#EF4444" opacity="0.7" />
    </g>
  );
}

export function BlanketFort({ lit = true, scale = 1 }: { lit?: boolean; scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <polygon points="-140,120 0,-30 140,120" fill="#F59E0B" opacity="0.22" stroke="#D97706" strokeWidth="3" />
      <polygon points="-110,120 0,-12 110,120" fill={lit ? '#FEF3C7' : '#E2E8F0'} opacity="0.65" />
      <rect x="-90" y="114" width="180" height="14" rx="6" fill="#EF4444" opacity="0.7" />
    </g>
  );
}

export function WoodenPlank({ width = 120 }: { width?: number }) {
  return (
    <g>
      <rect x="0" y="0" width={width} height="18" rx="5" fill="#B45309" stroke="#78350F" strokeWidth="2.5" />
      <line x1="12" y1="6" x2={width - 14} y2="6" stroke="#92400E" strokeWidth="2" opacity="0.6" />
    </g>
  );
}

export function RiverStream() {
  return (
    <g>
      <path
        d="M 335 305 Q 380 355 340 415 Q 315 460 350 500 L 520 500 Q 485 455 510 415 Q 545 355 495 305 Z"
        fill="#60A5FA"
        opacity="0.78"
      />
      <path d="M 390 340 Q 415 355 395 375" fill="none" stroke="#E0F2FE" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M 450 385 Q 470 405 445 430" fill="none" stroke="#E0F2FE" strokeWidth="3.5" strokeLinecap="round" />
    </g>
  );
}

export function SongBird({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <ellipse cx="0" cy="4" rx="16" ry="12" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
      <circle cx="-12" cy="-6" r="10" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
      <polygon points="-22,-6 -29,-3 -22,0" fill="#F59E0B" />
      <circle cx="-15" cy="-8" r="2" fill="#1E293B" />
      <path d="M -2 2 Q 10 -8 16 4" fill="#0EA5E9" stroke="#0369A1" strokeWidth="1.8" />
    </g>
  );
}

export function WarmScarf() {
  return (
    <g>
      <ellipse cx="0" cy="0" rx="26" ry="11" fill="#DB2777" stroke="#9D174D" strokeWidth="2.5" />
      <rect x="-12" y="2" width="16" height="32" rx="5" fill="#F472B6" stroke="#9D174D" strokeWidth="2" />
    </g>
  );
}

export function WarmTeaCup({ steaming = true, scale = 1 }: { steaming?: boolean; scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      {steaming && (
        <g stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.85">
          <path d="M -6 -16 Q -10 -26 -4 -34" />
          <path d="M 6 -16 Q 10 -26 4 -34" />
        </g>
      )}
      <path d="M -16 -8 L -12 16 Q 0 22 12 16 L 16 -8 Z" fill="#FFFDF9" stroke="#B45309" strokeWidth="2.5" />
      <path d="M 15 -4 C 24 -4, 24 10, 14 10" fill="none" stroke="#B45309" strokeWidth="2.5" />
    </g>
  );
}

export function RainbowArc() {
  return (
    <g opacity="0.88">
      <path d="M 90 280 A 310 210 0 0 1 710 280" fill="none" stroke="#EF4444" strokeWidth="12" />
      <path d="M 102 280 A 298 198 0 0 1 698 280" fill="none" stroke="#F59E0B" strokeWidth="12" />
      <path d="M 114 280 A 286 186 0 0 1 686 280" fill="none" stroke="#FDE047" strokeWidth="12" />
      <path d="M 126 280 A 274 174 0 0 1 674 280" fill="none" stroke="#22C55E" strokeWidth="12" />
      <path d="M 138 280 A 262 162 0 0 1 662 280" fill="none" stroke="#3B82F6" strokeWidth="12" />
      <path d="M 150 280 A 250 150 0 0 1 650 280" fill="none" stroke="#8B5CF6" strokeWidth="12" />
    </g>
  );
}

export function LadybugProp({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <ellipse cx="0" cy="0" rx="16" ry="13" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2" />
      <circle cx="-12" cy="0" r="6" fill="#1E293B" />
      <line x1="-6" y1="0" x2="15" y2="0" stroke="#1E293B" strokeWidth="2" />
      <circle cx="0" cy="-5" r="2.2" fill="#1E293B" />
      <circle cx="7" cy="4" r="2.2" fill="#1E293B" />
      <circle cx="0" cy="5" r="2" fill="#1E293B" />
    </g>
  );
}

export function FireflyDot({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <circle cx="0" cy="0" r="18" fill="#FEF08A" opacity="0.35" />
      <circle cx="0" cy="0" r="7" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.5" />
    </g>
  );
}

export function HeartPebble({
  painted = true,
  heartColor = '#DC2626',
  scale = 1,
}: {
  painted?: boolean;
  heartColor?: string;
  scale?: number;
}) {
  return (
    <g transform={`scale(${scale})`}>
      <ellipse cx="0" cy="0" rx="22" ry="16" fill="#CBD5E1" stroke="#64748B" strokeWidth="2.2" />
      {painted && (
        <path
          d="M 0 8 C 0 8, -10 1, -10 -4 C -10 -8, -6 -10, -3 -10 C -1 -10, 0 -8, 0 -7 C 0 -8, 1 -10, 3 -10 C 6 -10, 10 -8, 10 -4 C 10 1, 0 8, 0 8 Z"
          fill={heartColor}
        />
      )}
    </g>
  );
}

export function BreadBasket({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <ellipse cx="0" cy="24" rx="38" ry="8" fill="#276749" opacity="0.2" />
      <ellipse cx="-10" cy="-6" rx="16" ry="11" fill="#F59E0B" stroke="#92400E" strokeWidth="2.2" />
      <ellipse cx="12" cy="-4" rx="15" ry="10" fill="#FBBF24" stroke="#92400E" strokeWidth="2.2" />
      <path d="M -30 0 L -22 24 Q 0 30 22 24 L 30 0 Z" fill="#D99B52" stroke="#78350F" strokeWidth="2.5" />
    </g>
  );
}

