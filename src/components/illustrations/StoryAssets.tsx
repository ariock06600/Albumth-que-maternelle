import React from 'react';
import { motion } from 'motion/react';

export type LeoMood = 'excited' | 'angry' | 'lonely' | 'kind' | 'happy';
export type MiaMood = 'curious' | 'crying' | 'comforted' | 'smiling' | 'happy';

export function ClassroomBackdrop({
  showCornerCushion = false,
  showEmptyGare = false,
  trackLoop = false,
}: {
  showCornerCushion?: boolean;
  showEmptyGare?: boolean;
  trackLoop?: boolean;
}) {
  return (
    <g>
      <defs>
        <linearGradient id="cr_wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFBF2" />
          <stop offset="100%" stopColor="#F5EBDC" />
        </linearGradient>
        <linearGradient id="cr_floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EEDDC2" />
          <stop offset="100%" stopColor="#DEC6A2" />
        </linearGradient>
        <linearGradient id="cr_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
      </defs>

      {/* Warm sunny classroom wall */}
      <rect x="0" y="0" width="800" height="500" fill="url(#cr_wall)" />
      {/* Warm wood plank floor */}
      <rect x="0" y="310" width="800" height="190" fill="url(#cr_floor)" />
      <g stroke="#CFAF83" strokeWidth="1.5" opacity="0.45">
        <line x1="0" y1="352" x2="800" y2="352" />
        <line x1="0" y1="398" x2="800" y2="398" />
        <line x1="0" y1="448" x2="800" y2="448" />
      </g>
      {/* Baseboard */}
      <rect x="0" y="302" width="800" height="12" fill="#DCBF97" stroke="#C5A070" strokeWidth="1.5" />

      {/* Festive pastel classroom bunting flags */}
      <g>
        <path d="M 190 30 Q 400 72 610 26" fill="none" stroke="#C5A070" strokeWidth="2.5" />
        {[
          { x: 245, y: 40, c: '#FCA5A5' },
          { x: 300, y: 47, c: '#FDE68A' },
          { x: 358, y: 52, c: '#86EFAC' },
          { x: 416, y: 52, c: '#93C5FD' },
          { x: 474, y: 48, c: '#FBCFE8' },
          { x: 530, y: 40, c: '#FDBA74' },
        ].map((f, i) => (
          <polygon
            key={i}
            points={`${f.x - 14},${f.y} ${f.x + 14},${f.y} ${f.x},${f.y + 24}`}
            fill={f.c}
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
        ))}
      </g>

      {/* Cute framed kid drawing on wall */}
      <g transform="translate(275, 92)">
        <rect x="0" y="0" width="96" height="74" rx="8" fill="#FFFDF9" stroke="#C9A576" strokeWidth="5" />
        <circle cx="70" cy="24" r="10" fill="#FDE047" />
        <path d="M 10 58 Q 32 34 52 58 Q 70 40 86 58 Z" fill="#86EFAC" />
        <circle cx="28" cy="42" r="5" fill="#F472B6" />
      </g>

      {/* Sunny classroom window on left with golden sunbeams */}
      <g transform="translate(55, 42)">
        <rect x="0" y="0" width="135" height="150" rx="16" fill="url(#cr_sky)" stroke="#C9A576" strokeWidth="9" />
        <line x1="67.5" y1="0" x2="67.5" y2="150" stroke="#C9A576" strokeWidth="6" />
        <line x1="0" y1="75" x2="135" y2="75" stroke="#C9A576" strokeWidth="6" />
        {/* Soft clouds & sun outside */}
        <circle cx="106" cy="30" r="14" fill="#FEF08A" />
        <circle cx="36" cy="44" r="14" fill="#FFFFFF" opacity="0.92" />
        <circle cx="52" cy="46" r="11" fill="#FFFFFF" opacity="0.92" />
        <circle cx="92" cy="112" r="12" fill="#FFFFFF" opacity="0.82" />
        <circle cx="108" cy="114" r="9" fill="#FFFFFF" opacity="0.82" />
      </g>
      {/* Gentle angled golden sunbeam */}
      <polygon points="62,192 186,192 380,460 170,460" fill="#FEF3C7" opacity="0.22" pointerEvents="none" />

      {/* Low wooden toy shelf on right */}
      <g transform="translate(565, 175)">
        <rect x="0" y="0" width="185" height="127" rx="8" fill="#DFC096" stroke="#C5A070" strokeWidth="3" />
        <rect x="10" y="12" width="165" height="48" rx="4" fill="#C9A576" />
        <rect x="10" y="70" width="165" height="48" rx="4" fill="#C9A576" />
        {/* Toy blocks & books on shelf */}
        <rect x="22" y="24" width="24" height="34" rx="4" fill="#D93829" />
        <rect x="50" y="28" width="22" height="30" rx="4" fill="#F5B82E" />
        <rect x="76" y="22" width="20" height="36" rx="4" fill="#2F855A" />
        {/* Little teddy silhouette */}
        <circle cx="138" cy="36" r="14" fill="#B7794B" />
        <circle cx="127" cy="24" r="6" fill="#B7794B" />
        <circle cx="149" cy="24" r="6" fill="#B7794B" />
        <circle cx="138" cy="39" r="6" fill="#E6C3A1" />
        {/* Lower shelf cubes */}
        <rect x="24" y="84" width="32" height="32" rx="5" fill="#4A90D9" />
        <rect x="64" y="88" width="28" height="28" rx="5" fill="#F5B82E" />
        <circle cx="135" cy="100" r="15" fill="#E05A47" />
      </g>

      {/* Cozy corner cushion for Mia when needed */}
      {showCornerCushion && (
        <g transform="translate(560, 345)">
          <ellipse cx="75" cy="52" rx="68" ry="26" fill="#E8D8EE" stroke="#CBB4D6" strokeWidth="3" />
          <ellipse cx="75" cy="46" rx="56" ry="18" fill="#F4EAF8" />
        </g>
      )}

      {/* THE ICONIC BLUE RUG (Tapis bleu) */}
      <g>
        <ellipse cx="400" cy="410" rx="335" ry="76" fill="#3B82C4" />
        <ellipse
          cx="400"
          cy="406"
          rx="322"
          ry="68"
          fill="#4A93D6"
          stroke="#FFF5DB"
          strokeWidth="4"
          strokeDasharray="12 8"
        />
        {/* Wooden track curves on the rug */}
        {trackLoop ? (
          <g opacity="0.88">
            <ellipse
              cx="400"
              cy="406"
              rx="235"
              ry="42"
              fill="none"
              stroke="#C99B63"
              strokeWidth="12"
            />
            <ellipse
              cx="400"
              cy="406"
              rx="235"
              ry="42"
              fill="none"
              stroke="#E7C697"
              strokeWidth="6"
              strokeDasharray="10 10"
            />
          </g>
        ) : (
          <g opacity="0.82">
            <path
              d="M 155 418 Q 400 385 645 418"
              fill="none"
              stroke="#C99B63"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M 155 418 Q 400 385 645 418"
              fill="none"
              stroke="#E7C697"
              strokeWidth="6"
              strokeDasharray="10 10"
              strokeLinecap="round"
            />
          </g>
        )}
      </g>

      {/* Optional Empty Station Sign */}
      {showEmptyGare && (
        <g transform="translate(135, 310)">
          <rect x="24" y="25" width="8" height="65" rx="3" fill="#B5835A" />
          <rect x="0" y="0" width="58" height="32" rx="8" fill="#FFFDF9" stroke="#C5A070" strokeWidth="3" />
          <text
            x="29"
            y="21"
            textAnchor="middle"
            fill="#6B5A4E"
            fontSize="13"
            fontWeight="700"
            fontFamily="Bricolage Grotesque, sans-serif"
          >
            GARE ?
          </text>
        </g>
      )}
    </g>
  );
}

