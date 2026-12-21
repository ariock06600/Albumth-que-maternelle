import { StoryPageData } from '../types';

// =========================================================================
// 1. LES ÉTOILES DES ÉMOTIONS DE MILO (Émotions, harcèlement & parole)
// =========================================================================
export const ESPACE_EMOTIONS_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'La station spatiale Brillance',
    paragraphs: [
      'Tout là-haut parmi les étoiles, Milo est un petit astronaute curieux qui vit à bord de la grande station spatiale Brillance.',
      'Il adore flotter près des hublots, mais parfois, dans son ventre et dans sa tête, tout se mélange comme une tempête de poussière d’étoiles.',
    ],
    touchCue: 'Touche Milo près du hublot pour le voir flotter doucement !',
    sceneKey: 'sp_emotions_1',
    accentColor: '#2563EB',
  },
  {
    id: 2,
    title: 'La boule dans le ventre',
    paragraphs: [
      'Ce matin, pendant la récréation spatiale, un grand camarade lui a pris son casque miniature en riant : « Tu es trop petit pour voler ici ! »',
      'Milo sent une grosse boule serrer sa gorge, mais il ne sait pas encore quel mot mettre sur ce qu’il ressent.',
    ],
    touchCue: 'Touche Milo pour écouter battre son cœur tout serré.',
    sceneKey: 'sp_emotions_2',
    accentColor: '#2563EB',
  },
  {
    id: 3,
    title: 'Le carnet de la commandante',
    paragraphs: [
      'La commandante Iris remarque son air tout silencieux et l’invite à explorer trois petites planètes magiques avec elle.',
      '« Chaque émotion est comme une étoile qui nous envoie un message important, Milo », explique-t-elle gentiment.',
    ],
    dialogue: '« Viens, on va apprendre à les nommer ensemble. »',
    touchCue: 'Touche le vaisseau pour décoller vers la première planète !',
    sceneKey: 'sp_emotions_3',
    accentColor: '#2563EB',
  },
  {
    id: 4,
    title: 'La planète Soleil-d’Or',
    paragraphs: [
      'Sur la première planète, tout brille d’une lumière jaune et chaude. Des petites étoiles bondissent en riant.',
      'Milo sourit tout seul : il reconnaît la sensation légère dans sa poitrine quand il s’amuse avec ses amis.',
    ],
    dialogue: '« C’est la JOIE ! Elle me donne envie de sauter ! »',
    touchCue: 'Touche l’étoile dorée pour faire briller la joie !',
    sceneKey: 'sp_emotions_4',
    accentColor: '#D97706',
  },
  {
    id: 5,
    title: 'La planète Pluie-Bleue',
    paragraphs: [
      'La planète suivante est douce et bleue comme un nuage d’été. Milo repense à la moquerie de ce matin et une petite larme roule sur sa joue.',
      'La commandante lui tend un mouchoir tout doux : « Tu as le droit de ressentir ça, petit astronaute. »',
    ],
    dialogue: '« Ça s’appelle la TRISTESSE. Elle a besoin d’un câlin et d’être écoutée. »',
    touchCue: 'Touche doucement Milo pour lui envoyer du réconfort.',
    sceneKey: 'sp_emotions_5',
    accentColor: '#0284C7',
  },
  {
    id: 6,
    title: 'La planète Volcan-Rouge',
    paragraphs: [
      'Plus loin, Milo se rappelle que ce camarade l’a aussi bousculé hier près du couloir des étoiles.',
      'Soudain, ses joues deviennent chaudes et ses poings se serrent. Il reconnaît cette grande énergie qui gronde.',
    ],
    dialogue: '« C’est la COLÈRE ! Elle me dit que quelque chose n’est pas juste. »',
    touchCue: 'Touche la planète rouge pour voir Milo souffler et calmer sa colère.',
    sceneKey: 'sp_emotions_6',
    accentColor: '#DC2626',
  },
  {
    id: 7,
    title: 'La planète Ombre-Douce',
    paragraphs: [
      'Enfin, un bruit résonne derrière un cratère. Milo ouvre grand les yeux et fait un pas en arrière.',
      'Il comprend que cette petite alarme dans son ventre n’est pas honteuse : elle veut juste le protéger.',
    ],
    dialogue: '« C’est la PEUR ! Et je peux toujours demander qu’on m’accompagne. »',
    touchCue: 'Touche la lampe près du cratère pour éclairer la planète !',
    sceneKey: 'sp_emotions_7',
    accentColor: '#0F766E',
  },
  {
    id: 8,
    title: 'Comprendre ce qui se passe',
    paragraphs: [
      'De retour dans la station, Milo rassemble ses quatre étoiles de couleur. Il comprend enfin tout ce qui se mélangeait dans son cœur.',
      'Les moqueries répétées et les bousculades, ce n’est pas un jeu : ça fait mal et ça s’appelle du harcèlement.',
    ],
    touchCue: 'Touche les quatre étoiles colorées pour les allumer ensemble !',
    sceneKey: 'sp_emotions_8',
    accentColor: '#2563EB',
  },
  {
    id: 9,
    title: 'Parler avec sa vraie voix',
    paragraphs: [
      'Milo serre la main de la commandante Iris et ose raconter ce qui s’est passé dans le couloir et pendant la récréation.',
      'À mesure qu’il met des mots sur ses émotions, son ventre se détend comme par magie.',
    ],
    dialogue: '« Quand il se moque de moi tous les jours, j’ai peur et je suis triste. »',
    touchCue: 'Touche Milo pour faire apparaître son message tout courageux !',
    sceneKey: 'sp_emotions_9',
    accentColor: '#2563EB',
  },
  {
    id: 10,
    title: 'La protection des grands',
    paragraphs: [
      'La commandante le félicite chaleureusement : « Merci de m’en avoir parlé, Milo. Tu es très courageux et je vais m’en occuper tout de suite. »',
      'Elle va parler calmement au camarade pour lui rappeler que personne n’a le droit d’embêter ou de rabaisser un autre astronaute.',
    ],
    touchCue: 'Touche la commandante Iris pour voir son bouclier de protection.',
    sceneKey: 'sp_emotions_10',
    accentColor: '#15803D',
  },
  {
    id: 11,
    title: 'Un équipage rassurant',
    paragraphs: [
      'L’après-midi, tout l’équipage joue ensemble sans moqueries. Quand un petit astronaute se sent un peu bizarre, il peut maintenant lever sa carte étoile.',
      'Tout le monde écoute et respecte ce que chacun ressent.',
    ],
    touchCue: 'Touche les amis astronautes pour les voir jouer en paix !',
    sceneKey: 'sp_emotions_11',
    accentColor: '#2563EB',
  },
  {
    id: 12,
    title: 'Le cœur léger parmi les étoiles',
    paragraphs: [
      'Avant de dormir sous le dôme vitré, Milo admire les constellations avec le sourire.',
      'Il sait maintenant que toutes les émotions sont normales, et que parler de ce que l’on ressent ouvre toujours la porte à la paix.',
    ],
    touchCue: 'Touche le ciel étoilé pour fêter la victoire de Milo !',
    sceneKey: 'sp_emotions_12',
    accentColor: '#2563EB',
  },
];

