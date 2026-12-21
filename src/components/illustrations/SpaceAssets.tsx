import React from 'react';

export type SpaceBackdropVariant =
  | 'station_window'
  | 'lunar_base'
  | 'spaceship_bridge'
  | 'colorful_planet'
  | 'star_meadow_planet'
  | 'control_room'
  | 'bubble_lab';

export type SpaceMood =
  | 'happy'
  | 'sad'
  | 'worried'
  | 'shy'
  | 'angry'
  | 'scared'
  | 'calm'
  | 'proud'
  | 'talking'
  | 'kind';

function FourPointStar({
  x,
  y,
  size = 6,
  fill = '#FFFBEB',
  opacity = 0.9,
}: {
  x: number;
  y: number;
  size?: number;
  fill?: string;
  opacity?: number;
}) {
  const inner = size * 0.28;
  return (
    <path
      d={`M ${x} ${y - size} Q ${x + inner} ${y - inner} ${x + size} ${y} Q ${x + inner} ${y + inner} ${x} ${y + size} Q ${x - inner} ${y + inner} ${x - size} ${y} Q ${x - inner} ${y - inner} ${x} ${y - size} Z`}
      fill={fill}
      opacity={opacity}
    />
  );
}

export function SpaceBackdrop({
  variant = 'station_window',
  planetColor = '#F5B82E',
  tintOverlay,
}: {
  variant?: SpaceBackdropVariant;
  planetColor?: string;
  tintOverlay?: string;
}) {
  const skyStops: [string, string, string] =
    variant === 'colorful_planet'
      ? ['#3A2C7C', '#6B4DB8', '#C084FC']
      : variant === 'star_meadow_planet'
        ? ['#233B76', '#3E65AD', '#7DD3FC']
        : variant === 'lunar_base'
          ? ['#1F2958', '#3B4B8C', '#7C8EC9']
          : variant === 'bubble_lab'
            ? ['#2D2A6E', '#50469C', '#9D8BE0']
            : ['#1E2753', '#344180', '#6B7BB8'];

  const gradId = `sp_sky_${variant}`;
  const nebPinkId = `sp_neb_p_${variant}`;
  const nebBlueId = `sp_neb_b_${variant}`;
  const planetGradId = `sp_pl_${variant}`;
  const moonGradId = `sp_moon_${variant}`;
  const wallGradId = `sp_wall_${variant}`;
  const floorGradId = `sp_floor_${variant}`;

  return (
    <g>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyStops[0]} />
          <stop offset="56%" stopColor={skyStops[1]} />
          <stop offset="100%" stopColor={skyStops[2]} />
        </linearGradient>
        <radialGradient id={nebPinkId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F9A8D4" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#C084FC" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#C084FC" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={nebBlueId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.32" />
          <stop offset="60%" stopColor="#818CF8" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#818CF8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={planetGradId} cx="32%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="28%" stopColor={planetColor} />
          <stop offset="100%" stopColor="#312E81" stopOpacity="0.78" />
        </radialGradient>
        <radialGradient id={moonGradId} cx="35%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="65%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </radialGradient>
        <linearGradient id={wallGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FAF4E9" />
          <stop offset="100%" stopColor="#E9DFCE" />
        </linearGradient>
        <linearGradient id={floorGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EDE4D5" />
          <stop offset="100%" stopColor="#D9CCB6" />
        </linearGradient>
      </defs>

      {/* Luminous Multi-stop Night Sky */}
      <rect x="0" y="0" width="800" height="500" fill={`url(#${gradId})`} />

      {/* Dreamy Soft Nebulae */}
      <ellipse cx="240" cy="110" rx="220" ry="95" fill={`url(#${nebBlueId})`} />
      <ellipse cx="590" cy="145" rx="230" ry="105" fill={`url(#${nebPinkId})`} />

      {/* Soft Tiny Star Dust */}
      <g fill="#FFFBEB">
        <circle cx="48" cy="40" r="1.8" opacity="0.75" />
        <circle cx="118" cy="128" r="1.5" opacity="0.65" />
        <circle cx="176" cy="46" r="2.2" opacity="0.82" />
        <circle cx="242" cy="88" r="1.6" opacity="0.68" />
        <circle cx="305" cy="52" r="2" opacity="0.8" />
        <circle cx="368" cy="108" r="1.4" opacity="0.62" />
        <circle cx="436" cy="44" r="2.3" opacity="0.85" />
        <circle cx="496" cy="96" r="1.6" opacity="0.68" />
        <circle cx="556" cy="56" r="2.1" opacity="0.82" />
        <circle cx="722" cy="48" r="2.2" opacity="0.84" />
        <circle cx="760" cy="126" r="1.7" opacity="0.72" />
        <circle cx="74" cy="176" r="1.8" opacity="0.7" />
        <circle cx="468" cy="148" r="1.5" opacity="0.62" />
        <circle cx="678" cy="172" r="1.8" opacity="0.66" />
        <circle cx="332" cy="144" r="1.6" opacity="0.72" />
      </g>

      {/* Sparkling Diamond 4-Point Stars */}
      <FourPointStar x={98} y={64} size={8} fill="#FEF3C7" />
      <FourPointStar x={282} y={76} size={6.5} fill="#BAE6FD" opacity={0.85} />
      <FourPointStar x={412} y={54} size={9.5} fill="#FFFBEB" />
      <FourPointStar x={534} y={84} size={6} fill="#FBCFE8" opacity={0.88} />
      <FourPointStar x={734} y={88} size={8} fill="#FEF3C7" opacity={0.9} />

      {/* Gentle Shooting Star */}
      <g opacity="0.72">
        <path d="M 300 44 L 368 62" stroke="#FEF9C3" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="3 4" />
        <FourPointStar x={368} y={62} size={5.5} fill="#FFFFFF" />
      </g>

      {/* Distant Pastel Ringed Planet with Soft Shading */}
      <g transform="translate(646, 92)">
        <circle cx="0" cy="0" r="46" fill={planetColor} opacity="0.16" />
        <ellipse
          cx="0"
          cy="0"
          rx="62"
          ry="13"
          fill="none"
          stroke="#FCE7F3"
          strokeWidth="6"
          opacity="0.52"
          transform="rotate(-14)"
        />
        <ellipse
          cx="0"
          cy="0"
          rx="52"
          ry="10"
          fill="none"
          stroke="#FDE68A"
          strokeWidth="2.5"
          opacity="0.6"
          transform="rotate(-14)"
        />
        <circle cx="0" cy="0" r="33" fill={planetColor} />
        <circle cx="0" cy="0" r="33" fill={`url(#${planetGradId})`} />
        <path
          d="M -29 -6 Q -2 -17 29 -4"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4.5"
          opacity="0.34"
          strokeLinecap="round"
        />
        <path
          d="M -26 9 Q 2 1 25 11"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3"
          opacity="0.22"
          strokeLinecap="round"
        />
        {/* Front ring half */}
        <path
          d="M -60 -3 Q 2 19 60 3"
          fill="none"
          stroke="#FCE7F3"
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.88"
          transform="rotate(-14)"
        />
      </g>

      {/* Glowing Warm Moon with Soft Halo */}
      <g transform="translate(132, 92)">
        <circle cx="0" cy="0" r="36" fill="#FEF3C7" opacity="0.2" />
        <circle cx="0" cy="0" r="24" fill={`url(#${moonGradId})`} />
        <circle cx="-7" cy="-6" r="4.5" fill="#F59E0B" opacity="0.28" />
        <circle cx="8" cy="6" r="5.5" fill="#F59E0B" opacity="0.25" />
        <circle cx="5" cy="-9" r="2.8" fill="#FFFBEB" opacity="0.7" />
      </g>

      {/* Foreground Architecture / Terrain by Variant */}
      {variant === 'station_window' && (
        <g>
          {/* Warm cream interior wall frame */}
          <path
            d="M 0 0 L 800 0 L 800 500 L 0 500 Z M 82 46 Q 82 22 106 22 L 694 22 Q 718 22 718 46 L 718 272 Q 718 296 694 296 L 106 296 Q 82 296 82 272 Z"
            fill={`url(#${wallGradId})`}
            fillRule="evenodd"
          />
          {/* Subtle glass reflection streaks inside window */}
          <path d="M 140 28 L 210 290 L 250 290 L 180 28 Z" fill="#FFFFFF" opacity="0.06" />
          <path d="M 550 28 L 620 290 L 642 290 L 572 28 Z" fill="#FFFFFF" opacity="0.05" />

          {/* Recessed wooden-gold window frame */}
          <rect x="82" y="22" width="636" height="274" rx="24" fill="none" stroke="#CBB292" strokeWidth="10" />
          <rect x="86" y="26" width="628" height="266" rx="20" fill="none" stroke="#FFFBF3" strokeWidth="2.5" opacity="0.7" />
          <line x1="296" y1="24" x2="296" y2="296" stroke="#CBB292" strokeWidth="7" />
          <line x1="504" y1="24" x2="504" y2="296" stroke="#CBB292" strokeWidth="7" />

          {/* Window sill shelf */}
          <rect x="66" y="290" width="668" height="14" rx="7" fill="#DECBB0" stroke="#BFA582" strokeWidth="2" />

          {/* Cozy cream & honey floor with soft planks */}
          <rect x="0" y="340" width="800" height="160" fill={`url(#${floorGradId})`} />
          <line x1="0" y1="340" x2="800" y2="340" stroke="#C3AC8E" strokeWidth="5" />
          <g stroke="#CFC0A8" strokeWidth="1.5" opacity="0.55">
            <line x1="0" y1="382" x2="800" y2="382" />
            <line x1="0" y1="428" x2="800" y2="428" />
            <line x1="0" y1="472" x2="800" y2="472" />
          </g>

          {/* Soft tufted cloud-blue rug */}
          <ellipse cx="400" cy="426" rx="276" ry="46" fill="#93C5FD" opacity="0.4" />
          <ellipse cx="400" cy="422" rx="270" ry="44" fill="#DBEAFE" stroke="#60A5FA" strokeWidth="3.5" />
          <ellipse
            cx="400"
            cy="422"
            rx="252"
            ry="34"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeDasharray="10 8"
          />

          {/* Glowing wall sconces */}
          <g>
            <circle cx="42" cy="148" r="20" fill="#FDE68A" opacity="0.28" />
            <circle cx="42" cy="148" r="10" fill="#FEF08A" stroke="#D97706" strokeWidth="2.5" />
            <circle cx="758" cy="148" r="20" fill="#FDE68A" opacity="0.28" />
            <circle cx="758" cy="148" r="10" fill="#FEF08A" stroke="#D97706" strokeWidth="2.5" />
          </g>

          {/* Cute potted space plant on right */}
          <g transform="translate(698, 294)">
            <ellipse cx="18" cy="46" rx="20" ry="5" fill="#9C8971" opacity="0.25" />
            <path d="M 4 22 L 32 22 L 28 46 L 8 46 Z" fill="#E07A5F" stroke="#B5543B" strokeWidth="2" />
            <rect x="2" y="18" width="32" height="7" rx="3" fill="#F09A82" stroke="#B5543B" strokeWidth="2" />
            <path d="M 18 18 Q 2 2 6 -12 Q 18 -2 18 18 Z" fill="#34D399" stroke="#059669" strokeWidth="1.8" />
            <path d="M 18 18 Q 34 2 30 -12 Q 18 -2 18 18 Z" fill="#10B981" stroke="#059669" strokeWidth="1.8" />
            <path d="M 18 18 Q 16 -6 18 -18 Q 24 -4 18 18 Z" fill="#6EE7B7" stroke="#059669" strokeWidth="1.5" />
          </g>

          {/* Cozy rounded console on left */}
          <rect x="116" y="310" width="108" height="36" rx="10" fill="#CBD5E1" stroke="#64748B" strokeWidth="2.5" />
          <rect x="124" y="316" width="92" height="18" rx="6" fill="#E2E8F0" />
          <circle cx="144" cy="325" r="5" fill="#22C55E" />
          <circle cx="164" cy="325" r="5" fill="#F59E0B" />
          <circle cx="184" cy="325" r="5" fill="#3B82F6" />
          <circle cx="202" cy="325" r="4" fill="#EC4899" />
        </g>
      )}

      {variant === 'spaceship_bridge' && (
        <g>
          {/* Rounded panoramic cockpit frame */}
          <path
            d="M 0 0 L 800 0 L 800 500 L 0 500 Z M 58 216 Q 400 -28 742 216 L 742 280 L 58 280 Z"
            fill={`url(#${wallGradId})`}
            fillRule="evenodd"
          />
          {/* Window sheen */}
          <path d="M 180 42 L 260 278 L 295 278 L 215 42 Z" fill="#FFFFFF" opacity="0.06" />
          <path d="M 58 216 Q 400 -28 742 216" fill="none" stroke="#94A3B8" strokeWidth="12" />
          <path d="M 58 216 Q 400 -28 742 216" fill="none" stroke="#F8FAFC" strokeWidth="3" opacity="0.7" />
          {/* Curved Panoramic Dashboard */}
          <path d="M 0 280 Q 400 242 800 280 L 800 344 L 0 344 Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="3.5" />
          <path d="M 24 282 Q 400 248 776 282" fill="none" stroke="#F8FAFC" strokeWidth="3" opacity="0.65" />
          {/* Glowing Center Star Screen */}
          <rect x="282" y="274" width="236" height="48" rx="14" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3.5" />
          <path d="M 304 300 Q 345 282 390 300 T 496 296" fill="none" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          <circle cx="348" cy="292" r="5" fill="#F59E0B" />
          <circle cx="448" cy="298" r="4" fill="#EC4899" />
          {/* Colorful glowing buttons */}
          <circle cx="136" cy="306" r="11" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="176" cy="306" r="11" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="216" cy="306" r="9" fill="#A78BFA" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="584" cy="306" r="9" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="624" cy="306" r="11" fill="#EC4899" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="664" cy="306" r="11" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="2.5" />
          {/* Soft floor & warm golden rug */}
          <rect x="0" y="344" width="800" height="156" fill="#E2E8F0" />
          <ellipse cx="400" cy="432" rx="292" ry="44" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3.5" />
          <ellipse cx="400" cy="432" rx="272" ry="34" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="10 8" />
        </g>
      )}

      {variant === 'control_room' && (
        <g>
          <rect x="0" y="0" width="800" height="338" fill={`url(#${wallGradId})`} />
          {/* Soft paneling lines */}
          <line x1="184" y1="0" x2="184" y2="338" stroke="#DED2BC" strokeWidth="2.5" />
          <line x1="616" y1="0" x2="616" y2="338" stroke="#DED2BC" strokeWidth="2.5" />

          {/* Big rounded observation window */}
          <rect x="208" y="28" width="384" height="200" rx="28" fill={`url(#${gradId})`} stroke="#94A3B8" strokeWidth="9" />
          <rect x="214" y="34" width="372" height="188" rx="22" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.4" />
          <ellipse cx="430" cy="112" rx="120" ry="52" fill={`url(#${nebPinkId})`} />
          <circle cx="520" cy="96" r="26" fill={planetColor} />
          <circle cx="520" cy="96" r="26" fill={`url(#${planetGradId})`} />
          <FourPointStar x={275} y={78} size={7} />
          <FourPointStar x={354} y={118} size={5.5} fill="#BAE6FD" />
          <FourPointStar x={428} y={66} size={8} fill="#FEF3C7" />

          {/* Cozy rounded sliding door on left */}
          <rect x="48" y="128" width="108" height="210" rx="22" fill="#BAE6FD" stroke="#0284C7" strokeWidth="5.5" />
          <rect x="64" y="148" width="76" height="68" rx="14" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="3" />
          <circle cx="132" cy="242" r="9" fill="#F5B82E" stroke="#B45309" strokeWidth="2" />

          {/* Star map screen on right */}
          <rect x="638" y="92" width="124" height="98" rx="16" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="4.5" />
          <circle cx="676" cy="134" r="12" fill="#F5B82E" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="724" cy="154" r="8" fill="#EC4899" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="676" y1="134" x2="724" y2="154" stroke="#1D4ED8" strokeWidth="2.8" strokeDasharray="4 4" />

          {/* Floor */}
          <rect x="0" y="338" width="800" height="162" fill={`url(#${floorGradId})`} />
          <line x1="0" y1="338" x2="800" y2="338" stroke="#C3AC8E" strokeWidth="5" />
          <ellipse cx="400" cy="432" rx="260" ry="38" fill="#E0E7FF" stroke="#818CF8" strokeWidth="3" />
        </g>
      )}

      {variant === 'bubble_lab' && (
        <g>
          <rect x="0" y="0" width="800" height="338" fill="#F4F0FC" />
          {/* Soft wallpaper polka dots */}
          <g fill="#DDD6FE" opacity="0.5">
            <circle cx="68" cy="46" r="6" />
            <circle cx="164" cy="72" r="5" />
            <circle cx="634" cy="54" r="6" />
            <circle cx="742" cy="78" r="5" />
          </g>
          {/* Glowing Big Porthole */}
          <circle cx="400" cy="132" r="106" fill="#C4B5FD" opacity="0.35" />
          <circle cx="400" cy="132" r="96" fill={`url(#${gradId})`} stroke="#8B5CF6" strokeWidth="10" />
          <circle cx="400" cy="132" r="90" fill="none" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.5" />
          <FourPointStar x={358} y={100} size={7.5} fill="#FEF3C7" />
          <FourPointStar x={436} y={92} size={6} fill="#BAE6FD" />
          <circle cx="426" cy="162" r="20" fill="#F9A8D4" opacity="0.9" />
          {/* Lab shelves with glowing bubble potions */}
          <rect x="46" y="132" width="178" height="14" rx="7" fill="#A78BFA" />
          <circle cx="84" cy="112" r="18" fill="#93C5FD" stroke="#2563EB" strokeWidth="2.5" opacity="0.9" />
          <circle cx="77" cy="105" r="5" fill="#FFFFFF" opacity="0.8" />
          <circle cx="136" cy="109" r="20" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" opacity="0.9" />
          <circle cx="129" cy="101" r="5.5" fill="#FFFFFF" opacity="0.8" />
          <circle cx="188" cy="114" r="16" fill="#86EFAC" stroke="#16A34A" strokeWidth="2.5" opacity="0.9" />
          <circle cx="182" cy="108" r="4.5" fill="#FFFFFF" opacity="0.8" />
          <rect x="576" y="132" width="178" height="14" rx="7" fill="#A78BFA" />
          <rect x="608" y="90" width="26" height="42" rx="10" fill="#F9A8D4" stroke="#DB2777" strokeWidth="2.5" />
          <rect x="656" y="98" width="36" height="34" rx="10" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2.5" />
          <circle cx="722" cy="114" r="16" fill="#C4B5FD" stroke="#7C3AED" strokeWidth="2.5" />
          {/* Soft floor */}
          <rect x="0" y="338" width="800" height="162" fill="#EAE4F7" />
          <ellipse cx="400" cy="432" rx="285" ry="42" fill="#FCE7F3" stroke="#F472B6" strokeWidth="3.5" />
          <ellipse cx="400" cy="432" rx="265" ry="32" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="10 8" />
        </g>
      )}

      {variant === 'lunar_base' && (
        <g>
          {/* Soft Horizon Mist */}
          <ellipse cx="400" cy="306" rx="460" ry="74" fill="#93C5FD" opacity="0.24" />
          {/* Back moon ridge */}
          <path d="M 0 296 Q 170 236 375 288 Q 590 232 800 292 L 800 500 L 0 500 Z" fill="#B8C6DC" />
          {/* Mid moon hills with sunlit crest */}
          <path d="M 0 326 Q 210 272 440 324 Q 650 278 800 322 L 800 500 L 0 500 Z" fill="#D5DFEE" />
          <path d="M 0 326 Q 210 272 440 324 Q 650 278 800 322" fill="none" stroke="#FFFFFF" strokeWidth="4" opacity="0.55" />
          {/* Foreground moon plain */}
          <path d="M 0 364 Q 260 338 510 368 Q 685 344 800 366 L 800 500 L 0 500 Z" fill="#E8EEF6" />
          {/* Soft shaded craters */}
          <g>
            <ellipse cx="145" cy="414" rx="52" ry="15" fill="#CBD5E1" />
            <ellipse cx="145" cy="418" rx="44" ry="10" fill="#B6C4D8" />
            <ellipse cx="642" cy="428" rx="60" ry="17" fill="#CBD5E1" />
            <ellipse cx="642" cy="432" rx="50" ry="11" fill="#B6C4D8" />
            <ellipse cx="385" cy="458" rx="34" ry="9" fill="#CBD5E1" opacity="0.7" />
          </g>
          {/* Glowing Cozy Lunar Dome */}
          <g transform="translate(82, 212)">
            <ellipse cx="96" cy="94" rx="102" ry="14" fill="#64748B" opacity="0.22" />
            <path d="M 0 92 Q 0 6 96 6 Q 192 6 192 92 Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="4" />
            <path d="M 24 72 Q 36 22 96 18" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
            <rect x="52" y="42" width="88" height="30" rx="15" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3.5" />
            <circle cx="96" cy="57" r="24" fill="#FEF3C7" opacity="0.28" />
            <rect x="74" y="68" width="44" height="24" rx="9" fill="#FDE68A" stroke="#D97706" strokeWidth="2.8" />
            {/* Tiny antenna on dome */}
            <line x1="96" y1="6" x2="96" y2="-16" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
            <circle cx="96" cy="-19" r="5" fill="#F472B6" />
          </g>
        </g>
      )}

      {variant === 'colorful_planet' && (
        <g>
          {/* Luminous Pastel Rainbow Arch */}
          <g opacity="0.82" fill="none" strokeWidth="15" strokeLinecap="round">
            <path d="M 88 332 Q 400 58 712 332" stroke="#F9A8D4" />
            <path d="M 110 332 Q 400 82 690 332" stroke="#FDE68A" />
            <path d="M 132 332 Q 400 106 668 332" stroke="#86EFAC" />
            <path d="M 154 332 Q 400 130 646 332" stroke="#93C5FD" />
            <path d="M 176 332 Q 400 154 624 332" stroke="#C4B5FD" />
          </g>
          {/* Dreamy Layered Candy Hills */}
          <path d="M 0 326 Q 170 258 360 322 Q 580 254 800 324 L 800 500 L 0 500 Z" fill="#C4B5FD" />
          <path d="M 0 326 Q 170 258 360 322 Q 580 254 800 324" fill="none" stroke="#FFFFFF" strokeWidth="4" opacity="0.45" />
          <path d="M 0 362 Q 250 322 520 362 Q 680 336 800 362 L 800 500 L 0 500 Z" fill="#FBCFE8" />
          <path d="M 0 362 Q 250 322 520 362 Q 680 336 800 362" fill="none" stroke="#FFFFFF" strokeWidth="3.5" opacity="0.55" />
          {/* Cute glowing puff flora */}
          <g>
            <rect x="92" y="338" width="8" height="24" rx="4" fill="#10B981" />
            <circle cx="96" cy="330" r="24" fill="#86EFAC" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle cx="88" cy="322" r="7" fill="#FFFFFF" opacity="0.55" />
            <circle cx="122" cy="348" r="18" fill="#FDE68A" stroke="#FFFFFF" strokeWidth="2.5" />
          </g>
          <g>
            <rect x="704" y="334" width="8" height="28" rx="4" fill="#3B82F6" />
            <circle cx="708" cy="328" r="26" fill="#93C5FD" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle cx="699" cy="319" r="7.5" fill="#FFFFFF" opacity="0.55" />
            <circle cx="678" cy="348" r="18" fill="#FCA5A5" stroke="#FFFFFF" strokeWidth="2.5" />
          </g>
        </g>
      )}

      {variant === 'star_meadow_planet' && (
        <g>
          {/* Soft horizon glow */}
          <ellipse cx="400" cy="310" rx="450" ry="70" fill="#A7F3D0" opacity="0.22" />
          {/* Mint & Emerald Hills */}
          <path d="M 0 314 Q 210 248 430 316 Q 620 256 800 312 L 800 500 L 0 500 Z" fill="#34D399" />
          <path d="M 0 314 Q 210 248 430 316 Q 620 256 800 312" fill="none" stroke="#D1FAE5" strokeWidth="4" opacity="0.6" />
          <path d="M 0 362 Q 260 326 510 364 Q 685 334 800 360 L 800 500 L 0 500 Z" fill="#A7F3D0" />
          <path d="M 0 362 Q 260 326 510 364 Q 685 334 800 360" fill="none" stroke="#FFFFFF" strokeWidth="3.5" opacity="0.55" />
          {/* Floating gentle firefly sparkles */}
          <FourPointStar x={182} y={182} size={8} fill="#FDE68A" />
          <FourPointStar x={412} y={162} size={7} fill="#FBCFE8" />
          <FourPointStar x={604} y={208} size={8.5} fill="#BAE6FD" />
          {/* Cute glowing star flowers */}
          <g transform="translate(108, 386)"><EmotionStar color="#F5B82E" scale={0.42} /></g>
          <g transform="translate(698, 396)"><EmotionStar color="#F472B6" scale={0.45} /></g>
          <g transform="translate(658, 378)"><EmotionStar color="#60A5FA" scale={0.34} /></g>
        </g>
      )}

      {tintOverlay && (
        <rect x="0" y="0" width="800" height="500" fill={tintOverlay} opacity="0.14" pointerEvents="none" />
      )}
    </g>
  );
}

export function AstronautHero({
  mood = 'happy',
  suitColor = '#3B82F6',
  hairColor = '#5B3A29',
  skinColor = '#FAD7B8',
  facing = 'right',
  waving = false,
  holdingStar = false,
  scale = 1,
}: {
  mood?: SpaceMood;
  suitColor?: string;
  hairColor?: string;
  skinColor?: string;
  facing?: 'left' | 'right';
  waving?: boolean;
  holdingStar?: boolean;
  scale?: number;
}) {
  const flip = facing === 'left' ? 'translate(120, 0) scale(-1, 1)' : undefined;

  return (
    <g transform={`scale(${scale})`}>
      <g transform={flip}>
        {/* Soft Ground Shadow */}
        <ellipse cx="60" cy="176" rx="40" ry="10.5" fill="#1E293B" opacity="0.2" />

        {/* Rounded Backpack */}
        <rect x="16" y="88" width="26" height="56" rx="11" fill="#CBD5E1" stroke="#475569" strokeWidth="2.4" />
        <rect x="20" y="96" width="12" height="16" rx="4" fill="#E2E8F0" />

        {/* Legs / Cozy Boots */}
        <rect x="38" y="138" width="19" height="32" rx="9" fill="#F8FAFC" stroke="#475569" strokeWidth="2.4" />
        <rect x="63" y="138" width="19" height="32" rx="9" fill="#F8FAFC" stroke="#475569" strokeWidth="2.4" />
        {/* Boot treads & glossy tips */}
        <rect x="33" y="159" width="28" height="15" rx="7.5" fill={suitColor} stroke="#1E293B" strokeWidth="2" />
        <rect x="61" y="159" width="28" height="15" rx="7.5" fill={suitColor} stroke="#1E293B" strokeWidth="2" />
        <path d="M 38 164 L 54 164" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
        <path d="M 66 164 L 82 164" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />

        {/* Rounded Astronaut Suit Body with soft side shade */}
        <rect x="29" y="86" width="62" height="60" rx="23" fill="#FFFFFF" stroke="#475569" strokeWidth="2.6" />
        <path d="M 34 94 Q 60 88 86 94 L 86 138 Q 60 144 34 138 Z" fill="#F1F5F9" opacity="0.5" />

        {/* Neck collar ring */}
        <ellipse cx="60" cy="89" rx="25" ry="7" fill={suitColor} stroke="#1E293B" strokeWidth="2" />

        {/* Chest Stripe + Golden Star Patch */}
        <rect x="35" y="102" width="50" height="17" rx="8.5" fill={suitColor} />
        <path d="M 41 106 L 79 106" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.35" />
        <circle cx="60" cy="110.5" r="5.5" fill="#FDE68A" stroke="#D97706" strokeWidth="1.2" />

        {/* Cute chest buttons */}
        <rect x="43" y="125" width="34" height="13" rx="6" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
        <circle cx="51" cy="131.5" r="2.8" fill="#22C55E" />
        <circle cx="60" cy="131.5" r="2.8" fill="#F59E0B" />
        <circle cx="69" cy="131.5" r="2.8" fill="#EF4444" />

        {/* Left Arm */}
        <g transform="rotate(16 25 104)">
          <rect x="15" y="96" width="19" height="36" rx="9.5" fill="#FFFFFF" stroke="#475569" strokeWidth="2.4" />
          <circle cx="24.5" cy="132" r="8.5" fill={suitColor} stroke="#1E293B" strokeWidth="1.8" />
        </g>

        {/* Right Arm (waving or relaxed) */}
        {waving ? (
          <g transform="rotate(-40 92 102)">
            <rect x="85" y="70" width="19" height="39" rx="9.5" fill="#FFFFFF" stroke="#475569" strokeWidth="2.4" />
            <circle cx="94.5" cy="68" r="9" fill={suitColor} stroke="#1E293B" strokeWidth="1.8" />
          </g>
        ) : (
          <g transform="rotate(-16 95 104)">
            <rect x="86" y="96" width="19" height="36" rx="9.5" fill="#FFFFFF" stroke="#475569" strokeWidth="2.4" />
            <circle cx="95.5" cy="132" r="8.5" fill={suitColor} stroke="#1E293B" strokeWidth="1.8" />
          </g>
        )}

        {/* Holding an emotion star */}
        {holdingStar && (
          <g transform="translate(100, 108) scale(0.58)">
            <EmotionStar color="#F5B82E" />
          </g>
        )}

        {/* Helmet Outer Shell with Soft Shading */}
        <circle cx="60" cy="52" r="45" fill="#FFFFFF" stroke="#475569" strokeWidth="2.8" />
        <path d="M 24 62 Q 60 98 96 62 Q 86 92 60 94 Q 34 92 24 62 Z" fill="#E2E8F0" opacity="0.65" />

        {/* Cute glowing helmet antenna */}
        <line x1="88" y1="19" x2="99" y2="5" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="101" cy="3" r="9" fill="#FDE68A" opacity="0.35" />
        <circle cx="101" cy="3" r="5.5" fill="#F5B82E" stroke="#D97706" strokeWidth="1.5" />

        {/* Visor Window */}
        <circle cx="62" cy="53" r="33" fill="#E0F2FE" stroke={suitColor} strokeWidth="4.5" />

        {/* Face inside Helmet */}
        <circle cx="62" cy="56" r="25" fill={skinColor} />
        {/* Little hair bangs with soft highlight */}
        <path d="M 38 50 Q 46 27 64 31 Q 81 33 86 50 Q 75 40 62 41 Q 49 40 38 50 Z" fill={hairColor} />
        <path d="M 48 37 Q 58 32 69 36" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.28" />

        {/* Soft Rosy Blush Cheeks (softer when upset/worried) */}
        {mood !== 'worried' && mood !== 'scared' && mood !== 'sad' && (
          <>
            <ellipse cx="46.5" cy="62.5" rx="5.5" ry="3.5" fill={mood === 'angry' ? '#EF4444' : '#F472B6'} opacity={mood === 'angry' ? 0.45 : mood === 'shy' ? 0.6 : 0.48} />
            <ellipse cx="77.5" cy="62.5" rx="5.5" ry="3.5" fill={mood === 'angry' ? '#EF4444' : '#F472B6'} opacity={mood === 'angry' ? 0.45 : mood === 'shy' ? 0.6 : 0.48} />
          </>
        )}

        {/* Eyes & Eyebrows by Mood */}
        {mood === 'sad' ? (
          <>
            <path d="M 48 50 Q 52 47 56 49" fill="none" stroke="#475569" strokeWidth="2.3" strokeLinecap="round" />
            <path d="M 76 50 Q 72 47 68 49" fill="none" stroke="#475569" strokeWidth="2.3" strokeLinecap="round" />
            <circle cx="52.5" cy="56" r="3.8" fill="#2B2520" />
            <circle cx="71.5" cy="56" r="3.8" fill="#2B2520" />
            <circle cx="53.6" cy="54.6" r="1.3" fill="#FFFFFF" />
            <circle cx="72.6" cy="54.6" r="1.3" fill="#FFFFFF" />
            <path d="M 54 70 Q 62 64 70 70" fill="none" stroke="#4A3228" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M 49 60 C 49 60 52 65 49 67 C 46 65 49 60 49 60 Z" fill="#38BDF8" />
          </>
        ) : mood === 'worried' ? (
          <>
            {/* Tense upturned brows, uneasy eyes, wavy tight mouth (no smile!) */}
            <path d="M 47 50 Q 52 45.5 57.5 48.5" fill="none" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M 77 50 Q 72 45.5 66.5 48.5" fill="none" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="52.5" cy="56" r="4.3" fill="#FFFFFF" stroke="#2B2520" strokeWidth="1.3" />
            <circle cx="71.5" cy="56" r="4.3" fill="#FFFFFF" stroke="#2B2520" strokeWidth="1.3" />
            <circle cx="52.5" cy="56.5" r="2.4" fill="#2B2520" />
            <circle cx="71.5" cy="56.5" r="2.4" fill="#2B2520" />
            <circle cx="53.5" cy="55.3" r="0.9" fill="#FFFFFF" />
            <circle cx="72.5" cy="55.3" r="0.9" fill="#FFFFFF" />
            <path d="M 53.5 68.5 Q 57.5 65.5 62 68.5 Q 66.5 71.5 70.5 68.5" fill="none" stroke="#4A3228" strokeWidth="2.5" strokeLinecap="round" />
            {/* Small anxious sweat drop */}
            <path d="M 81 43 C 81 43 84.5 48 81 50 C 77.5 48 81 43 81 43 Z" fill="#7DD3FC" stroke="#0284C7" strokeWidth="0.9" opacity="0.85" />
          </>
        ) : mood === 'shy' ? (
          <>
            <path d="M 48 49 Q 52.5 46.5 57 48.5" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
            <path d="M 76 49 Q 71.5 46.5 67 48.5" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
            <circle cx="52.5" cy="57.5" r="3.4" fill="#2B2520" />
            <circle cx="71.5" cy="57.5" r="3.4" fill="#2B2520" />
            <circle cx="53.4" cy="56.3" r="1.2" fill="#FFFFFF" />
            <circle cx="72.4" cy="56.3" r="1.2" fill="#FFFFFF" />
            <path d="M 57 68 Q 62 66.5 67 68" fill="none" stroke="#4A3228" strokeWidth="2.3" strokeLinecap="round" />
          </>
        ) : mood === 'angry' ? (
          <>
            <path d="M 47 47 L 57 52" stroke="#3B2314" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M 77 47 L 67 52" stroke="#3B2314" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="52.5" cy="56" r="3.7" fill="#2B2520" />
            <circle cx="71.5" cy="56" r="3.7" fill="#2B2520" />
            <circle cx="53.6" cy="54.8" r="1.1" fill="#FFFFFF" />
            <circle cx="72.6" cy="54.8" r="1.1" fill="#FFFFFF" />
            <path d="M 53 69 Q 62 64 71 69" fill="none" stroke="#991B1B" strokeWidth="2.8" strokeLinecap="round" />
          </>
        ) : mood === 'scared' ? (
          <>
            <path d="M 46 47 Q 51.5 42.5 57.5 46" fill="none" stroke="#475569" strokeWidth="2.3" strokeLinecap="round" />
            <path d="M 78 47 Q 72.5 42.5 66.5 46" fill="none" stroke="#475569" strokeWidth="2.3" strokeLinecap="round" />
            <circle cx="52.5" cy="55" r="5" fill="#FFFFFF" stroke="#2B2520" strokeWidth="1.5" />
            <circle cx="71.5" cy="55" r="5" fill="#FFFFFF" stroke="#2B2520" strokeWidth="1.5" />
            <circle cx="52.5" cy="55" r="2.4" fill="#2B2520" />
            <circle cx="71.5" cy="55" r="2.4" fill="#2B2520" />
            <ellipse cx="62" cy="68" rx="4.5" ry="5" fill="#7C2D12" />
          </>
        ) : mood === 'calm' ? (
          <>
            <path d="M 47 56 Q 52.5 60 58 56" fill="none" stroke="#2B2520" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M 66 56 Q 71.5 60 77 56" fill="none" stroke="#2B2520" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M 55 67 Q 62 71.5 69 67" fill="none" stroke="#4A3228" strokeWidth="2.4" strokeLinecap="round" />
          </>
        ) : mood === 'talking' ? (
          <>
            <circle cx="52.5" cy="55" r="3.8" fill="#2B2520" />
            <circle cx="71.5" cy="55" r="3.8" fill="#2B2520" />
            <circle cx="53.7" cy="53.6" r="1.4" fill="#FFFFFF" />
            <circle cx="72.7" cy="53.6" r="1.4" fill="#FFFFFF" />
            <ellipse cx="62" cy="67.5" rx="5.5" ry="4.5" fill="#C2410C" />
          </>
        ) : (
          <>
            <circle cx="52.5" cy="55" r="4" fill="#2B2520" />
            <circle cx="71.5" cy="55" r="4" fill="#2B2520" />
            <circle cx="53.9" cy="53.4" r="1.5" fill="#FFFFFF" />
            <circle cx="72.9" cy="53.4" r="1.5" fill="#FFFFFF" />
            <circle cx="51.2" cy="56.8" r="0.8" fill="#FFFFFF" />
            <circle cx="70.2" cy="56.8" r="0.8" fill="#FFFFFF" />
            <path d="M 53 65 Q 62 74 71 65" fill="none" stroke="#4A3228" strokeWidth="2.7" strokeLinecap="round" />
          </>
        )}

        {/* Double Glossy Visor Glints */}
        <path d="M 38 33 Q 45 25 56 24" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.78" />
        <circle cx="34" cy="40" r="2.2" fill="#FFFFFF" opacity="0.72" />
      </g>
    </g>
  );
}

export function LittleRobot({
  mood = 'happy',
  bodyColor = '#38BDF8',
  glowColor = '#FDE68A',
  facing = 'right',
  scale = 1,
}: {
  mood?: 'happy' | 'sad' | 'lonely' | 'worried' | 'shy' | 'calm' | 'proud' | 'listening';
  bodyColor?: string;
  glowColor?: string;
  facing?: 'left' | 'right';
  scale?: number;
}) {
  const flip = facing === 'left' ? 'translate(110, 0) scale(-1, 1)' : undefined;
  const isDown = mood === 'sad' || mood === 'lonely' || mood === 'worried';
  const ledColor = isDown ? '#93C5FD' : glowColor;

  return (
    <g transform={`scale(${scale})`}>
      <g transform={flip}>
        <ellipse cx="55" cy="144" rx="36" ry="8.5" fill="#1E293B" opacity="0.2" />

        {/* Wheels / Feet with shiny hubcaps */}
        <circle cx="38" cy="134" r="11.5" fill="#334155" stroke="#1E293B" strokeWidth="2.4" />
        <circle cx="72" cy="134" r="11.5" fill="#334155" stroke="#1E293B" strokeWidth="2.4" />
        <circle cx="38" cy="134" r="4.5" fill="#CBD5E1" />
        <circle cx="72" cy="134" r="4.5" fill="#CBD5E1" />

        {/* Cute Glossy Body */}
        <rect x="23" y="77" width="64" height="51" rx="20" fill={bodyColor} stroke="#0369A1" strokeWidth="2.8" />
        <path d="M 32 82 L 78 82" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.45" />

        {/* Glowing Heart Screen on Chest */}
        <rect x="36" y="88" width="38" height="28" rx="9" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
        <circle cx="55" cy="102" r="12" fill={isDown ? '#60A5FA' : '#FB7185'} opacity="0.24" />
        <path
          d="M 55 110 C 55 110, 44 103, 44 97 C 44 93.5, 47 91, 50.5 91 C 52.5 91, 54.2 92.2, 55 93.8 C 55.8 92.2, 57.5 91, 59.5 91 C 63 91, 66 93.5, 66 97 C 66 103, 55 110, 55 110 Z"
          fill={isDown ? '#60A5FA' : '#FB7185'}
        />

        {/* Rounded Articulated Arms */}
        <circle cx="20" cy="96" r="6.5" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
        <rect x="8" y="92" width="14" height="26" rx="7" fill="#E2E8F0" stroke="#475569" strokeWidth="2.2" />
        <circle cx="90" cy="96" r="6.5" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
        <rect x="88" y="92" width="14" height="26" rx="7" fill="#E2E8F0" stroke="#475569" strokeWidth="2.2" />

        {/* Glowing Antenna */}
        <line x1="55" y1="26" x2="55" y2="10" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="55" cy="8" r="12" fill={ledColor} opacity="0.32" />
        <circle cx="55" cy="8" r="7" fill={ledColor} stroke="#D97706" strokeWidth="2" />

        {/* Rounded Head with Ceramic Shine */}
        <rect x="19" y="25" width="72" height="50" rx="22" fill="#FFFFFF" stroke="#475569" strokeWidth="2.8" />
        <path d="M 30 30 L 80 30" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        {/* Little side ear domes */}
        <rect x="12" y="42" width="8" height="16" rx="4" fill={bodyColor} stroke="#0369A1" strokeWidth="2" />
        <rect x="90" y="42" width="8" height="16" rx="4" fill={bodyColor} stroke="#0369A1" strokeWidth="2" />

        {/* Expressive LED Screen */}
        <rect x="28" y="34" width="54" height="33" rx="13" fill="#0F172A" />

        {mood === 'sad' || mood === 'lonely' ? (
          <>
            <circle cx="43" cy="48" r="4.5" fill="#93C5FD" />
            <circle cx="67" cy="48" r="4.5" fill="#93C5FD" />
            <path d="M 46 60 Q 55 54 64 60" fill="none" stroke="#93C5FD" strokeWidth="2.8" strokeLinecap="round" />
          </>
        ) : mood === 'worried' ? (
          <>
            <path d="M 38 45 Q 43 41 48 44" fill="none" stroke="#93C5FD" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 72 45 Q 67 41 62 44" fill="none" stroke="#93C5FD" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="43" cy="49" r="3.8" fill="#93C5FD" />
            <circle cx="67" cy="49" r="3.8" fill="#93C5FD" />
            <path d="M 45 58 Q 50 55 55 58 Q 60 61 65 58" fill="none" stroke="#93C5FD" strokeWidth="2.6" strokeLinecap="round" />
          </>
        ) : mood === 'shy' ? (
          <>
            <circle cx="44" cy="50" r="3.5" fill={ledColor} />
            <circle cx="66" cy="50" r="3.5" fill={ledColor} />
            <circle cx="37" cy="55" r="2.6" fill="#FB7185" opacity="0.6" />
            <circle cx="73" cy="55" r="2.6" fill="#FB7185" opacity="0.6" />
            <line x1="50" y1="58" x2="60" y2="58" stroke={ledColor} strokeWidth="2.4" strokeLinecap="round" />
          </>
        ) : mood === 'listening' ? (
          <>
            <circle cx="43" cy="47" r="4.6" fill={ledColor} />
            <circle cx="67" cy="47" r="4.6" fill={ledColor} />
            <path d="M 49 58 Q 55 60 61 58" fill="none" stroke={ledColor} strokeWidth="2.5" strokeLinecap="round" />
          </>
        ) : mood === 'calm' ? (
          <>
            <path d="M 38 49 Q 44 53 50 49" fill="none" stroke={ledColor} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 60 49 Q 66 53 72 49" fill="none" stroke={ledColor} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 47 58 Q 55 62 63 58" fill="none" stroke={ledColor} strokeWidth="2.8" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="43" cy="47" r="5" fill={ledColor} />
            <circle cx="67" cy="47" r="5" fill={ledColor} />
            <circle cx="36" cy="54" r="2.8" fill="#FB7185" opacity="0.65" />
            <circle cx="74" cy="54" r="2.8" fill="#FB7185" opacity="0.65" />
            <path d="M 45 57 Q 55 63 65 57" fill="none" stroke={ledColor} strokeWidth="3" strokeLinecap="round" />
          </>
        )}
      </g>
    </g>
  );
}

export function CommanderAdult({
  facing = 'left',
  coatColor = '#0F766E',
  badgeColor = '#F5B82E',
  mood = 'kind',
  scale = 1,
}: {
  facing?: 'left' | 'right';
  coatColor?: string;
  badgeColor?: string;
  mood?: 'kind' | 'listening';
  scale?: number;
}) {
  const flip = facing === 'left' ? 'translate(130, 0) scale(-1, 1)' : undefined;

  return (
    <g transform={`scale(${scale})`}>
      <g transform={flip}>
        <ellipse cx="65" cy="202" rx="46" ry="11.5" fill="#1E293B" opacity="0.2" />

        {/* Boots */}
        <rect x="42" y="166" width="20" height="32" rx="8" fill="#334155" />
        <rect x="68" y="166" width="20" height="32" rx="8" fill="#334155" />

        {/* Tailored Coat / Uniform */}
        <path d="M 28 84 Q 65 72 102 84 L 108 172 L 22 172 Z" fill={coatColor} stroke="#1E293B" strokeWidth="2.6" />
        <rect x="52" y="84" width="26" height="88" fill="#FFFDF9" />
        {/* Warm Gold Belt */}
        <rect x="26" y="128" width="78" height="9" rx="4" fill="#334155" />
        <rect x="58" y="126" width="14" height="13" rx="3" fill={badgeColor} />
        {/* Star Commander Badge */}
        <circle cx="88" cy="108" r="10" fill={badgeColor} stroke="#B45309" strokeWidth="2" />
        <circle cx="88" cy="108" r="4" fill="#FFFBEB" />

        {/* Arms */}
        <rect x="14" y="96" width="18" height="46" rx="9" fill={coatColor} stroke="#1E293B" strokeWidth="2.2" transform="rotate(14 23 102)" />
        <rect x="98" y="96" width="18" height="46" rx="9" fill={coatColor} stroke="#1E293B" strokeWidth="2.2" transform="rotate(-14 107 102)" />
        <circle cx="19" cy="140" r="8.5" fill="#FAD7B8" stroke="#D9A87E" strokeWidth="1.5" />
        <circle cx="111" cy="140" r="8.5" fill="#FAD7B8" stroke="#D9A87E" strokeWidth="1.5" />

        {/* Soft Head */}
        <circle cx="65" cy="52" r="32.5" fill="#FAD7B8" stroke="#D9A87E" strokeWidth="2" />
        {/* Hair with soft highlight */}
        <path d="M 32 52 Q 33 17 65 17 Q 97 17 98 52 Q 82 32 65 32 Q 48 32 32 52 Z" fill="#4A3228" />
        <path d="M 48 24 Q 65 18 82 24" fill="none" stroke="#8C6239" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
        {/* Golden Cap Band */}
        <path d="M 34 36 Q 65 26 96 36" fill="none" stroke={badgeColor} strokeWidth="5.5" strokeLinecap="round" />

        {/* Kind Expressive Face */}
        {mood === 'listening' && (
          <>
            <path d="M 48 48 Q 53.5 44 59 47" fill="none" stroke="#4A3228" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 82 48 Q 76.5 44 71 47" fill="none" stroke="#4A3228" strokeWidth="2.2" strokeLinecap="round" />
          </>
        )}
        <circle cx="53.5" cy="54" r="3.8" fill="#2B2520" />
        <circle cx="76.5" cy="54" r="3.8" fill="#2B2520" />
        <circle cx="54.8" cy="52.6" r="1.4" fill="#FFFFFF" />
        <circle cx="77.8" cy="52.6" r="1.4" fill="#FFFFFF" />
        <ellipse cx="45" cy="62" rx="5.5" ry="3.5" fill="#F472B6" opacity={mood === 'listening' ? 0.25 : 0.4} />
        <ellipse cx="85" cy="62" rx="5.5" ry="3.5" fill="#F472B6" opacity={mood === 'listening' ? 0.25 : 0.4} />
        {mood === 'listening' ? (
          <path d="M 57 68 Q 65 70 73 68" fill="none" stroke="#4A3228" strokeWidth="2.5" strokeLinecap="round" />
        ) : (
          <path d="M 54 66 Q 65 76 76 66" fill="none" stroke="#4A3228" strokeWidth="2.8" strokeLinecap="round" />
        )}
      </g>
    </g>
  );
}

export function AlienFriend({
  shape = 'round',
  color = '#A78BFA',
  mood = 'happy',
  scale = 1,
}: {
  shape?: 'round' | 'star' | 'triangle';
  color?: string;
  mood?: 'happy' | 'sad' | 'worried' | 'proud';
  scale?: number;
}) {
  return (
    <g transform={`scale(${scale})`}>
      <ellipse cx="52" cy="116" rx="32" ry="8.5" fill="#1E293B" opacity="0.18" />

      {/* Cute little waving arms */}
      <circle cx="14" cy="64" r="7" fill={color} stroke="#1E293B" strokeWidth="2" />
      <circle cx="90" cy="64" r="7" fill={color} stroke="#1E293B" strokeWidth="2" />

      {/* Little Legs */}
      <rect x="34" y="92" width="12" height="22" rx="6" fill={color} stroke="#1E293B" strokeWidth="2" />
      <rect x="58" y="92" width="12" height="22" rx="6" fill={color} stroke="#1E293B" strokeWidth="2" />

      {/* Body Shape with glossy inner highlight */}
      {shape === 'triangle' ? (
        <g>
          <polygon points="52,12 96,96 8,96" fill={color} stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M 48 28 L 28 74" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.42" />
        </g>
      ) : shape === 'star' ? (
        <g>
          <polygon
            points="52,6 64,35 95,38 71,58 79,91 52,72 25,91 33,58 9,38 40,35"
            fill={color}
            stroke="#1E293B"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="42" cy="36" r="5" fill="#FFFFFF" opacity="0.45" />
        </g>
      ) : (
        <g>
          {/* Cute antennae */}
          <line x1="40" y1="24" x2="32" y2="10" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="32" cy="8" r="5" fill="#FDE68A" stroke="#1E293B" strokeWidth="1.5" />
          <line x1="64" y1="24" x2="72" y2="10" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="72" cy="8" r="5" fill="#FDE68A" stroke="#1E293B" strokeWidth="1.5" />
          <circle cx="52" cy="58" r="39" fill={color} stroke="#1E293B" strokeWidth="2.8" />
          <path d="M 28 42 Q 36 28 50 26" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.45" />
        </g>
      )}

      {/* Big Sparkling Friendly Eyes */}
      <circle cx="42" cy={shape === 'triangle' ? 62 : 52} r="7.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.6" />
      <circle cx="62" cy={shape === 'triangle' ? 62 : 52} r="7.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.6" />
      <circle cx="42.5" cy={shape === 'triangle' ? 62 : 52} r="3.4" fill="#1E293B" />
      <circle cx="62.5" cy={shape === 'triangle' ? 62 : 52} r="3.4" fill="#1E293B" />
      <circle cx="43.8" cy={shape === 'triangle' ? 60.5 : 50.5} r="1.4" fill="#FFFFFF" />
      <circle cx="63.8" cy={shape === 'triangle' ? 60.5 : 50.5} r="1.4" fill="#FFFFFF" />

      {/* Cute Rosy Cheeks */}
      <ellipse cx="32" cy={shape === 'triangle' ? 72 : 62} rx="5" ry="3" fill="#FFFFFF" opacity="0.42" />
      <ellipse cx="72" cy={shape === 'triangle' ? 72 : 62} rx="5" ry="3" fill="#FFFFFF" opacity="0.42" />

      {/* Mouth */}
      {mood === 'sad' ? (
        <path
          d={shape === 'triangle' ? 'M 44 80 Q 52 73 60 80' : 'M 44 70 Q 52 63 60 70'}
          fill="none"
          stroke="#1E293B"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      ) : mood === 'worried' ? (
        <path
          d={shape === 'triangle' ? 'M 43 78 Q 47.5 75 52 78 Q 56.5 81 61 78' : 'M 43 68 Q 47.5 65 52 68 Q 56.5 71 61 68'}
          fill="none"
          stroke="#1E293B"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      ) : (
        <path
          d={shape === 'triangle' ? 'M 44 74 Q 52 82 60 74' : 'M 44 65 Q 52 74 60 65'}
          fill="none"
          stroke="#1E293B"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      )}
    </g>
  );
}

export function RocketShip({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      {/* Glowing Flame Halo */}
      <ellipse cx="60" cy="150" rx="22" ry="26" fill="#FDE68A" opacity="0.32" />
      <path d="M 38 118 L 19 148 L 43 136 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 82 118 L 101 148 L 77 136 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 44 136 Q 60 180 76 136 Z" fill="#F97316" />
      <path d="M 50 136 Q 60 164 70 136 Z" fill="#FDE047" />
      {/* Glossy White Hull */}
      <path d="M 60 10 Q 96 46 86 134 L 34 134 Q 24 46 60 10 Z" fill="#FFFFFF" stroke="#475569" strokeWidth="3" />
      <path d="M 68 18 Q 88 52 82 132 L 72 132 Q 76 58 60 14 Z" fill="#E2E8F0" opacity="0.65" />
      <path d="M 42 40 Q 60 10 78 40 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
      <rect x="33" y="122" width="54" height="10" rx="4" fill="#F5B82E" />
      {/* Shimmering Porthole */}
      <circle cx="60" cy="70" r="17" fill="#93C5FD" stroke="#2563EB" strokeWidth="4.5" />
      <path d="M 51 62 Q 56 56 64 58" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
      <circle cx="60" cy="100" r="4" fill="#EF4444" opacity="0.7" />
    </g>
  );
}

export function EmotionStar({ color = '#F5B82E', scale = 1 }: { color?: string; scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <circle cx="0" cy="0" r="30" fill={color} opacity="0.22" />
      <polygon
        points="0,-28 8,-9 28,-9 12,4 18,24 0,12 -18,24 -12,4 -28,-9 -8,-9"
        fill={color}
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <circle cx="-5" cy="-6" r="4" fill="#FFFFFF" opacity="0.45" />
    </g>
  );
}

export function CometWord({
  label,
  tone = 'kind',
}: {
  label: string;
  tone?: 'kind' | 'hurt';
}) {
  const fill = tone === 'kind' ? '#FEF3C7' : '#FEE2E2';
  const stroke = tone === 'kind' ? '#F59E0B' : '#DC2626';
  const tail = tone === 'kind' ? '#FDE68A' : '#FCA5A5';
  const textFill = tone === 'kind' ? '#92400E' : '#991B1B';

  return (
    <g>
      <path d="M -92 -12 Q -50 -26 -12 -12 L -12 12 Q -50 26 -92 12 Z" fill={tail} opacity="0.72" />
      <rect x="-54" y="-23" width="138" height="46" rx="23" fill={fill} stroke={stroke} strokeWidth="3.2" />
      <rect x="-46" y="-17" width="122" height="10" rx="5" fill="#FFFFFF" opacity="0.42" />
      <text
        x="15"
        y="6"
        textAnchor="middle"
        fill={textFill}
        fontSize="16"
        fontWeight="800"
        fontFamily="Bricolage Grotesque, sans-serif"
      >
        {label}
      </text>
    </g>
  );
}

export function SpaceBall({ color = '#38BDF8', scale = 1 }: { color?: string; scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <circle cx="0" cy="0" r="23" fill={color} stroke="#1E293B" strokeWidth="2.5" />
      <path d="M -18 8 Q 0 22 18 8" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.5" />
      <path d="M -16 -9 Q 0 -19 16 -7" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" opacity="0.78" />
    </g>
  );
}

export function KindHeart({ color = '#EC4899', scale = 1 }: { color?: string; scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <circle cx="0" cy="-2" r="26" fill={color} opacity="0.18" />
      <path
        d="M 0 18 C 0 18, -22 3, -22 -10 C -22 -18, -15 -24, -8 -24 C -3 -24, 0 -20, 0 -17 C 0 -20, 3 -24, 8 -24 C 15 -24, 22 -18, 22 -10 C 22 3, 0 18, 0 18 Z"
        fill={color}
        stroke="#FFFFFF"
        strokeWidth="2.8"
      />
      <ellipse cx="-9" cy="-12" rx="4.5" ry="3" fill="#FFFFFF" opacity="0.55" transform="rotate(-25 -9 -12)" />
    </g>
  );
}

export function RulesBoard({ checked = 5 }: { checked?: number }) {
  return (
    <g>
      <rect x="-84" y="-66" width="168" height="140" rx="20" fill="#1E293B" opacity="0.15" />
      <rect x="-82" y="-68" width="164" height="136" rx="18" fill="#FFFDF9" stroke="#4338CA" strokeWidth="5" />
      <rect x="-64" y="-54" width="128" height="24" rx="10" fill="#E0E7FF" />
      <text x="0" y="-37" textAnchor="middle" fill="#312E81" fontSize="13.5" fontWeight="800">
        Règles d’or
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(-56, ${-16 + i * 19})`}>
          <circle cx="8" cy="0" r="6.5" fill={i < checked ? '#22C55E' : '#E2E8F0'} />
          <rect x="22" y="-4" width="84" height="8" rx="4" fill={i < checked ? '#A5B4FC' : '#E2E8F0'} />
        </g>
      ))}
    </g>
  );
}

export function WalkieTalkie({ glowing = false }: { glowing?: boolean }) {
  return (
    <g>
      {glowing && (
        <>
          <circle cx="0" cy="-10" r="46" fill="#5EEAD4" opacity="0.22" />
          <circle cx="0" cy="-10" r="34" fill="#5EEAD4" opacity="0.34" />
        </>
      )}
      <line x1="12" y1="-26" x2="18" y2="-52" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
      <circle cx="19" cy="-54" r="4.5" fill={glowing ? '#5EEAD4' : '#94A3B8'} />
      <rect x="-22" y="-26" width="44" height="64" rx="12" fill="#0F766E" stroke="#1E293B" strokeWidth="2.5" />
      <rect x="-14" y="-17" width="28" height="20" rx="5" fill={glowing ? '#99F6E4' : '#CBD5E1'} />
      <circle cx="0" cy="18" r="7" fill="#F5B82E" stroke="#FFFFFF" strokeWidth="1.5" />
    </g>
  );
}

export function ColorfulPlanet({
  color = '#7C3AED',
  stripeColor = '#FDE68A',
  radius = 44,
}: {
  color?: string;
  stripeColor?: string;
  radius?: number;
}) {
  return (
    <g>
      <circle cx="0" cy="0" r={radius + 10} fill={color} opacity="0.18" />
      <circle cx="0" cy="0" r={radius} fill={color} stroke="#FFFFFF" strokeWidth="3.2" />
      <path
        d={`M ${-radius + 8} ${-radius * 0.15} Q 0 ${-radius * 0.35} ${radius - 8} ${-radius * 0.1}`}
        fill="none"
        stroke={stripeColor}
        strokeWidth={radius * 0.2}
        strokeLinecap="round"
        opacity="0.88"
      />
      <circle cx={-radius * 0.32} cy={-radius * 0.28} r={radius * 0.15} fill="#FFFFFF" opacity="0.38" />
    </g>
  );
}

export function SupplyCrystal({ color = '#2DD4BF', scale = 1 }: { color?: string; scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <circle cx="0" cy="0" r="26" fill={color} opacity="0.22" />
      <polygon points="0,-30 21,-5 13,25 -13,25 -21,-5" fill={color} stroke="#0F766E" strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="0,-30 7,-5 0,25 -13,25 -21,-5" fill="#FFFFFF" opacity="0.34" />
      <polygon points="0,-30 14,-5 7,-5" fill="#FFFFFF" opacity="0.45" />
    </g>
  );
}

export function MoonRock({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <path d="M -52 24 Q -48 -28 4 -24 Q 48 -20 56 24 Z" fill="#94A3B8" stroke="#475569" strokeWidth="3" />
      <path d="M -42 0 Q -26 -22 8 -20" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.4" />
      <circle cx="-18" cy="-4" r="8" fill="#64748B" opacity="0.45" />
      <circle cx="22" cy="8" r="6" fill="#64748B" opacity="0.45" />
    </g>
  );
}

export function ShieldAura({ active = true, radius = 84 }: { active?: boolean; radius?: number }) {
  if (!active) return null;
  return (
    <g>
      <circle cx="0" cy="0" r={radius + 10} fill="#FDE68A" fillOpacity="0.14" />
      <circle
        cx="0"
        cy="0"
        r={radius}
        fill="#FEF3C7"
        fillOpacity="0.24"
        stroke="#F5B82E"
        strokeWidth="5"
        strokeDasharray="12 8"
      />
    </g>
  );
}

export function SpaceBench() {
  return (
    <g>
      <ellipse cx="0" cy="38" rx="88" ry="8" fill="#1E293B" opacity="0.16" />
      <rect x="-86" y="-8" width="172" height="19" rx="9" fill="#CBD5E1" stroke="#475569" strokeWidth="2.5" />
      <rect x="-78" y="-3" width="156" height="6" rx="3" fill="#F8FAFC" opacity="0.7" />
      <rect x="-68" y="11" width="14" height="27" rx="4" fill="#64748B" />
      <rect x="54" y="11" width="14" height="27" rx="4" fill="#64748B" />
    </g>
  );
}

export function SpaceBlocks({ variant = 'tower' }: { variant?: 'tower' | 'scattered' }) {
  if (variant === 'scattered') {
    return (
      <g>
        <rect x="-44" y="8" width="28" height="28" rx="6" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5" transform="rotate(-14 -30 22)" />
        <rect x="-6" y="14" width="28" height="28" rx="6" fill="#F5B82E" stroke="#FFFFFF" strokeWidth="1.5" transform="rotate(12 8 28)" />
        <rect x="28" y="2" width="28" height="28" rx="6" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="1.5" transform="rotate(24 42 16)" />
      </g>
    );
  }
  return (
    <g>
      <rect x="-32" y="0" width="32" height="32" rx="6" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2.2" />
      <rect x="0" y="0" width="32" height="32" rx="6" fill="#F5B82E" stroke="#B45309" strokeWidth="2.2" />
      <rect x="-16" y="-32" width="32" height="32" rx="6" fill="#EF4444" stroke="#B91C1C" strokeWidth="2.2" />
      <polygon points="0,-60 -16,-32 16,-32" fill="#22C55E" stroke="#15803D" strokeWidth="2.2" strokeLinejoin="round" />
    </g>
  );
}

export function SpaceGourd({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <rect x="-13" y="-22" width="26" height="44" rx="11" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
      <rect x="-6" y="-30" width="12" height="9" rx="3" fill="#475569" />
      <path d="M -13 0 L 13 0" stroke="#FFFFFF" strokeWidth="4" opacity="0.72" />
      <rect x="-8" y="-16" width="5" height="30" rx="2.5" fill="#FFFFFF" opacity="0.45" />
    </g>
  );
}

export function SpaceBubble({ radius = 26, color = '#93C5FD' }: { radius?: number; color?: string }) {
  return (
    <g>
      <circle cx="0" cy="0" r={radius} fill={color} fillOpacity="0.42" stroke="#FFFFFF" strokeWidth="3.2" />
      <circle cx={-radius * 0.34} cy={-radius * 0.32} r={radius * 0.22} fill="#FFFFFF" opacity="0.88" />
      <circle cx={radius * 0.38} cy={radius * 0.34} r={radius * 0.1} fill="#FBCFE8" opacity="0.78" />
    </g>
  );
}

export function SpaceSpeechBubble({
  x,
  y,
  text,
  tone = 'warm',
}: {
  x: number;
  y: number;
  text: string;
  tone?: 'warm' | 'kind' | 'bold';
}) {
  const bg = tone === 'bold' ? '#FEE2E2' : tone === 'kind' ? '#DCFCE7' : '#FFFDF9';
  const stroke = tone === 'bold' ? '#DC2626' : tone === 'kind' ? '#16A34A' : '#3B82F6';
  const textFill = tone === 'bold' ? '#991B1B' : tone === 'kind' ? '#166534' : '#1E3A8A';
  const width = Math.max(150, Math.min(340, text.length * 9.5 + 36));

  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x={-width / 2} y={-23} width={width} height="48" rx="22" fill="#1E293B" opacity="0.14" />
      <rect
        x={-width / 2}
        y={-26}
        width={width}
        height="48"
        rx="22"
        fill={bg}
        stroke={stroke}
        strokeWidth="3.2"
      />
      <text
        x="0"
        y="4"
        textAnchor="middle"
        fill={textFill}
        fontSize="16"
        fontWeight="800"
        fontFamily="Bricolage Grotesque, sans-serif"
      >
        {text}
      </text>
    </g>
  );
}