export function WoodenRedTrain({
  wheelSpin = false,
  facing = 'right',
}: {
  wheelSpin?: boolean;
  facing?: 'right' | 'left';
}) {
  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-150, 0)' : undefined}>
      {/* Soft shadow on rug */}
      <ellipse cx="75" cy="96" rx="64" ry="10" fill="#1E4E79" opacity="0.22" />
      {/* Rear magnetic hitch */}
      <rect x="0" y="70" width="14" height="10" rx="3" fill="#4A5568" />
      <circle cx="3" cy="75" r="5" fill="#94A3B8" stroke="#475569" strokeWidth="1.2" />

      {/* Wooden chassis base with grain highlight */}
      <rect x="12" y="70" width="124" height="16" rx="6" fill="#E3B778" stroke="#B68544" strokeWidth="2.5" />
      <line x1="20" y1="74" x2="128" y2="74" stroke="#F8E2B8" strokeWidth="2" strokeLinecap="round" opacity="0.7" />

      {/* Red cabin (left/back) with glossy top highlight */}
      <rect x="18" y="22" width="52" height="50" rx="8" fill="#D93829" stroke="#A82317" strokeWidth="2.5" />
      <rect x="22" y="26" width="44" height="8" rx="4" fill="#F87171" opacity="0.35" />
      {/* Cabin roof */}
      <rect x="12" y="14" width="64" height="12" rx="6" fill="#F5B82E" stroke="#C58B12" strokeWidth="2" />
      <line x1="19" y1="17.5" x2="68" y2="17.5" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
      {/* Cabin window with glass reflection */}
      <rect x="30" y="32" width="28" height="22" rx="5" fill="#EBF6FC" stroke="#A82317" strokeWidth="2" />
      <path d="M 35 51 L 46 35 L 51 35 L 40 51 Z" fill="#FFFFFF" opacity="0.65" />

      {/* Red boiler (front) */}
      <rect x="68" y="36" width="60" height="36" rx="10" fill="#E54334" stroke="#A82317" strokeWidth="2.5" />
      <rect x="74" y="40" width="48" height="7" rx="3.5" fill="#FCA5A5" opacity="0.4" />
      {/* Cute brass steam dome */}
      <path d="M 78 36 A 8 8 0 0 1 94 36 Z" fill="#F5B82E" stroke="#C58B12" strokeWidth="1.8" />
      <circle cx="84" cy="32" r="2" fill="#FFFBEB" opacity="0.8" />
      {/* Front nose bumper */}
      <path d="M 128 54 L 142 74 L 128 76 Z" fill="#F5B82E" stroke="#C58B12" strokeWidth="2" />
      {/* Little front headlamp */}
      <circle cx="129" cy="48" r="5" fill="#FEF08A" stroke="#C58B12" strokeWidth="1.8" />
      <circle cx="128" cy="47" r="1.5" fill="#FFFFFF" />
      {/* Wooden chimney */}
      <rect x="102" y="14" width="16" height="24" rx="4" fill="#D93829" stroke="#A82317" strokeWidth="2" />
      <rect x="105" y="18" width="4" height="16" rx="2" fill="#FCA5A5" opacity="0.35" />
      <rect x="98" y="10" width="24" height="8" rx="4" fill="#F5B82E" stroke="#C58B12" strokeWidth="2" />

      {/* Gold decorative stripe with brass rivets */}
      <rect x="74" y="51" width="48" height="6" rx="3" fill="#F5B82E" />
      <circle cx="24" cy="64" r="1.8" fill="#FBBF24" />
      <circle cx="64" cy="64" r="1.8" fill="#FBBF24" />

      {/* Spinning wooden wheels */}
      {[34, 76, 114].map((cx, idx) => (
        <g key={cx} transform={`translate(${cx}, 84)`}>
          <motion.g
            animate={wheelSpin ? { rotate: 360 } : { rotate: 0 }}
            transition={
              wheelSpin
                ? { repeat: Infinity, duration: 1.1, ease: 'linear' }
                : { duration: 0.3 }
            }
          >
            <circle cx="0" cy="0" r={idx === 0 ? 14 : 12} fill="#3B2F2F" stroke="#F5B82E" strokeWidth="3" />
            <circle cx="0" cy="0" r="4.5" fill="#E3B778" />
            <circle cx="-1" cy="-1" r="1.2" fill="#FFFBEB" opacity="0.8" />
            <line x1="-8" y1="0" x2="8" y2="0" stroke="#E3B778" strokeWidth="2" />
            <line x1="0" y1="-8" x2="0" y2="8" stroke="#E3B778" strokeWidth="1.5" opacity="0.65" />
          </motion.g>
        </g>
      ))}
    </g>
  );
}