// =========================================================================
// 2. LES MOTS COMÈTES DE LÉA ET SACHA (Le pouvoir des mots)
// =========================================================================
export const ESPACE_MOTS_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'À bord du vaisseau Éclair',
    paragraphs: [
      'Dans la grande salle de pilotage du vaisseau Éclair, Léa et Sacha préparent un jeu de construction spatiale.',
      'Ils ont chacun une pile de blocs brillants pour bâtir une fusée géante.',
    ],
    touchCue: 'Touche le vaisseau pour voir briller les écrans du poste !',
    sceneKey: 'sp_mots_1',
    accentColor: '#D93829',
  },
  {
    id: 2,
    title: 'Le bloc qui manque',
    paragraphs: [
      'Sacha pose le dernier bloc bleu tout en haut, mais Léa glisse son coude par mégarde : badaboum ! La fusée s’écroule sur le sol du vaisseau.',
      'Sacha sent sa colère bondir comme une fusée.',
    ],
    touchCue: 'Touche les blocs pour voir le petit accident !',
    sceneKey: 'sp_mots_2',
    accentColor: '#D93829',
  },
  {
    id: 3,
    title: 'Une comète qui pique',
    paragraphs: [
      'Sans réfléchir, Sacha lance un mot très méchant, qui file à toute vitesse comme une comète pleine de cailloux :',
      '« Tu es vraiment nulle, tu casses toujours tout ! »',
    ],
    touchCue: 'Touche la comète rouge pour voir comme un mot peut piquer.',
    sceneKey: 'sp_mots_3',
    accentColor: '#DC2626',
  },
  {
    id: 4,
    title: 'Une deuxième comète',
    paragraphs: [
      'Vexée et blessée, Léa répond aussitôt avec une autre parole qui fait mal :',
      '« Et toi, tu es méchant, je ne veux plus jamais jouer avec toi ! »',
    ],
    touchCue: 'Touche Léa pour observer sa tristesse et sa colère.',
    sceneKey: 'sp_mots_4',
    accentColor: '#DC2626',
  },
  {
    id: 5,
    title: 'Le silence froid',
    paragraphs: [
      'Tout à coup, la cabine devient toute grise et silencieuse. Léa baisse la tête et Sacha croise les bras loin d’elle.',
      'Les mots méchants laissent comme une petite égratignure invisible sur le cœur.',
    ],
    touchCue: 'Touche les deux amis pour voir la distance entre eux.',
    sceneKey: 'sp_mots_5',
    accentColor: '#475569',
  },
  {
    id: 6,
    title: 'Le robot analyseur de mots',
    paragraphs: [
      'Le robot protecteur Bip-Bop arrive en roulant et projette deux écrans lumineux au milieu de la pièce.',
      '« Attention ! Mes capteurs détectent des mots qui font du mal ! » bippe-t-il doucement.',
    ],
    touchCue: 'Touche le robot pour ouvrir les deux écrans de mots !',
    sceneKey: 'sp_mots_6',
    accentColor: '#0284C7',
  },
  {
    id: 7,
    title: 'Les mots qui blessent',
    paragraphs: [
      'Sur l’écran rouge, des éclairs gris clignotent : « Tu es nul », « Va-t’en », « Tu m’énerves », « Je te déteste ».',
      '« Ces mots abîment la confiance et rendent tout le monde triste », explique doucement la commandante.',
    ],
    touchCue: 'Touche le nuage sombre pour le comprendre puis le dissiper.',
    sceneKey: 'sp_mots_7',
    accentColor: '#DC2626',
  },
  {
    id: 8,
    title: 'Les mots qui font du bien',
    paragraphs: [
      'Sur l’écran vert, des étoiles dorées s’allument : « Pardon », « S’il te plaît », « Merci », « Tu veux réessayer ? », « Je peux t’aider ».',
      '« Regardez ! Ces mots réchauffent le cœur et réparent l’amitié ! »',
    ],
    touchCue: 'Touche les étoiles vertes pour les faire rayonner !',
    sceneKey: 'sp_mots_8',
    accentColor: '#15803D',
  },
  {
    id: 9,
    title: 'Le vrai pouvoir des paroles',
    paragraphs: [
      'Sacha regarde Léa et comprend que sa bouche a un vrai super-pouvoir : celui de blesser… ou celui de soigner.',
      'Il respire un grand coup et fait le premier pas vers son amie.',
    ],
    dialogue: '« Pardon Léa, je n’aurais pas dû te dire ça. »',
    touchCue: 'Touche Sacha pour l’aider à dire un joli mot qui répare !',
    sceneKey: 'sp_mots_9',
    accentColor: '#15803D',
  },
  {
    id: 10,
    title: 'La réponse douce de Léa',
    paragraphs: [
      'Les épaules de Léa se détendent aussitôt. Un petit sourire revient sur son visage.',
      '« Pardon aussi Sacha, je suis désolée d’avoir cassé ta fusée sans faire exprès. »',
    ],
    touchCue: 'Touche Léa pour voir son sourire revenir !',
    sceneKey: 'sp_mots_10',
    accentColor: '#15803D',
  },
  {
    id: 11,
    title: 'Reconstruire encore plus haut',
    paragraphs: [
      'Ensemble, ils ramassent les blocs brillants. Cette fois, ils s’encouragent avec des mots doux : « Bien joué ! », « Passe-moi le bleu, s’il te plaît ! »',
      'La nouvelle fusée est encore plus solide qu’avant !',
    ],
    touchCue: 'Touche la fusée pour la faire grandir grâce aux mots gentils !',
    sceneKey: 'sp_mots_11',
    accentColor: '#D97706',
  },
  {
    id: 12,
    title: 'Des étoiles plein la voix',
    paragraphs: [
      'Dans le vaisseau Éclair, les comètes rouges ont disparu pour laisser place à une pluie d’étoiles dorées.',
      'Léa et Sacha savent maintenant choisir des mots qui font du bien.',
    ],
    touchCue: 'Touche Léa et Sacha pour célébrer leur belle amitié !',
    sceneKey: 'sp_mots_12',
    accentColor: '#D93829',
  },
];

