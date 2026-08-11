import type { Wine, Review } from '../types/wine';

export const WINES_DATA: Wine[] = [
  {
    id: 'wine-1',
    name: 'Château Margaux Premier Grand Cru Classé',
    category: 'rouge',
    categoryName: 'Vin Rouge',
    region: 'Margaux, Bordeaux',
    country: 'France',
    vintage: '2015',
    priceFcfa: 450000,
    rating: 5.0,
    reviewsCount: 28,
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=800&auto=format&fit=crop',
    badge: 'Premier Grand Cru',
    alcohol: '13.5%',
    volume: '75 cl',
    description: 'Une cuvée légendaire offrant une harmonie sublime entre puissance aromatique, finesse des tanins et une persistance exceptionnelle en bouche.',
    tastingNotes: {
      robe: 'Rouge rubis sombre aux reflets pourpres profonds.',
      nez: 'Bouquet complexe de cassis, violette, cèdre et douces notes de sous-bois.',
      bouche: 'Attaque soyeuse, tanins nobles et fondants, finale infinie sur les épices douces.',
      temperature: '16°C à 18°C (Carafer 2h avant service)'
    },
    foodPairing: ['Carré d\'agneau rôti aux herbes', 'Filet de bœuf Rossini', 'Fromages affinés de caractère'],
    sommelierTip: 'Un vin de très longue garde, parfait pour marquer les plus grands événements et célébrations de prestige.'
  },
  {
    id: 'wine-2',
    name: 'Dom Pérignon Vintage Blanc',
    category: 'champagne',
    categoryName: 'Champagne',
    region: 'Épernay, Champagne',
    country: 'France',
    vintage: '2013',
    priceFcfa: 195000,
    rating: 4.9,
    reviewsCount: 42,
    image: 'https://images.unsplash.com/photo-1569919659476-f0852f6834b7?q=80&w=800&auto=format&fit=crop',
    badge: 'Bestseller Luxe',
    alcohol: '12.5%',
    volume: '75 cl',
    description: 'Le symbole absolu du champagne d\'exception. Une précision millimétrée alliant fraîcheur minérale et complexité briochée.',
    tastingNotes: {
      robe: 'Or clair étincelant avec une effervescence d\'une grande finesse.',
      nez: 'Notes d\'agrumes confits, de brioche chaude, de fleurs blanches et de craie.',
      bouche: 'Matière vive et enveloppante, effervescence cremée, finale fumée saline.',
      temperature: '8°C à 10°C'
    },
    foodPairing: ['Caviar d\'Aquitaine', 'Homard grillé au beurre de sel', 'Carpaccio de Saint-Jacques'],
    sommelierTip: 'Idéal en apéritif royal ou pour accompagner un dîner d\'exception à Cotonou.'
  },
  {
    id: 'wine-3',
    name: 'Chablis Grand Cru Les Clos - Domaine William Fèvre',
    category: 'blanc',
    categoryName: 'Vin Blanc',
    region: 'Bourgogne',
    country: 'France',
    vintage: '2020',
    priceFcfa: 85000,
    rating: 4.8,
    reviewsCount: 19,
    image: 'https://images.unsplash.com/photo-1558001373-7b93ee48ffa0?q=80&w=800&auto=format&fit=crop',
    badge: 'Grand Cru',
    alcohol: '13.0%',
    volume: '75 cl',
    description: 'Le sommet des blancs de Bourgogne. Une minéralité pierreuse intense, une pureté aromatique remarquable et une fraîcheur noble.',
    tastingNotes: {
      robe: 'Jaune or pâle aux reflets verdâtres brillants.',
      nez: 'Fleurs d\'acacia, citron vert, pierre à fusil et amande fraîche.',
      bouche: 'Tension cristalline, grande densité, finale saline d\'une grande persistance.',
      temperature: '10°C à 12°C'
    },
    foodPairing: ['Poisson capitaine braisé au four', 'Plateau de fruits de mer royal', 'Poulet de Bresse aux morilles'],
    sommelierTip: 'Sublime les poissons nobles et les fruits de mer préparés dans la tradition gastronomique.'
  },
  {
    id: 'wine-4',
    name: 'Château de Beaucastel Châteauneuf-du-Pape',
    category: 'rouge',
    categoryName: 'Vin Rouge',
    region: 'Vallée du Rhône',
    country: 'France',
    vintage: '2018',
    priceFcfa: 75000,
    rating: 4.9,
    reviewsCount: 31,
    image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=800&auto=format&fit=crop',
    badge: 'Médaille d\'Or',
    alcohol: '14.5%',
    volume: '75 cl',
    description: 'Un chef-d\'œuvre d\'assemblage des 13 cépages historiques de Châteauneuf-du-Pape, alliant puissance, cuir, truffe et fruits noirs.',
    tastingNotes: {
      robe: 'Rouge grenat profond et dense.',
      nez: 'Fruits de la forêt, réglisse, cuir noble, garrigue et cacao.',
      bouche: 'Ronde et charnue, tanins veloutés, équilibre remarquable entre chaleur et fraîcheur.',
      temperature: '15°C à 17°C'
    },
    foodPairing: ['Viande de bœuf braisée', 'Gibier sauce grand veneur', 'Plats mijotés épicés'],
    sommelierTip: 'Idéal avec les viandes rouges grillées ou en sauce relevée.'
  },
  {
    id: 'wine-5',
    name: 'Whisky Macallan 18 Ans Double Cask',
    category: 'spiritueux',
    categoryName: 'Spiritueux',
    region: 'Speyside',
    country: 'Écosse',
    vintage: '18 Ans',
    priceFcfa: 280000,
    rating: 5.0,
    reviewsCount: 15,
    image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?q=80&w=800&auto=format&fit=crop',
    badge: 'Édition Rare',
    alcohol: '43.0%',
    volume: '70 cl',
    description: 'Élevé dans un équilibre parfait entre fûts de chêne américain et européen assaisonnés au xérès. Un spiritueux d\'une richesse inouïe.',
    tastingNotes: {
      robe: 'Ambre foncé aux lueurs dorées.',
      nez: 'Fruits secs, gingembre confit, vanille, orange et bois de chêne.',
      bouche: 'Texture crémeuse, raisins secs, caramel au beurre, clou de girofle.',
      temperature: 'Température ambiante ou avec un seul glaçon pur de cristal'
    },
    foodPairing: ['Chocolat noir 85%', 'Cigare de haute tradition', 'Digestif de fin de banquet'],
    sommelierTip: 'Le cadeau d\'affaires ou personnel le plus estimé auprès des esthètes de Cotonou.'
  },
  {
    id: 'wine-6',
    name: 'Whispering Angel Rosé - Château d\'Esclans',
    category: 'rose',
    categoryName: 'Vin Rosé',
    region: 'Côtes de Provence',
    country: 'France',
    vintage: '2023',
    priceFcfa: 32000,
    rating: 4.7,
    reviewsCount: 56,
    image: 'https://images.unsplash.com/photo-1558001373-7b93ee48ffa0?q=80&w=800&auto=format&fit=crop',
    badge: 'Incontournable Été',
    alcohol: '13.0%',
    volume: '75 cl',
    description: 'Le rosé de Provence le plus célèbre au monde. Une couleur pétale de rose diaphane et une fraîcheur irrésistible.',
    tastingNotes: {
      robe: 'Rose très pâle, cristalline et lumineuse.',
      nez: 'Peche blanche, pamplemousse rose, petites baies rouges et touche florale.',
      bouche: 'Matière soyeuse, vivacité élégante, finale rafraîchissante et fruitée.',
      temperature: '6°C à 8°C'
    },
    foodPairing: ['Salade niçoise gourmande', 'Brochettes de gambas royales', 'Cuisine asiatique raffinée'],
    sommelierTip: 'Le vin parfait pour vos déjeuners au bord de l\'océan et soirées à la Haie Vive.'
  },
  {
    id: 'wine-7',
    name: 'Champagne Ruinart Blanc de Blancs',
    category: 'champagne',
    categoryName: 'Champagne',
    region: 'Reims, Champagne',
    country: 'France',
    vintage: 'NV',
    priceFcfa: 135000,
    rating: 4.9,
    reviewsCount: 39,
    image: 'https://images.unsplash.com/photo-1569919659476-f0852f6834b7?q=80&w=800&auto=format&fit=crop',
    badge: 'Pure Chardonnay',
    alcohol: '12.5%',
    volume: '75 cl',
    description: 'Présenté dans son flacon emblématique, ce 100% Chardonnay incarne l\'élégance absolue et la pureté aromatique de la maison Ruinart.',
    tastingNotes: {
      robe: 'Jaune or très lumineux avec des reflets verts.',
      nez: 'Agrumes frais, fleurs blanches, brioche et menthe poivrée.',
      bouche: 'Souple, ronde et d\'une extrême harmonie. Finale nette et d\'une belle persistance.',
      temperature: '8°C'
    },
    foodPairing: ['Tartare de thon rouge', 'Sashimi de saumon', 'Fromage de chèvre frais'],
    sommelierTip: 'Incontournable pour vos toasts d\'exception et cocktail dinners de prestige.'
  },
  {
    id: 'wine-8',
    name: 'Cognac Hennessy XO Extra Old',
    category: 'spiritueux',
    categoryName: 'Spiritueux',
    region: 'Cognac',
    country: 'France',
    vintage: 'XO',
    priceFcfa: 220000,
    rating: 4.9,
    reviewsCount: 22,
    image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?q=80&w=800&auto=format&fit=crop',
    badge: 'Iconique',
    alcohol: '40.0%',
    volume: '70 cl',
    description: 'Créé en 1870 par Maurice Hennessy, ce Cognac XO regroupe plus de cent eaux-de-vie anciennes pour une expérience sensorielle inoubliable.',
    tastingNotes: {
      robe: 'Ambre profond aux intenses nuances acajou.',
      nez: 'Fruits confits, poivre noir, chocolat amer et notes d\'écorce de chêne.',
      bouche: 'Chaleur enveloppante, puissance maîtrisée, velouté remarquable.',
      temperature: 'Servir dans un verre ballon à température ambiante'
    },
    foodPairing: ['Dessert au chocolat grand cru', 'Tarte aux noix', 'Moment de dégustation pure'],
    sommelierTip: 'La référence intemporelle des connaisseurs de cognac au Bénin.'
  },
  {
    id: 'wine-9',
    name: 'Sancerre Blanc - Domaine Vacheron (Bio)',
    category: 'blanc',
    categoryName: 'Vin Blanc',
    region: 'Vallée de la Loire',
    country: 'France',
    vintage: '2022',
    priceFcfa: 45000,
    rating: 4.7,
    reviewsCount: 18,
    image: 'https://images.unsplash.com/photo-1558001373-7b93ee48ffa0?q=80&w=800&auto=format&fit=crop',
    badge: 'Biodynamie Certifiée',
    alcohol: '13.0%',
    volume: '75 cl',
    description: 'Un Sauvignon Blanc d\'une élégance folle sur des terroirs de silex. Équilibre parfait entre fruit vif et tension minérale.',
    tastingNotes: {
      robe: 'Or pâle brillant.',
      nez: 'Bourgeon de cassis, zeste de citron vert, pierre à fusil.',
      bouche: 'Attaque tonique, matière pure et tendue, finale vibrante.',
      temperature: '10°C'
    },
    foodPairing: ['Poulet bicyclette aux herbes', 'Poisson grillé', 'Crottin de Chavignol'],
    sommelierTip: 'Accompagne merveilleusement bien les poissons du lac Ahémé et l\'océan.'
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: 'rev-1',
    name: 'Dr. Marcelin ADÉGUN',
    role: 'Amateur d\'Art & Collectionneur',
    location: 'Haie Vive, Cotonou',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    quote: 'Cave Prestige est tout simplement la meilleure adresse de Cotonou pour les vrais passionnés. Leur stock de Château Margaux et Dom Pérignon est conservé dans une cave climatisée parfaite. Service irréprochable et conseils sur mesure !',
    favoriteWine: 'Château Margaux 2015',
    date: 'Février 2026'
  },
  {
    id: 'rev-2',
    name: 'Sylvie & Patrick DOSSOU',
    role: 'Organisateurs d\'Événements de Luxe',
    location: 'Cadjehoun, Cotonou',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    quote: 'Pour le gala de notre entreprise à Cotonou, l\'équipe de Cave Prestige a géré l\'accord mets-vins de A à Z. La livraison sur le lieu de réception était ponctuelle et la température des champagnes Ruinart impeccable.',
    favoriteWine: 'Ruinart Blanc de Blancs',
    date: 'Janvier 2026'
  },
  {
    id: 'rev-3',
    name: 'Chef Laurent KPADÉ',
    role: 'Restaurateur Gastronomique',
    location: 'Ganhi, Cotonou',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    quote: 'L\'authenticité des bouteilles importées directement des domaines est ce qui fait toute la différence. Plus de mauvaise surprise liée à la chaleur lors du transport. Une vraie pépite à Cotonou !',
    favoriteWine: 'Châteauneuf-du-Pape Beaucastel',
    date: 'Mars 2026'
  }
];

export const CATEGORIES = [
  { id: 'tous', name: 'Tous nos Vins & Spiritueux' },
  { id: 'rouge', name: 'Vins Rouges' },
  { id: 'blanc', name: 'Vins Blancs' },
  { id: 'rose', name: 'Vins Rosés' },
  { id: 'champagne', name: 'Champagnes' },
  { id: 'spiritueux', name: 'Spiritueux & Whiskies' }
] as const;