export function WoodenYellowWagon({ wheelSpin = false }: { wheelSpin?: boolean }) {
  return (
    <g>
      {/* Shadow */}
      <ellipse cx="48" cy="78" rx="44" ry="8" fill="#1E4E79" opacity="0.22" />
      {/* Front magnetic hitch */}
      <rect x="86" y="52" width="14" height="10" rx="3" fill="#4A5568" />
      <circle cx="98" cy="57" r="5" fill="#2F855A" stroke="#1E5C3D" strokeWidth="1.2" />

      {/* Wooden base with sheen */}
      <rect x="8" y="52" width="80" height="14" rx="5" fill="#E3B778" stroke="#B68544" strokeWidth="2.5" />
      <line x1="14" y1="55.5" x2="80" y2="55.5" stroke="#F8E2B8" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
      {/* Yellow wagon box with top rim highlight */}
      <rect x="12" y="20" width="72" height="34" rx="8" fill="#F5B82E" stroke="#C58B12" strokeWidth="2.5" />
      <rect x="16" y="23" width="64" height="6" rx="3" fill="#FEF3C7" opacity="0.6" />
      {/* Decorative wooden stripe & painted red star emblem */}
      <rect x="18" y="29" width="60" height="6" rx="3" fill="#FFF2C2" />
      <circle cx="48" cy="43" r="6.5" fill="#D93829" stroke="#A82317" strokeWidth="1.5" />
      <circle cx="46.5" cy="41.5" r="1.8" fill="#FCA5A5" opacity="0.8" />

      {/* Wooden wheels */}
      {[28, 68].map((cx) => (
        <g key={cx} transform={`translate(${cx}, 64)`}>
          <motion.g
            animate={wheelSpin ? { rotate: 360 } : { rotate: 0 }}
            transition={
              wheelSpin
                ? { repeat: Infinity, duration: 1.1, ease: 'linear' }
                : { duration: 0.3 }
            }
          >
            <circle cx="0" cy="0" r="11" fill="#3B2F2F" stroke="#E3B778" strokeWidth="3" />
            <circle cx="0" cy="0" r="3.8" fill="#F5B82E" />
            <line x1="-6" y1="0" x2="6" y2="0" stroke="#E3B778" strokeWidth="1.5" opacity="0.7" />
          </motion.g>
        </g>
      ))}
    </g>
  );
}