// =========================================================================
// 3. BIP-BOP, LE PETIT ROBOT OUBLIÉ (Empathie)
// =========================================================================
export const ESPACE_ROBOT_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'La base lunaire Clair-de-Lune',
    paragraphs: [
      'Sur la lune toute douce et argentée, les astronautes et les robots vivent ensemble dans la base Clair-de-Lune.',
      'Chaque soir, tout le monde se retrouve sur la cour des cratères pour jouer à la balle rebondissante.',
    ],
    touchCue: 'Touche la balle pour la voir rebondir doucement sur la lune !',
    sceneKey: 'sp_robot_1',
    accentColor: '#0284C7',
  },
  {
    id: 2,
    title: 'Voici Bip-Bop',
    paragraphs: [
      'Bip-Bop est un petit robot rond qui couine un peu quand il roule vite. Il a des roues toutes simples et une lumière bleue sur le ventre.',
      'Il rêve de jouer à la balle avec les autres enfants astronautes.',
    ],
    touchCue: 'Touche Bip-Bop pour voir clignoter son petit cœur lumineux !',
    sceneKey: 'sp_robot_2',
    accentColor: '#0284C7',
  },
  {
    id: 3,
    title: 'Pas cette fois…',
    paragraphs: [
      'Quand Bip-Bop s’approche en faisant « Bip-bop ! », un groupe d’enfants lève la main et détourne les yeux :',
      '« Non, tu es trop lent avec tes roues ! Va ranger les caisses tout seul. »',
    ],
    touchCue: 'Touche le groupe pour voir Bip-Bop s’arrêter tout triste.',
    sceneKey: 'sp_robot_3',
    accentColor: '#475569',
  },
  {
    id: 4,
    title: 'Tout seul derrière le rocher',
    paragraphs: [
      'Bip-Bop s’éloigne doucement et se gare derrière un gros rocher lunaire. Sa petite lumière bleue devient toute pâle.',
      'Même un robot a mal au cœur quand on l’écarte du jeu.',
    ],
    touchCue: 'Touche doucement Bip-Bop pour remarquer sa peine.',
    sceneKey: 'sp_robot_4',
    accentColor: '#0284C7',
  },
  {
    id: 5,
    title: 'Noam observe la scène',
    paragraphs: [
      'Près du dôme, le jeune astronaute Noam a tout vu. D’abord, il a envie de continuer à jouer avec les autres.',
      'Puis il regarde le petit robot tout seul, et une drôle de question arrive dans sa tête.',
    ],
    touchCue: 'Touche Noam qui réfléchit près de la base lunaire.',
    sceneKey: 'sp_robot_5',
    accentColor: '#0284C7',
  },
  {
    id: 6,
    title: 'Et si c’était moi ?',
    paragraphs: [
      'Noam ferme un instant les yeux et imagine que c’est LUI qu’on laisse tout seul derrière le rocher pendant que les autres rient.',
      'Aussitôt, il sent son propre cœur se serrer un peu.',
    ],
    dialogue: '« Ooh… je me sentirais tellement triste et petit… »',
    touchCue: 'Touche Noam pour le voir comprendre ce que ressent Bip-Bop !',
    sceneKey: 'sp_robot_6',
    accentColor: '#7C3AED',
  },
  {
    id: 7,
    title: 'La magie de l’empathie',
    paragraphs: [
      'Se mettre à la place de l’autre pour imaginer ce qu’il ressent, ça porte un très joli nom : l’empathie.',
      'Grâce à l’empathie, Noam sait exactement quoi faire.',
    ],
    touchCue: 'Touche le cœur lumineux entre Noam et Bip-Bop !',
    sceneKey: 'sp_robot_7',
    accentColor: '#DB2777',
  },
  {
    id: 8,
    title: 'Un pas vers le rocher',
    paragraphs: [
      'Noam laisse la balle, marche jusqu’au rocher lunaire et s’accroupit à la hauteur de Bip-Bop.',
      '« Bonjour Bip-Bop ! Tu as de la peine parce qu’on ne t’a pas laissé jouer ? »',
    ],
    touchCue: 'Touche Noam pour le voir s’approcher avec douceur !',
    sceneKey: 'sp_robot_8',
    accentColor: '#0284C7',
  },
  {
    id: 9,
    title: 'Un rôle génial',
    paragraphs: [
      'L’écran du petit robot affiche un sourire timide. « Bip ! Je ne cours pas vite, mais je lance super bien avec mon bras ! »',
      'Noam rit : « Parfait ! Tu vas être notre super lanceur d’étoiles ! »',
    ],
    touchCue: 'Touche Bip-Bop pour voir son grand sourire s’allumer !',
    sceneKey: 'sp_robot_9',
    accentColor: '#15803D',
  },
  {
    id: 10,
    title: 'Parler aux autres enfants',
    paragraphs: [
      'Noam ramène Bip-Bop auprès du groupe et dit doucement : « Imaginez que vous soyez tout seuls derrière un rocher… ça fait mal. Bip-Bop peut jouer avec nous ! »',
      'Les autres enfants baissent les yeux et comprennent aussitôt.',
    ],
    touchCue: 'Touche les autres astronautes pour qu’ils accueillent Bip-Bop !',
    sceneKey: 'sp_robot_10',
    accentColor: '#0284C7',
  },
  {
    id: 11,
    title: 'La grande partie lunaire',
    paragraphs: [
      'Bip-Bop attrape la balle et la renvoie dans les airs avec une précision incroyable ! Tous les enfants applaudissent.',
      '« Bravo Bip-Bop ! On est tellement contents que tu joues avec nous ! »',
    ],
    touchCue: 'Touche la balle pour la lancer très haut avec Bip-Bop !',
    sceneKey: 'sp_robot_11',
    accentColor: '#D97706',
  },
  {
    id: 12,
    title: 'Tous les cœurs allumés',
    paragraphs: [
      'Le soir venu, la lumière bleue de Bip-Bop brille aussi fort que la lune.',
      'Penser à ce que ressent l’autre rend toute la base lunaire beaucoup plus douce.',
    ],
    touchCue: 'Touche Bip-Bop et ses amis pour célébrer leur amitié !',
    sceneKey: 'sp_robot_12',
    accentColor: '#0284C7',
  },
];

// =========================================================================
// 4. LA PLANÈTE ARC-EN-ÉTOILES (Différences & inclusion)
// =========================================================================
export const ESPACE_PLANETE_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'Une planète toute colorée',
    paragraphs: [
      'Bien loin de la Terre brille la planète Arc-en-Étoiles, où l’herbe est turquoise et les fleurs chantent doucement au vent.',
      'C’est un endroit plein de surprises et de couleurs joyeuses.',
    ],
    touchCue: 'Touche la planète colorée pour la faire scintiller !',
    sceneKey: 'sp_planete_1',
    accentColor: '#7C3AED',
  },
  {
    id: 2,
    title: 'Des habitants uniques',
    paragraphs: [
      'Sur cette planète, personne ne se ressemble ! Les Ronds sont grands et bleus, les Étoiles sont petits et dorés, et les Triangles sautent en parlant avec de jolies notes musicales.',
    ],
    touchCue: 'Touche les trois amis pour découvrir leurs jolies différences !',
    sceneKey: 'sp_planete_2',
    accentColor: '#7C3AED',
  },
  {
    id: 3,
    title: 'La grande porte des jeux',
    paragraphs: [
      'Un jour, une nouvelle astronaute, Nina, atterrit sur la planète pour organiser le grand festival des lumières.',
      'Elle remarque vite que les Ronds ne veulent jouer qu’entre Ronds.',
    ],
    touchCue: 'Touche la fusée de Nina qui vient d’atterrir !',
    sceneKey: 'sp_planete_3',
    accentColor: '#7C3AED',
  },
  {
    id: 4,
    title: 'Pas comme nous !',
    paragraphs: [
      'Quand le petit Triangle jaune et la toute petite Étoile rose s’approchent, un groupe de Ronds dit : « Non ! Vous n’avez pas la même forme et vous parlez bizarrement ! »',
      'Triangle et Étoile repartent le cœur tout chiffonnés.',
    ],
    touchCue: 'Touche Triangle et Étoile pour leur envoyer un sourire.',
    sceneKey: 'sp_planete_4',
    accentColor: '#475569',
  },
  {
    id: 5,
    title: 'Un festival tout gris',
    paragraphs: [
      'Les Ronds essayent d’allumer la grande guirlande du festival, mais impossible : il faut être grand ET agile ET bon chanteur en même temps !',
      'Sans leurs autres voisins, la place reste toute terne.',
    ],
    touchCue: 'Touche la guirlande qui attend toutes les couleurs !',
    sceneKey: 'sp_planete_5',
    accentColor: '#64748B',
  },
  {
    id: 6,
    title: 'Nina lance un défi rigolo',
    paragraphs: [
      'Nina rassemble tout le monde avec le sourire : « Et si chacun montrait son super talent unique ? »',
      'D’abord timides, tous acceptent de regarder.',
    ],
    touchCue: 'Touche Nina pour lancer la présentation des talents !',
    sceneKey: 'sp_planete_6',
    accentColor: '#7C3AED',
  },
  {
    id: 7,
    title: 'Le talent des Étoiles',
    paragraphs: [
      'La petite Étoile rose se glisse tout en haut de la tour grâce à sa petite taille et accroche le fil doré !',
      '« Oh ! Nous, on était trop grands pour passer là ! » s’étonnent les Ronds.',
    ],
    touchCue: 'Touche la petite Étoile pour la voir grimper avec agilité !',
    sceneKey: 'sp_planete_7',
    accentColor: '#DB2777',
  },
  {
    id: 8,
    title: 'Le chant des Triangles',
    paragraphs: [
      'Puis le Triangle jaune chante sa mélodie rigolote : « Tili-tala-bop ! » Aussitôt, toutes les fleurs de la planète s’ouvrent et s’illuminent !',
      'Même sa façon différente de parler est magique.',
    ],
    touchCue: 'Touche le Triangle pour faire chanter les fleurs !',
    sceneKey: 'sp_planete_8',
    accentColor: '#D97706',
  },
  {
    id: 9,
    title: 'La force des Ronds',
    paragraphs: [
      'Enfin, les Ronds soulèvent facilement les grosses lanternes lumineuses et les posent doucement autour de la fête.',
      'Chacun apporte quelque chose d’extraordinaire !',
    ],
    touchCue: 'Touche les Ronds pour soulever les belles lanternes !',
    sceneKey: 'sp_planete_9',
    accentColor: '#2563EB',
  },
  {
    id: 10,
    title: 'Désolés et curieux',
    paragraphs: [
      'Le chef des Ronds s’approche de Triangle et Étoile : « Pardon d’avoir refusé vos différences. C’est tellement plus chouette avec vous ! »',
      'Tous se sourient et apprennent même à dire bonjour en chantant.',
    ],
    touchCue: 'Touche les amis pour échanger un bonjour joyeux !',
    sceneKey: 'sp_planete_10',
    accentColor: '#15803D',
  },
  {
    id: 11,
    title: 'L’arc-en-ciel s’allume',
    paragraphs: [
      'D’un seul coup, toutes les lumières bleues, jaunes, roses et vertes scintillent ensemble au-dessus de la planète.',
      'Une seule couleur aurait été triste, mais toutes ensemble elles font un arc-en-ciel !',
    ],
    touchCue: 'Touche le ciel pour faire briller toutes les couleurs !',
    sceneKey: 'sp_planete_11',
    accentColor: '#7C3AED',
  },
  {
    id: 12,
    title: 'Différents et grands amis',
    paragraphs: [
      'Depuis ce jour, Ronds, Triangles, Étoiles et astronautes jouent tous ensemble sur Arc-en-Étoiles.',
      'On peut être très différents et devenir les meilleurs amis du monde !',
    ],
    touchCue: 'Touche tout le groupe pour danser sous les étoiles !',
    sceneKey: 'sp_planete_12',
    accentColor: '#7C3AED',
  },
];

// =========================================================================
// 5. UN VRAI AMI SUR LA PLANÈTE ZÉPHYR (La véritable amitié)
// =========================================================================
export const ESPACE_AMITIE_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'Mission sur la planète Zéphyr',
    paragraphs: [
      'Aujourd’hui, les jeunes explorateurs atterrissent sur la planète inconnue Zéphyr pour trouver trois cristaux verts.',
      'Le jeune astronaute Tom est très excité par cette grande mission en équipe.',
    ],
    touchCue: 'Touche le petit rover pour partir explorer la planète !',
    sceneKey: 'sp_amitie_1',
    accentColor: '#15803D',
  },
  {
    id: 2,
    title: 'La promesse de Max',
    paragraphs: [
      'Un grand garçon, Max, dit à Tom : « Je suis ton meilleur ami si tu me donnes tout ton goûter et que tu ne parles plus à Maya ! »',
      'Tom hésite : il a envie d’avoir un ami, mais cette demande lui paraît bizarre.',
    ],
    touchCue: 'Touche Tom qui se pose des questions dans son casque.',
    sceneKey: 'sp_amitie_2',
    accentColor: '#475569',
  },
  {
    id: 3,
    title: 'Une drôle d’épreuve',
    paragraphs: [
      'En chemin, Max court très vite devant sans jamais attendre Tom, puis rit quand Tom trébuche sur un petit caillou.',
      '« Dépêche-toi, sinon je te laisse tout seul ! » lance Max.',
    ],
    touchCue: 'Touche Tom pour l’aider à se relever doucement.',
    sceneKey: 'sp_amitie_3',
    accentColor: '#D93829',
  },
  {
    id: 4,
    title: 'Maya tend la main',
    paragraphs: [
      'Juste derrière, Maya s’arrête aussitôt ! Elle aide Tom à se relever, époussette sa combinaison et vérifie que son genou va bien.',
      '« Ça va Tom ? Tu peux t’appuyer sur moi si tu veux ! »',
    ],
    touchCue: 'Touche Maya pour voir son joli geste d’entraide !',
    sceneKey: 'sp_amitie_4',
    accentColor: '#15803D',
  },
  {
    id: 5,
    title: 'Partager la gourde',
    paragraphs: [
      'Sur le sentier poussiéreux, Tom a oublié sa gourde dans le vaisseau. Maya sort aussitôt la sienne et la partage volontiers avec lui.',
      '« Tiens, on boit moitié-moitié ! »',
    ],
    touchCue: 'Touche la gourde entre Tom et Maya pour partager !',
    sceneKey: 'sp_amitie_5',
    accentColor: '#0284C7',
  },
  {
    id: 6,
    title: 'Quand on exclut',
    paragraphs: [
      'Plus loin, Max aperçoit un cristal vert coincé entre deux rochers. Il pousse tout le monde : « C’est le MIEN ! Personne n’a le droit de regarder ! »',
      'Tom voit clairement que ce comportement ne rend personne heureux.',
    ],
    touchCue: 'Touche les rochers pour observer la scène.',
    sceneKey: 'sp_amitie_6',
    accentColor: '#DC2626',
  },
  {
    id: 7,
    title: 'Comprendre la différence',
    paragraphs: [
      'Dans sa tête, tout devient lumineux comme une étoile : un ami qui exclut, qui se moque ou qui force à rejeter les autres, ce n’est pas un vrai ami.',
      'Un vrai ami écoute, aide, respecte et partage.',
    ],
    touchCue: 'Touche l’étoile verte qui éclaire l’idée de Tom !',
    sceneKey: 'sp_amitie_7',
    accentColor: '#15803D',
  },
  {
    id: 8,
    title: 'À deux, c’est plus facile',
    paragraphs: [
      'Tom et Maya unissent leurs forces pour soulever doucement la branche qui cache les deux derniers cristaux verts.',
      'Un, deux, trois : bravo ! Mission réussie grâce à l’entraide !',
    ],
    touchCue: 'Touche les cristaux verts pour les ramasser ensemble !',
    sceneKey: 'sp_amitie_8',
    accentColor: '#15803D',
  },
  {
    id: 9,
    title: 'La bonne nouvelle pour Max',
    paragraphs: [
      'Quand Max s’aperçoit que le troisième cristal est trop haut pour lui tout seul, Tom et Maya ne se moquent pas.',
      '« Tu veux qu’on t’aide, Max ? Mais ici, on partage et on joue tous ensemble ! »',
    ],
    touchCue: 'Touche Tom pour offrir une vraie main d’amitié !',
    sceneKey: 'sp_amitie_9',
    accentColor: '#15803D',
  },
  {
    id: 10,
    title: 'Un nouveau départ',
    paragraphs: [
      'Surpris par tant de gentillesse, Max rougit un peu : « Pardon d’avoir voulu tout garder et de m’être moqué… Merci de m’aider. »',
      'Il comprend qu’une vraie amitié ne se commande pas : elle se construit avec respect.',
    ],
    touchCue: 'Touche les trois explorateurs pour valider le pacte d’amitié !',
    sceneKey: 'sp_amitie_10',
    accentColor: '#15803D',
  },
  {
    id: 11,
    title: 'Retour triomphal au vaisseau',
    paragraphs: [
      'Tom, Maya et Max rapportent les trois cristaux brillants à la commandante en riant.',
      'Ils posent le drapeau vert sur la colline de Zéphyr.',
    ],
    touchCue: 'Touche le drapeau pour le planter fièrement sur Zéphyr !',
    sceneKey: 'sp_amitie_11',
    accentColor: '#15803D',
  },
  {
    id: 12,
    title: 'Ce qu’est un vrai ami',
    paragraphs: [
      'Tom sait désormais reconnaître une vraie amitié : c’est quelqu’un avec qui on se sent libre, respecté, aidé et joyeux.',
      'Et lui aussi sera ce vrai ami pour les autres !',
    ],
    touchCue: 'Touche Tom et Maya pour célébrer cette belle amitié !',
    sceneKey: 'sp_amitie_12',
    accentColor: '#15803D',
  },
];