export function LeoCharacter({
  mood = 'excited',
  holdingYellowWagon = false,
  facing = 'right',
}: {
  mood?: LeoMood;
  holdingYellowWagon?: boolean;
  facing?: 'right' | 'left';
}) {
  const isAngry = mood === 'angry';
  const isLonely = mood === 'lonely';
  const isKind = mood === 'kind';
  const isHappy = mood === 'happy' || mood === 'excited';

  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-110, 0)' : undefined}>
      {/* Shadow */}
      <ellipse cx="55" cy="182" rx="36" ry="9" fill="#1E4E79" opacity="0.2" />

      {/* Shoes & Legs */}
      <rect x="34" y="144" width="14" height="28" rx="6" fill="#2B5278" />
      <rect x="62" y="144" width="14" height="28" rx="6" fill="#2B5278" />
      <ellipse cx="41" cy="174" rx="11.5" ry="7.2" fill="#D93829" stroke="#9B1C1C" strokeWidth="1.5" />
      <ellipse cx="38" cy="171.5" rx="4.5" ry="1.8" fill="#FCA5A5" opacity="0.6" />
      <ellipse cx="69" cy="174" rx="11.5" ry="7.2" fill="#D93829" stroke="#9B1C1C" strokeWidth="1.5" />
      <ellipse cx="66" cy="171.5" rx="4.5" ry="1.8" fill="#FCA5A5" opacity="0.6" />

      {/* Striped knit sweater + stitched overalls */}
      <rect x="27" y="92" width="56" height="58" rx="16" fill="#E05A47" />
      <rect x="28" y="100" width="54" height="5" rx="2.5" fill="#FCA5A5" opacity="0.5" />
      <rect x="31" y="108" width="48" height="42" rx="12" fill="#34689A" stroke="#1E4E79" strokeWidth="1.6" />
      <rect x="35" y="94" width="8.5" height="20" rx="3" fill="#34689A" stroke="#1E4E79" strokeWidth="1.2" />
      <rect x="66.5" y="94" width="8.5" height="20" rx="3" fill="#34689A" stroke="#1E4E79" strokeWidth="1.2" />
      {/* Stitched front pocket */}
      <rect x="44" y="121" width="22" height="16" rx="5" fill="#2B5278" stroke="#63B3ED" strokeWidth="1.2" strokeDasharray="3 2" opacity="0.8" />
      <circle cx="39" cy="112" r="3.4" fill="#F5B82E" stroke="#B45309" strokeWidth="1" />
      <circle cx="71" cy="112" r="3.4" fill="#F5B82E" stroke="#B45309" strokeWidth="1" />

      {/* Left arm */}
      <path
        d={isAngry ? 'M 28 102 Q 10 112 16 130' : 'M 28 102 Q 14 120 22 138'}
        fill="none"
        stroke="#E05A47"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <circle cx={isAngry ? 16 : 22} cy={isAngry ? 132 : 140} r="7" fill="#F7C9A9" stroke="#DC9E7B" strokeWidth="1.2" />

      {/* Right arm (extended if holding wagon) */}
      <path
        d={
          holdingYellowWagon
            ? 'M 82 102 Q 104 108 112 114'
            : isAngry
            ? 'M 82 102 Q 100 105 94 126'
            : 'M 82 102 Q 96 120 88 138'
        }
        fill="none"
        stroke="#E05A47"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <circle
        cx={holdingYellowWagon ? 114 : isAngry ? 94 : 88}
        cy={holdingYellowWagon ? 115 : isAngry ? 128 : 140}
        r="7"
        fill="#F7C9A9"
        stroke="#DC9E7B"
        strokeWidth="1.2"
      />

      {/* Little yellow wagon in Leo's hand */}
      {holdingYellowWagon && (
        <g transform="translate(96, 86) scale(0.55)">
          <WoodenYellowWagon />
        </g>
      )}

      {/* Little ears */}
      <circle cx="22" cy="58" r="6" fill="#F7C9A9" stroke="#DC9E7B" strokeWidth="1.6" />
      <circle cx="88" cy="58" r="6" fill="#F7C9A9" stroke="#DC9E7B" strokeWidth="1.6" />

      {/* Head with soft chin shading */}
      <circle cx="55" cy="56" r="34" fill="#F7C9A9" stroke="#E0B08E" strokeWidth="1.6" />
      <path d="M 30 74 Q 55 92 80 74 Q 71 86 55 88 Q 39 86 30 74 Z" fill="#E8AE8A" opacity="0.35" />
      {/* Rosy cheeks */}
      <ellipse cx="35" cy="64" rx="7" ry="4.5" fill="#F29C85" opacity={isAngry ? 0.78 : 0.48} />
      <ellipse cx="75" cy="64" rx="7" ry="4.5" fill="#F29C85" opacity={isAngry ? 0.78 : 0.48} />
      {/* Tiny nose */}
      <path d="M 54 61 Q 56 63.5 54.5 65" fill="none" stroke="#D19572" strokeWidth="1.8" strokeLinecap="round" />

      {/* Curly chestnut hair with warm sheen */}
      <path
        d="M 21 50 C 20 22, 46 14, 58 18 C 72 14, 90 26, 89 50 C 82 38, 70 36, 56 38 C 40 36, 28 40, 21 50 Z"
        fill="#6B4226"
      />
      <circle cx="42" cy="24" r="10.5" fill="#6B4226" />
      <circle cx="62" cy="22" r="11.5" fill="#6B4226" />
      <circle cx="77" cy="31" r="9.5" fill="#6B4226" />
      <path d="M 38 22 Q 48 16 58 19" fill="none" stroke="#A66E43" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
      <path d="M 60 20 Q 70 18 76 26" fill="none" stroke="#A66E43" strokeWidth="2" strokeLinecap="round" opacity="0.55" />

      {/* Sparkling eyes with double catchlights */}
      <circle cx="42" cy="56" r="4.6" fill="#2B2520" />
      <circle cx="68" cy="56" r="4.6" fill="#2B2520" />
      <circle cx="43.6" cy="54.3" r="1.65" fill="#FFFFFF" />
      <circle cx="69.6" cy="54.3" r="1.65" fill="#FFFFFF" />
      <circle cx="41" cy="57.8" r="0.8" fill="#FFFFFF" opacity="0.8" />
      <circle cx="67" cy="57.8" r="0.8" fill="#FFFFFF" opacity="0.8" />

      {/* Eyebrows */}
      {isAngry ? (
        <g stroke="#54331D" strokeWidth="3.5" strokeLinecap="round">
          <line x1="34" y1="45" x2="48" y2="50" />
          <line x1="76" y1="45" x2="62" y2="50" />
        </g>
      ) : isLonely || isKind ? (
        <g stroke="#54331D" strokeWidth="3" strokeLinecap="round">
          <path d="M 35 48 Q 42 44 48 47" fill="none" />
          <path d="M 62 47 Q 68 44 75 48" fill="none" />
        </g>
      ) : (
        <g stroke="#54331D" strokeWidth="3" strokeLinecap="round">
          <path d="M 35 46 Q 42 42 48 46" fill="none" />
          <path d="M 62 46 Q 68 42 75 46" fill="none" />
        </g>
      )}

      {/* Mouth */}
      {isAngry && (
        <path d="M 45 73 Q 55 66 65 73" fill="none" stroke="#8C3328" strokeWidth="3.5" strokeLinecap="round" />
      )}
      {isLonely && (
        <path d="M 46 72 Q 55 68 64 72" fill="none" stroke="#8C3328" strokeWidth="3" strokeLinecap="round" />
      )}
      {isKind && (
        <path d="M 46 69 Q 55 75 64 69" fill="none" stroke="#8C3328" strokeWidth="3" strokeLinecap="round" />
      )}
      {isHappy && (
        <path
          d="M 43 67 Q 55 80 67 67 Z"
          fill="#C53030"
          stroke="#8C3328"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}

export function MiaCharacter({
  mood = 'curious',
  facing = 'right',
  tearVisible = true,
}: {
  mood?: MiaMood;
  facing?: 'right' | 'left';
  tearVisible?: boolean;
}) {
  const isCrying = mood === 'crying';
  const isComforted = mood === 'comforted';
  const isSmiling = mood === 'smiling' || mood === 'happy';

  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-110, 0)' : undefined}>
      {/* Shadow */}
      <ellipse cx="55" cy="182" rx="34" ry="9" fill="#1E4E79" opacity="0.2" />

      {/* Shoes & Legs */}
      <rect x="37" y="144" width="12" height="28" rx="6" fill="#F7C9A9" stroke="#E0B08E" strokeWidth="1" />
      <rect x="61" y="144" width="12" height="28" rx="6" fill="#F7C9A9" stroke="#E0B08E" strokeWidth="1" />
      <ellipse cx="43" cy="174" rx="10.5" ry="6.8" fill="#F5B82E" stroke="#C58B12" strokeWidth="1.4" />
      <ellipse cx="40.5" cy="171.8" rx="4" ry="1.6" fill="#FEF3C7" opacity="0.7" />
      <ellipse cx="67" cy="174" rx="10.5" ry="6.8" fill="#F5B82E" stroke="#C58B12" strokeWidth="1.4" />
      <ellipse cx="64.5" cy="171.8" rx="4" ry="1.6" fill="#FEF3C7" opacity="0.7" />

      {/* Cozy teal-and-mustard pinafore dress with stitched hem & pocket daisy */}
      <path d="M 32 95 L 78 95 L 88 152 L 22 152 Z" fill="#2F855A" stroke="#236644" strokeWidth="2.2" />
      <path d="M 24 146 Q 55 151 86 146" fill="none" stroke="#FFF2C2" strokeWidth="2" strokeDasharray="4 4" opacity="0.7" />
      <rect x="34" y="92" width="42" height="20" rx="8" fill="#F5B82E" stroke="#C58B12" strokeWidth="1.5" />
      {/* Little daisy emblem on pocket */}
      <g transform="translate(55, 128)">
        <circle cx="0" cy="-5" r="3.4" fill="#FFFDF9" />
        <circle cx="4.8" cy="-1.5" r="3.4" fill="#FFFDF9" />
        <circle cx="3" cy="4" r="3.4" fill="#FFFDF9" />
        <circle cx="-3" cy="4" r="3.4" fill="#FFFDF9" />
        <circle cx="-4.8" cy="-1.5" r="3.4" fill="#FFFDF9" />
        <circle cx="0" cy="0" r="3.2" fill="#F59E0B" />
      </g>

      {/* Arms */}
      <path
        d={isCrying ? 'M 33 102 Q 20 116 32 128' : 'M 33 102 Q 18 118 24 136'}
        fill="none"
        stroke="#F5B82E"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <circle cx={isCrying ? 33 : 24} cy={isCrying ? 129 : 138} r="6.5" fill="#F7C9A9" stroke="#DC9E7B" strokeWidth="1.2" />

      <path
        d={isSmiling ? 'M 77 102 Q 98 90 98 76' : 'M 77 102 Q 92 118 86 136'}
        fill="none"
        stroke="#F5B82E"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <circle cx={isSmiling ? 98 : 86} cy={isSmiling ? 74 : 138} r="6.5" fill="#F7C9A9" stroke="#DC9E7B" strokeWidth="1.2" />

      {/* Twin Hair Buns with golden ribbon bows & sheen */}
      <circle cx="24" cy="32" r="14.5" fill="#3A2618" />
      <circle cx="21" cy="27" r="4" fill="#6B4226" opacity="0.5" />
      <circle cx="86" cy="32" r="14.5" fill="#3A2618" />
      <circle cx="83" cy="27" r="4" fill="#6B4226" opacity="0.5" />
      <circle cx="29" cy="36" r="5.5" fill="#F5B82E" stroke="#C58B12" strokeWidth="1.2" />
      <circle cx="81" cy="36" r="5.5" fill="#F5B82E" stroke="#C58B12" strokeWidth="1.2" />

      {/* Little ears */}
      <circle cx="22" cy="58" r="5.5" fill="#F7C9A9" stroke="#DC9E7B" strokeWidth="1.5" />
      <circle cx="88" cy="58" r="5.5" fill="#F7C9A9" stroke="#DC9E7B" strokeWidth="1.5" />

      {/* Head with soft shading */}
      <circle cx="55" cy="56" r="33" fill="#F7C9A9" stroke="#E0B08E" strokeWidth="1.6" />
      <path d="M 32 74 Q 55 90 78 74 Q 69 85 55 86 Q 41 85 32 74 Z" fill="#E8AE8A" opacity="0.32" />
      {/* Hair bangs with subtle shine */}
      <path
        d="M 22 52 C 22 24, 88 24, 88 52 C 76 38, 64 36, 55 40 C 44 36, 32 38, 22 52 Z"
        fill="#3A2618"
      />
      <path d="M 36 33 Q 48 27 60 30" fill="none" stroke="#6B4226" strokeWidth="2.4" strokeLinecap="round" opacity="0.55" />

      {/* Cheeks & tiny nose */}
      <ellipse cx="35" cy="64" rx="6.8" ry="4.4" fill="#F29C85" opacity={isCrying ? 0.35 : 0.56} />
      <ellipse cx="75" cy="64" rx="6.8" ry="4.4" fill="#F29C85" opacity={isCrying ? 0.35 : 0.56} />
      <path d="M 54 61 Q 56 63.5 54.5 65" fill="none" stroke="#D19572" strokeWidth="1.7" strokeLinecap="round" />

      {/* Eyes with double specular catchlights */}
      {isCrying ? (
        <g stroke="#2B2520" strokeWidth="3" strokeLinecap="round" fill="none">
          <path d="M 37 57 Q 42 53 47 57" />
          <path d="M 63 57 Q 68 53 73 57" />
        </g>
      ) : (
        <g>
          <circle cx="42" cy="56" r="4.6" fill="#2B2520" />
          <circle cx="68" cy="56" r="4.6" fill="#2B2520" />
          <circle cx="43.6" cy="54.3" r="1.65" fill="#FFFFFF" />
          <circle cx="69.6" cy="54.3" r="1.65" fill="#FFFFFF" />
          <circle cx="41" cy="57.8" r="0.8" fill="#FFFFFF" opacity="0.8" />
          <circle cx="67" cy="57.8" r="0.8" fill="#FFFFFF" opacity="0.8" />
        </g>
      )}

      {/* Big Glistening Tear */}
      {isCrying && tearVisible && (
        <motion.path
          d="M 70 61 C 70 61, 76 70, 70 74 C 64 70, 70 61, 70 61 Z"
          fill="#63B3ED"
          stroke="#3182CE"
          strokeWidth="1.2"
          animate={{ y: [0, 5, 0], opacity: [0.95, 1, 0.85] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
        />
      )}

      {/* Eyebrows */}
      {isCrying ? (
        <g stroke="#3A2618" strokeWidth="2.8" strokeLinecap="round">
          <line x1="36" y1="49" x2="47" y2="46" />
          <line x1="74" y1="49" x2="63" y2="46" />
        </g>
      ) : (
        <g stroke="#3A2618" strokeWidth="2.8" strokeLinecap="round">
          <path d="M 36 46 Q 42 43 47 46" fill="none" />
          <path d="M 63 46 Q 68 43 74 46" fill="none" />
        </g>
      )}

      {/* Mouth */}
      {isCrying && (
        <path d="M 46 73 Q 55 66 64 73" fill="none" stroke="#8C3328" strokeWidth="3" strokeLinecap="round" />
      )}
      {(mood === 'curious' || isComforted) && (
        <path d="M 47 70 Q 55 76 63 70" fill="none" stroke="#8C3328" strokeWidth="3" strokeLinecap="round" />
      )}
      {isSmiling && (
        <path
          d="M 43 66 Q 55 81 67 66 Z"
          fill="#C53030"
          stroke="#8C3328"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}

export function SpeechBubble({
  x,
  y,
  text,
  tone = 'warm',
}: {
  x: number;
  y: number;
  text: string;
  tone?: 'loud' | 'gentle' | 'warm';
}) {
  const stroke = tone === 'loud' ? '#D93829' : tone === 'gentle' ? '#2F855A' : '#3182CE';
  const fill = tone === 'loud' ? '#FFF5F5' : tone === 'gentle' ? '#F0FFF4' : '#FFFDF9';
  const width = Math.max(150, text.length * 9.5 + 32);

  return (
    <g transform={`translate(${x}, ${y})`}>
      <motion.g
        initial={{ scale: 0.7, opacity: 0, y: 10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
      >
        <rect
          x={-width / 2}
          y="-28"
          width={width}
          height="52"
          rx="22"
          fill={fill}
          stroke={stroke}
          strokeWidth="3.5"
        />
        <polygon points="-10,24 10,24 0,38" fill={fill} stroke={stroke} strokeWidth="3.5" />
        <rect x="-12" y="18" width="24" height="9" fill={fill} />
        <text
          x="0"
          y="4"
          textAnchor="middle"
          fill="#2B2520"
          fontSize={tone === 'loud' ? '17' : '16'}
          fontWeight="700"
          fontFamily="Bricolage Grotesque, sans-serif"
        >
          {text}
        </text>
      </motion.g>
    </g>
  );
}