// =========================================================================
// 6. LE GRAND NON D’INÈS (Dire non et se protéger)
// =========================================================================
export const ESPACE_DIRE_NON_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'Le laboratoire des bulles',
    paragraphs: [
      'Dans la station spatiale, Inès adore dessiner des cartes des étoiles avec ses crayons brillants.',
      'Elle se sent très concentrée et contente de son travail.',
    ],
    touchCue: 'Touche la carte des étoiles d’Inès pour la faire scintiller !',
    sceneKey: 'sp_dire_non_1',
    accentColor: '#DC2626',
  },
  {
    id: 2,
    title: 'Le camarade qui embête',
    paragraphs: [
      'Mais Léo arrive derrière elle et tire sur la manche de sa combinaison en riant : « Allez, donne-moi tes crayons ! Fais pas la timide ! »',
      'Inès n’aime pas du tout ça.',
    ],
    touchCue: 'Touche Inès qui n’est pas d’accord.',
    sceneKey: 'sp_dire_non_2',
    accentColor: '#DC2626',
  },
  {
    id: 3,
    title: 'La petite voix qui hésite',
    paragraphs: [
      'Inès a envie de dire quelque chose, mais elle a un peu peur de fâcher Léo. Elle murmure tout bas : « Euh… arrête… »',
      'Tellement doucement que Léo continue de tirer sur ses affaires.',
    ],
    touchCue: 'Touche le bouton bouclier pour donner de la force à Inès !',
    sceneKey: 'sp_dire_non_3',
    accentColor: '#D97706',
  },
  {
    id: 4,
    title: 'Tu as le droit de refuser !',
    paragraphs: [
      'Soudain, Inès se souvient du secret de la commandante : personne n’a le droit de t’embêter ou de prendre ce qui t’appartient.',
      'Tu as toujours le droit de dire NON quand un jeu ou un geste ne te plaît pas.',
    ],
    touchCue: 'Touche l’étoile de courage au-dessus d’Inès !',
    sceneKey: 'sp_dire_non_4',
    accentColor: '#DC2626',
  },
  {
    id: 5,
    title: 'Préparer son bouclier de mots',
    paragraphs: [
      'Inès pose bien ses deux pieds sur le sol aimanté, respire un bon coup et relève fièrement le menton.',
      'Elle tient sa main bien ouverte devant elle, comme un panneau STOP.',
    ],
    touchCue: 'Touche Inès pour la voir se tenir droite et solide !',
    sceneKey: 'sp_dire_non_5',
    accentColor: '#DC2626',
  },
  {
    id: 6,
    title: 'Un grand NON tout clair !',
    paragraphs: [
      'D’une voix calme, ferme et courageuse, Inès regarde Léo dans les yeux :',
      '« NON, j’ai dit STOP ! Je ne veux pas que tu tires sur ma manche ni que tu prennes mes crayons ! »',
    ],
    touchCue: 'Touche la bulle pour envoyer le grand NON clair d’Inès !',
    sceneKey: 'sp_dire_non_6',
    accentColor: '#DC2626',
  },
  {
    id: 7,
    title: 'Les mots justes qui protègent',
    paragraphs: [
      'Sa voix est forte sans crier ni taper. Léo, tout surpris d’entendre une limite si claire, lâche aussitôt la manche d’Inès.',
      'Il comprend enfin qu’Inès n’était pas en train de rigoler.',
    ],
    touchCue: 'Touche le bouclier invisible qui protège Inès !',
    sceneKey: 'sp_dire_non_7',
    accentColor: '#0284C7',
  },
  {
    id: 8,
    title: 'Et si l’autre n’écoute pas ?',
    paragraphs: [
      'Inès se rappelle aussi la deuxième règle : si un camarade continue quand même après un grand NON, je m’éloigne et je vais prévenir un adulte.',
      'Elle garde cette idée précieuse bien en tête.',
    ],
    touchCue: 'Touche la porte de la salle de contrôle rassurante.',
    sceneKey: 'sp_dire_non_8',
    accentColor: '#0F766E',
  },
  {
    id: 9,
    title: 'La réponse de la scientifique',
    paragraphs: [
      'La scientifique de la station a entendu la voix assurée d’Inès et s’approche : « Bravo Inès, tu t’es exprimée très clairement ! Léo, il faut respecter quand un camarade dit non. »',
    ],
    touchCue: 'Touche la scientifique pour entendre ses mots encourageants !',
    sceneKey: 'sp_dire_non_9',
    accentColor: '#15803D',
  },
  {
    id: 10,
    title: 'Savoir s’excuser',
    paragraphs: [
      'Léo baisse la tête et répond : « Pardon Inès, je ne savais pas que ça t’embêtait autant. Je vais te demander gentiment la prochaine fois. »',
    ],
    touchCue: 'Touche Léo pour valider ses excuses !',
    sceneKey: 'sp_dire_non_10',
    accentColor: '#15803D',
  },
  {
    id: 11,
    title: 'Retrouver son calme',
    paragraphs: [
      'Inès ressent une grande fierté dans son cœur : elle a su se protéger avec des mots justes, tout en restant calme.',
      'Elle continue son joli dessin d’étoiles en toute tranquillité.',
    ],
    touchCue: 'Touche la carte des étoiles terminée !',
    sceneKey: 'sp_dire_non_11',
    accentColor: '#D97706',
  },
  {
    id: 12,
    title: 'Fière de ses limites',
    paragraphs: [
      'Dans l’espace comme à l’école, ton corps et tes affaires méritent le respect.',
      'Dire « NON » clairement, c’est prendre soin de soi avec courage !',
    ],
    touchCue: 'Touche Inès pour applaudir son beau courage !',
    sceneKey: 'sp_dire_non_12',
    accentColor: '#DC2626',
  },
];

// =========================================================================
// 7. LE MESSAGE VERS LA COMMANDANTE (Demander de l’aide à un adulte)
// =========================================================================
export const ESPACE_DEMANDER_AIDE_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'Un secret un peu lourd',
    paragraphs: [
      'Depuis trois jours, le jeune astronaute Lucas porte comme un gros caillou invisible dans son sac à dos spatial.',
      'Dans la salle de sport, deux grands se moquent de lui dès qu’il essaye de sauter en apesanteur.',
    ],
    touchCue: 'Touche Lucas qui marche lentement dans le couloir.',
    sceneKey: 'sp_demander_aide_1',
    accentColor: '#0F766E',
  },
  {
    id: 2,
    title: 'Peur d’en parler',
    paragraphs: [
      'Lucas n’ose pas en parler. Il se demande : « Et si on me traite de bébé ? Et si ça ne sert à rien ? »',
      'Mais plus il garde son secret tout seul, plus le caillou devient lourd.',
    ],
    touchCue: 'Touche Lucas pour voir son petit nuage de soucis.',
    sceneKey: 'sp_demander_aide_2',
    accentColor: '#475569',
  },
  {
    id: 3,
    title: 'Un robot protecteur attentif',
    paragraphs: [
      'Près de l’écoutille, le robot protecteur Bip-Bop remarque que Lucas n’a plus son grand sourire.',
      'Il fait clignoter une lumière verte rassurante : « Tu sembles inquiet, Lucas. Tu n’es pas obligé de porter ça tout seul. »',
    ],
    touchCue: 'Touche le robot protecteur pour entendre son message doux !',
    sceneKey: 'sp_demander_aide_3',
    accentColor: '#0284C7',
  },
  {
    id: 4,
    title: 'Les adultes de confiance',
    paragraphs: [
      'Bip-Bop lui montre sur son écran tous les adultes prêts à l’écouter : la commandante Iris, le scientifique Solal, ou même un robot protecteur.',
      '« Demander de l’aide, ce n’est jamais être un bébé : c’est être très malin ! »',
    ],
    touchCue: 'Touche l’écran pour illuminer l’équipe d’adultes de confiance !',
    sceneKey: 'sp_demander_aide_4',
    accentColor: '#0F766E',
  },
  {
    id: 5,
    title: 'Allumer le talkie-walkie',
    paragraphs: [
      'Lucas prend le petit talkie-walkie brillant accroché à sa ceinture. Son cœur bat vite, mais il appuie sur le bouton vert.',
      '« Allô commandante Iris ? J’ai besoin de te parler, s’il te plaît… »',
    ],
    touchCue: 'Touche le talkie-walkie pour envoyer le message !',
    sceneKey: 'sp_demander_aide_5',
    accentColor: '#15803D',
  },
  {
    id: 6,
    title: 'La porte ouverte de la commandante',
    paragraphs: [
      'Aussitôt, la commandante Iris arrête de regarder ses écrans et s’accroupit à la hauteur de Lucas avec un regard doux.',
      '« Je suis là, je t’écoute. Prends tout ton temps. »',
    ],
    touchCue: 'Touche la commandante pour voir son accueil rassurant !',
    sceneKey: 'sp_demander_aide_6',
    accentColor: '#0F766E',
  },
  {
    id: 7,
    title: 'Tout raconter',
    paragraphs: [
      'Lucas raconte alors les moqueries dans la salle de sport et comme il avait peur d’en parler.',
      'À chaque phrase, le gros caillou invisible devient tout petit et tout léger !',
    ],
    touchCue: 'Touche Lucas pour faire disparaître le nuage lourd !',
    sceneKey: 'sp_demander_aide_7',
    accentColor: '#0284C7',
  },
  {
    id: 8,
    title: 'Jamais tout seul',
    paragraphs: [
      '« Tu as très bien fait de venir me voir, Lucas. C’est à nous, les adultes, de trouver une solution pour que tu sois en sécurité ! »',
      'La commandante le prend doucement par l’épaule.',
    ],
    touchCue: 'Touche le cœur rassurant entre Lucas et la commandante !',
    sceneKey: 'sp_demander_aide_8',
    accentColor: '#0F766E',
  },
  {
    id: 9,
    title: 'Trouver la solution ensemble',
    paragraphs: [
      'La commandante réunit les deux grands camarades avec le scientifique Solal et rappelle les règles de respect de la station.',
      'Les moqueries s’arrêtent tout de suite et de vraies excuses sont données.',
    ],
    touchCue: 'Touche la salle de contrôle pour rétablir le calme !',
    sceneKey: 'sp_demander_aide_9',
    accentColor: '#15803D',
  },
  {
    id: 10,
    title: 'Une aide qui veille',
    paragraphs: [
      'Pendant plusieurs jours, Bip-Bop et la commandante font un petit clin d’œil à Lucas pour vérifier que tout va bien.',
      'Lucas respire à pleins poumons : il se sent vraiment protégé !',
    ],
    touchCue: 'Touche Bip-Bop qui fait un clin d’œil à Lucas !',
    sceneKey: 'sp_demander_aide_10',
    accentColor: '#0284C7',
  },
  {
    id: 11,
    title: 'De retour dans les airs',
    paragraphs: [
      'Lucas retourne s’amuser dans la salle de sport en apesanteur. Il fait un grand saut joyeux jusqu’au plafond rond !',
      'Plus de peur, plus de secret lourd : juste le plaisir de jouer.',
    ],
    touchCue: 'Touche Lucas pour le faire flotter joyeusement !',
    sceneKey: 'sp_demander_aide_11',
    accentColor: '#D97706',
  },
  {
    id: 12,
    title: 'La règle d’or du courage',
    paragraphs: [
      'Lucas le sait désormais pour toute sa vie : on n’est jamais obligé de garder un problème pour soi.',
      'Parler à un adulte de confiance, c’est trouver un grand soutien !',
    ],
    touchCue: 'Touche toute l’équipe pour célébrer la sécurité !',
    sceneKey: 'sp_demander_aide_12',
    accentColor: '#0F766E',
  },
];

// =========================================================================
// 8. PERSONNE TOUT SEUL SUR ORION (Inclure et inviter)
// =========================================================================
export const ESPACE_PERSONNE_SEUL_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'La cour d’étoiles d’Orion',
    paragraphs: [
      'Sur la joyeuse station Orion, c’est l’heure des grands jeux ! Certains font des courses de vaisseaux, d’autres jouent à la balle comète.',
      'Les rires résonnent dans toute la grande salle vitrée.',
    ],
    touchCue: 'Touche les étoiles qui dansent sur la station Orion !',
    sceneKey: 'sp_personne_seul_1',
    accentColor: '#D97706',
  },
  {
    id: 2,
    title: 'Tout au bout du banc',
    paragraphs: [
      'Mais près du hublot rond, un tout petit habitant de l’espace, Lumi, reste assis tout seul.',
      'Il n’ose pas demander à venir jouer, et personne ne le remarque.',
    ],
    touchCue: 'Touche Lumi tout au bout du banc.',
    sceneKey: 'sp_personne_seul_2',
    accentColor: '#475569',
  },
  {
    id: 3,
    title: 'Toujours oublié dans les équipes',
    paragraphs: [
      'Pendant la mission d’après, les astronautes forment les équipes : « Moi je vais avec Zoé ! Et moi avec Sam ! »',
      'Encore une fois, Lumi reste tout seul sur le côté en serrant ses petits bras.',
    ],
    touchCue: 'Touche Lumi pour remarquer sa solitude.',
    sceneKey: 'sp_personne_seul_3',
    accentColor: '#475569',
  },
  {
    id: 4,
    title: 'Le regard attentif d’Éva',
    paragraphs: [
      'Éva, une petite astronaute au sourire lumineux, regarde tout autour d’elle avant de lancer le jeu.',
      'Elle repère Lumi près du hublot et comprend aussitôt qu’il attend une invitation.',
    ],
    touchCue: 'Touche Éva pour voir sa belle idée !',
    sceneKey: 'sp_personne_seul_4',
    accentColor: '#D97706',
  },
  {
    id: 5,
    title: 'Un grand geste chaleureux',
    paragraphs: [
      'Éva marche tranquillement vers Lumi, lui sourit et lui tend sa main :',
      '« Bonjour Lumi ! Tu veux venir dans notre équipe ? Il y a une super place pour toi ! »',
    ],
    touchCue: 'Touche Éva et Lumi pour les réunir !',
    sceneKey: 'sp_personne_seul_5',
    accentColor: '#15803D',
  },
  {
    id: 6,
    title: 'Des yeux qui pétillent',
    paragraphs: [
      'Lumi relève la tête d’un bond : tout son visage s’illumine comme une petite étoile dorée !',
      '« Oh oui, merci beaucoup ! J’avais tellement envie de jouer avec vous ! »',
    ],
    touchCue: 'Touche Lumi pour le voir briller de joie !',
    sceneKey: 'sp_personne_seul_6',
    accentColor: '#D97706',
  },
  {
    id: 7,
    title: 'Une place dans le cercle',
    paragraphs: [
      'Éva l’installe au beau milieu du groupe et présente Lumi à tous ses camarades.',
      'Ils écartent vite leurs chaises spatiales pour agrandir le cercle.',
    ],
    touchCue: 'Touche le cercle pour l’agrandir et accueillir Lumi !',
    sceneKey: 'sp_personne_seul_7',
    accentColor: '#2563EB',
  },
  {
    id: 8,
    title: 'La mission des balles',
    paragraphs: [
      'La mission commence ! Grâce à ses petits doigts agiles, Lumi attrape les balles d’étoiles sans en laisser tomber une seule !',
      '« Ouah ! Tu es trop fort, Lumi ! » s’exclame tout le groupe.',
    ],
    touchCue: 'Touche les balles pour voir Lumi les attraper en riant !',
    sceneKey: 'sp_personne_seul_8',
    accentColor: '#D97706',
  },
  {
    id: 9,
    title: 'Un goûter partagé',
    paragraphs: [
      'Après la partie, personne ne repart seul : les astronautes installent une grande nappe près du hublot pour partager des étoiles de fruits.',
      'Lumi raconte même des blagues très drôles !',
    ],
    touchCue: 'Touche le panier de fruits pour partager avec Lumi !',
    sceneKey: 'sp_personne_seul_9',
    accentColor: '#15803D',
  },
  {
    id: 10,
    title: 'Tout le monde regarde autour',
    paragraphs: [
      'Les autres enfants ont appris une chose merveilleuse : avant de commencer un jeu, on regarde toujours si quelqu’un reste tout seul.',
      'Inviter prend juste une seconde et change toute une journée !',
    ],
    touchCue: 'Touche les jumelles d’Éva pour vérifier que personne n’est seul.',
    sceneKey: 'sp_personne_seul_10',
    accentColor: '#0284C7',
  },
  {
    id: 11,
    title: 'Lumi invite à son tour',
    paragraphs: [
      'Le lendemain, quand un nouveau petit robot timide arrive sur Orion, c’est Lumi qui court tout de suite l’inviter !',
      'La chaîne d’amitié continue de grandir !',
    ],
    touchCue: 'Touche Lumi qui tend la main au petit robot !',
    sceneKey: 'sp_personne_seul_11',
    accentColor: '#D97706',
  },
  {
    id: 12,
    title: 'Personne seul sur Orion !',
    paragraphs: [
      'Désormais, sur la grande station Orion, personne n’est jamais oublié sur le côté.',
      'Plus on est nombreux à jouer ensemble, plus la fête est belle !',
    ],
    touchCue: 'Touche tous les amis réunis pour fêter l’inclusion !',
    sceneKey: 'sp_personne_seul_12',
    accentColor: '#D97706',
  },
];

// =========================================================================
// 9. LA PLUIE DE GESTES DOUX (Pouvoir de la gentillesse)
// =========================================================================
export const ESPACE_GENTILLESSE_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'Un matin un peu pressé',
    paragraphs: [
      'Aujourd’hui sur la station Nova, tout le monde court dans tous les sens et personne ne prend le temps de se dire bonjour.',
      'La station paraît un peu grise et pressée.',
    ],
    touchCue: 'Touche la station pour démarrer la journée !',
    sceneKey: 'sp_gentillesse_1',
    accentColor: '#DB2777',
  },
  {
    id: 2,
    title: 'La petite graine d’idée',
    paragraphs: [
      'La jeune astronaute Maëva a une idée toute simple : « Et si aujourd’hui, je semais de petits gestes de gentillesse partout ? »',
      'Un petit cœur rose s’allume dans sa poche.',
    ],
    touchCue: 'Touche Maëva pour allumer son premier geste doux !',
    sceneKey: 'sp_gentillesse_2',
    accentColor: '#DB2777',
  },
  {
    id: 3,
    title: 'Premier geste : aider',
    paragraphs: [
      'Dans le couloir, le scientifique Solal a laissé tomber toutes ses tablettes. Maëva s’arrête tout de suite et les ramasse avec lui.',
      'Solal sourit grand : « Oh merci Maëva, tu m’as sauvé ! »',
    ],
    touchCue: 'Touche les objets tombés pour aider à les ramasser !',
    sceneKey: 'sp_gentillesse_3',
    accentColor: '#DB2777',
  },
  {
    id: 4,
    title: 'La première couleur',
    paragraphs: [
      'Aussitôt, comme par magie, un ruban de lumière rose illumine le mur du couloir !',
      'Et Solal, tout joyeux, a envie de faire un geste gentil à son tour.',
    ],
    touchCue: 'Touche le mur pour voir la lumière rose grandir !',
    sceneKey: 'sp_gentillesse_4',
    accentColor: '#DB2777',
  },
  {
    id: 5,
    title: 'Deuxième geste : partager',
    paragraphs: [
      'À la cantine spatiale, un camarade a oublié son dessert aux fraises. Solal partage aussitôt le sien en deux parts égales.',
      '« Tiens, on partage ! »',
    ],
    touchCue: 'Touche le dessert pour le partager en deux !',
    sceneKey: 'sp_gentillesse_5',
    accentColor: '#D97706',
  },
  {
    id: 6,
    title: 'Troisième geste : réconforter',
    paragraphs: [
      'Plus tard, le petit robot Bip-Bop a fait tomber sa vis préférée et couine tristement. Le camarade vient le rassurer et la retrouve avec lui.',
      'Deux nouvelles lumières dorées s’allument !',
    ],
    touchCue: 'Touche Bip-Bop pour le réconforter doucement !',
    sceneKey: 'sp_gentillesse_6',
    accentColor: '#0284C7',
  },
  {
    id: 7,
    title: 'Quatrième geste : inviter',
    paragraphs: [
      'Bip-Bop roule tout joyeux jusqu’à une petite astronaute toute seule et l’invite à piloter la maquette de fusée avec eux.',
      'Les sourires se propagent d’une pièce à l’autre !',
    ],
    touchCue: 'Touche la maquette pour inviter tout le monde !',
    sceneKey: 'sp_gentillesse_7',
    accentColor: '#7C3AED',
  },
  {
    id: 8,
    title: 'Cinquième geste : dire un mot doux',
    paragraphs: [
      'Dans la serre des fleurs spatiales, les amis se disent des mots qui donnent des ailes : « Bravo pour ton dessin ! », « Merci d’être là ! »',
    ],
    touchCue: 'Touche les fleurs spatiales pour les voir s’ouvrir !',
    sceneKey: 'sp_gentillesse_8',
    accentColor: '#15803D',
  },
  {
    id: 9,
    title: 'La station s’illumine !',
    paragraphs: [
      'De couloir en couloir, la station qui était toute grise brille maintenant de mille couleurs tendres !',
      'Pas besoin de grands pouvoirs magiques : un petit geste simple suffit !',
    ],
    touchCue: 'Touche la station pour admirer toutes ses couleurs !',
    sceneKey: 'sp_gentillesse_9',
    accentColor: '#DB2777',
  },
  {
    id: 10,
    title: 'La surprise de la commandante',
    paragraphs: [
      'La commandante Iris sort de sa cabine émerveillée : « Mais qu’est-ce qui rend notre station si lumineuse aujourd’hui ? »',
      'Tout le monde rit en regardant Maëva.',
    ],
    touchCue: 'Touche la commandante Iris pour voir son grand sourire !',
    sceneKey: 'sp_gentillesse_10',
    accentColor: '#DB2777',
  },
  {
    id: 11,
    title: 'Une pluie de gentillesse',
    paragraphs: [
      'Des petits cœurs roses, jaunes et bleus semblent danser autour des hublots comme une douce pluie d’étoiles.',
      'Quand on offre un sourire, il revient toujours multiplié !',
    ],
    touchCue: 'Touche le ciel pour faire tomber la pluie de cœurs doux !',
    sceneKey: 'sp_gentillesse_11',
    accentColor: '#DB2777',
  },
  {
    id: 12,
    title: 'La station des cœurs ouverts',
    paragraphs: [
      'Chaque matin désormais, les habitants de Nova commencent la journée par un petit geste doux.',
      'Aider, partager, réconforter, inviter : voilà les vrais super-pouvoirs !',
    ],
    touchCue: 'Touche Maëva et ses amis pour célébrer la gentillesse !',
    sceneKey: 'sp_gentillesse_12',
    accentColor: '#DB2777',
  },
];

// =========================================================================
// 10. LES RÈGLES D’OR DE LA BASE STELLA (Bien vivre ensemble)
// =========================================================================
export const ESPACE_REGLES_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'Une base flambant neuve',
    paragraphs: [
      'Bienvenue sur la toute nouvelle base spatiale Stella ! Des astronautes, des scientifiques et des petits robots viennent juste d’emménager ensemble.',
      'Tout est prêt pour vivre de belles aventures.',
    ],
    touchCue: 'Touche la porte de la base Stella pour entrer !',
    sceneKey: 'sp_regles_1',
    accentColor: '#4338CA',
  },
  {
    id: 2,
    title: 'Oh là là, quel bazar !',
    paragraphs: [
      'Mais sans règles pour s’organiser, tout le monde parle en même temps, court dans les couloirs et laisse traîner ses casques partout !',
      'Deux amis se bousculent même près du tableau de bord.',
    ],
    touchCue: 'Touche le désordre pour voir qu’on a besoin de règles !',
    sceneKey: 'sp_regles_2',
    accentColor: '#DC2626',
  },
  {
    id: 3,
    title: 'On ne s’entend plus !',
    paragraphs: [
      'Personne n’est vraiment content : certains ont peur de tomber, d’autres ne peuvent pas parler et tout le monde perd ses affaires.',
      'La commandante Iris tape doucement deux fois dans ses mains.',
    ],
    touchCue: 'Touche la commandante pour réunir tout l’équipage !',
    sceneKey: 'sp_regles_3',
    accentColor: '#4338CA',
  },
  {
    id: 4,
    title: 'À quoi servent les règles ?',
    paragraphs: [
      '« Les règles ne sont pas là pour nous embêter, explique-t-elle. Elles existent pour que tout le monde se sente en sécurité, écouté et respecté ! »',
      'Elle installe un grand tableau étoilé.',
    ],
    touchCue: 'Touche le tableau d’or pour découvrir les règles de Stella !',
    sceneKey: 'sp_regles_4',
    accentColor: '#4338CA',
  },
  {
    id: 5,
    title: 'Règle 1 : Respecter chacun',
    paragraphs: [
      'Première étoile sur le tableau : on parle avec respect, sans se moquer ni blesser.',
      'Nos mains servent à aider et nos mots à encourager !',
    ],
    touchCue: 'Touche la première étoile pour allumer la règle du respect !',
    sceneKey: 'sp_regles_5',
    accentColor: '#15803D',
  },
  {
    id: 6,
    title: 'Règle 2 : Écouter à tour de rôle',
    paragraphs: [
      'Deuxième étoile : quand quelqu’un parle, les autres écoutent tranquillement sans couper la parole.',
      'Ainsi, même la plus petite voix est bien entendue.',
    ],
    touchCue: 'Touche la deuxième étoile pour allumer la règle d’écoute !',
    sceneKey: 'sp_regles_6',
    accentColor: '#0284C7',
  },
  {
    id: 7,
    title: 'Règle 3 : Marcher calmement',
    paragraphs: [
      'Troisième étoile : dans les couloirs étroits de la base, on marche calmement pour ne bousculer ni faire mal à personne.',
      'Pour courir, il y a la grande cour d’apesanteur !',
    ],
    touchCue: 'Touche la troisième étoile pour sécuriser les couloirs !',
    sceneKey: 'sp_regles_7',
    accentColor: '#D97706',
  },
  {
    id: 8,
    title: 'Règle 4 : Ranger ensemble',
    paragraphs: [
      'Quatrième étoile : après chaque mission et chaque jeu, chacun range les casques, les cubes et les outils à leur place.',
      'La base reste jolie et accueillante pour tous !',
    ],
    touchCue: 'Touche la quatrième étoile pour ranger la base !',
    sceneKey: 'sp_regles_8',
    accentColor: '#7C3AED',
  },
  {
    id: 9,
    title: 'Règle 5 : Demander de l’aide',
    paragraphs: [
      'Cinquième étoile : quand il y a une dispute ou un souci, on respire, on dit « stop » et on va voir un adulte de confiance.',
      'Personne ne reste jamais tout seul face à un problème.',
    ],
    touchCue: 'Touche la cinquième étoile pour activer la sécurité !',
    sceneKey: 'sp_regles_9',
    accentColor: '#DB2777',
  },
  {
    id: 10,
    title: 'Chacun signe la charte',
    paragraphs: [
      'Tous les enfants, les scientifiques et même le petit robot Bip-Bop posent leur empreinte lumineuse sur le tableau d’or.',
      'Chacun promet de faire de son mieux !',
    ],
    touchCue: 'Touche le tableau pour ajouter ton empreinte d’étoile !',
    sceneKey: 'sp_regles_10',
    accentColor: '#4338CA',
  },
  {
    id: 11,
    title: 'Quelle belle ambiance !',
    paragraphs: [
      'La base Stella est méconnaissable : les couloirs sont sûrs, tout le monde s’écoute et les jeux durent beaucoup plus longtemps sans dispute.',
      'On est vraiment bien ensemble !',
    ],
    touchCue: 'Touche les astronautes pour célébrer cette belle harmonie !',
    sceneKey: 'sp_regles_11',
    accentColor: '#15803D',
  },
  {
    id: 12,
    title: 'Champions du vivre-ensemble',
    paragraphs: [
      'Respecter les règles, c’est prendre soin de soi et de tous les autres habitants de la station.',
      'Prêts pour les plus belles aventures de la galaxie !',
    ],
    touchCue: 'Touche la fusée pour fêter le vivre-ensemble sur Stella !',
    sceneKey: 'sp_regles_12',
    accentColor: '#4338CA',
  },
];
