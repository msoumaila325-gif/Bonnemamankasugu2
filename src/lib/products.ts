/* Catalogue Bonnemamankasugu — modifiez ici noms, prix et images (dossier public/img). */
export type CategoryId = "parfums" | "oud" | "encens" | "thiouraye" | "maison" | "coffrets";
export type Family = "Boisé" | "Oriental" | "Floral" | "Ambré" | "Musqué" | "Épicé";
export type Badge = "Bestseller" | "Nouveau" | "Promotion";

export interface SizeOption { label: string; price: number; old?: number }

export interface Product {
  id: string;
  name: string;
  line: string;
  cat: CategoryId;
  family: Family;
  price: number;
  old?: number;
  size: string;
  sizes?: SizeOption[];
  img: string;
  gallery?: string[];
  badge?: Badge;
  isNew?: boolean;
  rating: number;
  reviews: number;
  popular: number;
  desc: string;
  /** [tête, cœur, fond] */
  notes: [string, string, string];
}

export const CATEGORIES: Record<CategoryId, string> = {
  "parfums": "Parfums",
  "oud": "Oud & Musc",
  "encens": "Encens & Bakhoor",
  "thiouraye": "Thiouraye",
  "maison": "Maison & Soins",
  "coffrets": "Coffrets"
};

export const PRODUCTS: Product[] = [
  {
    "id": "oud-imperial",
    "name": "Oud Impérial Ambré",
    "line": "Bonnemamankasugu · Eau de Parfum",
    "cat": "parfums",
    "family": "Boisé",
    "price": 65000,
    "old": 75000,
    "size": "100 ml",
    "sizes": [
      {
        "label": "50 ml",
        "price": 45000,
        "old": 52000
      },
      {
        "label": "100 ml",
        "price": 65000,
        "old": 75000
      }
    ],
    "img": "parfum-oud-ambre.jpg",
    "gallery": [
      "copeaux-oud.jpg",
      "rituel-encensoir.jpg"
    ],
    "badge": "Bestseller",
    "rating": 4.9,
    "reviews": 128,
    "popular": 98,
    "desc": "Un accord profond de bois d'agar fumé, de safran rouge et d'ambre gris, pensé pour tenir toute la journée sous le climat chaud de Bamako.",
    "notes": [
      "Safran rouge, Cardamome, Bergamote",
      "Rose de Damas, Oliban, Cuir",
      "Oud, Ambre gris, Musc noir"
    ]
  },
  {
    "id": "trio-parfums",
    "name": "Trio Oud & Fruits",
    "line": "Coffret découverte · 3 × 30 ml",
    "cat": "parfums",
    "family": "Oriental",
    "price": 85000,
    "size": "3 × 30 ml",
    "img": "trio-parfums.jpg",
    "gallery": [
      "coffret-prestige.jpg"
    ],
    "badge": "Nouveau",
    "isNew": true,
    "rating": 4.8,
    "reviews": 41,
    "popular": 80,
    "desc": "Trois sillages à porter selon l'humeur : un oud fruité, un hibiscus lumineux et un oud boisé intense. Le format idéal pour trouver sa signature.",
    "notes": [
      "Fruit de la passion, Hibiscus",
      "Rose, Jasmin, Cèdre",
      "Oud, Vanille, Patchouli"
    ]
  },
  {
    "id": "brumes-parfumees",
    "name": "Brumes Parfumées d'Orient",
    "line": "Brume corporelle · 250 ml",
    "cat": "parfums",
    "family": "Musqué",
    "price": 9500,
    "old": 12000,
    "size": "250 ml",
    "img": "brumes-parfumees.jpg",
    "badge": "Promotion",
    "rating": 4.6,
    "reviews": 203,
    "popular": 92,
    "desc": "Des brumes généreuses aux accords orientaux, à vaporiser sur le corps, les cheveux et les vêtements pour une fraîcheur parfumée toute la journée.",
    "notes": [
      "Bergamote, Poire",
      "Musc blanc, Fleur d'oranger",
      "Ambre, Vanille"
    ]
  },
  {
    "id": "copeaux-oud",
    "name": "Copeaux d'Oud Royal",
    "line": "Oud naturel · 50 g",
    "cat": "oud",
    "family": "Boisé",
    "price": 35000,
    "size": "50 g",
    "img": "copeaux-oud.jpg",
    "gallery": [
      "oud-morceaux.jpg"
    ],
    "badge": "Bestseller",
    "rating": 4.9,
    "reviews": 87,
    "popular": 95,
    "desc": "Copeaux de bois d'agar sélectionnés à la main. Déposés sur un charbon, ils libèrent une fumée boisée, douce et animale qui imprègne la maison pour des heures.",
    "notes": [
      "Résine fumée",
      "Bois d'agar, Cuir",
      "Musc, Terre chaude"
    ]
  },
  {
    "id": "oud-morceaux",
    "name": "Oud Cambodi en Morceaux",
    "line": "Résine d'agar · 25 g",
    "cat": "oud",
    "family": "Boisé",
    "price": 42000,
    "size": "25 g",
    "img": "oud-morceaux.jpg",
    "rating": 4.8,
    "reviews": 36,
    "popular": 70,
    "desc": "Des morceaux denses et gorgés de résine, réservés aux grandes occasions. Une seule pièce suffit à parfumer un salon entier.",
    "notes": [
      "Miel sombre",
      "Bois d'agar, Prune",
      "Cuir, Ambre"
    ]
  },
  {
    "id": "perles-musc",
    "name": "Perles de Musc Noir",
    "line": "Dukhan · 100 g",
    "cat": "oud",
    "family": "Musqué",
    "price": 15000,
    "size": "100 g",
    "img": "perles-musc.jpg",
    "rating": 4.7,
    "reviews": 58,
    "popular": 66,
    "desc": "Perles parfumées roulées à la main, mêlant musc, ambre et bois d'oud. À brûler doucement pour un sillage enveloppant.",
    "notes": [
      "Épices douces",
      "Musc noir, Rose",
      "Oud, Ambre"
    ]
  },
  {
    "id": "hayati",
    "name": "Oudh Muattar Hayati",
    "line": "Encens arabe · 40 g",
    "cat": "encens",
    "family": "Oriental",
    "price": 12500,
    "size": "40 g",
    "img": "oudh-muattar-hayati.jpg",
    "badge": "Bestseller",
    "rating": 4.8,
    "reviews": 112,
    "popular": 90,
    "desc": "Un bakhoor oriental riche et sucré, aux copeaux imbibés d'huiles précieuses. Le classique des réceptions et des jours de fête.",
    "notes": [
      "Safran, Fruits secs",
      "Rose, Ambre",
      "Oud, Santal"
    ]
  },
  {
    "id": "oliban-hojari",
    "name": "Oliban Hojari",
    "line": "Résine pure · 100 g",
    "cat": "encens",
    "family": "Épicé",
    "price": 18000,
    "size": "100 g",
    "img": "oliban-hojari.jpg",
    "badge": "Nouveau",
    "isNew": true,
    "rating": 4.9,
    "reviews": 24,
    "popular": 60,
    "desc": "Larmes d'encens d'Oman d'une grande pureté. Une fumée claire, citronnée et apaisante, idéale pour purifier l'air et méditer.",
    "notes": [
      "Citron, Pin",
      "Oliban, Poivre",
      "Résine, Bois blanc"
    ]
  },
  {
    "id": "bakhoor-ambre",
    "name": "Bakhoor Ambré au Miel",
    "line": "Bakhoor · 80 g",
    "cat": "encens",
    "family": "Ambré",
    "price": 22000,
    "old": 28000,
    "size": "80 g",
    "img": "bakhoor-ambre.jpg",
    "badge": "Promotion",
    "rating": 4.9,
    "reviews": 76,
    "popular": 88,
    "desc": "Copeaux de bois macérés dans le miel, l'ambre et le musc. Une fumée gourmande et chaleureuse qui s'accroche aux tissus.",
    "notes": [
      "Miel, Caramel",
      "Ambre, Rose",
      "Musc, Bois d'agar"
    ]
  },
  {
    "id": "encens-pontifical",
    "name": "Encens Pontifical",
    "line": "Grains de résine · 150 g",
    "cat": "encens",
    "family": "Oriental",
    "price": 14000,
    "size": "150 g",
    "img": "encens-pontifical.jpg",
    "rating": 4.6,
    "reviews": 19,
    "popular": 50,
    "desc": "Un mélange de résines nobles aux notes balsamiques, pour une atmosphère solennelle et lumineuse.",
    "notes": [
      "Agrumes",
      "Oliban, Myrrhe",
      "Benjoin, Styrax"
    ]
  },
  {
    "id": "thiouraye-nuit",
    "name": "Thiouraye Nuit de Bamako",
    "line": "Thiouraye · pot 250 g",
    "cat": "thiouraye",
    "family": "Musqué",
    "price": 7500,
    "size": "250 g",
    "img": "thiouraye-nuit.jpg",
    "gallery": [
      "boutique-thiouraye.jpg"
    ],
    "badge": "Bestseller",
    "rating": 4.9,
    "reviews": 164,
    "popular": 99,
    "desc": "Notre thiouraye signature, préparé à Bamako selon la tradition : un mélange sombre et sensuel de gongo, de musc et d'épices.",
    "notes": [
      "Clou de girofle, Épices",
      "Musc, Gongo",
      "Bois, Ambre"
    ]
  },
  {
    "id": "thiouraye-safran",
    "name": "Thiouraye Safran Doré",
    "line": "Thiouraye · pot 250 g",
    "cat": "thiouraye",
    "family": "Ambré",
    "price": 8000,
    "size": "250 g",
    "img": "thiouraye-safran.jpg",
    "badge": "Nouveau",
    "isNew": true,
    "rating": 4.8,
    "reviews": 45,
    "popular": 78,
    "desc": "Un thiouraye lumineux aux reflets dorés, sucré et poudré. Parfait pour parfumer les pagnes et la chambre.",
    "notes": [
      "Safran, Fleur d'oranger",
      "Rose, Vanille",
      "Ambre, Musc blanc"
    ]
  },
  {
    "id": "thiouraye-rouge",
    "name": "Thiouraye Rouge Impérial",
    "line": "Thiouraye · pot 300 g",
    "cat": "thiouraye",
    "family": "Épicé",
    "price": 9000,
    "size": "300 g",
    "img": "thiouraye-rouge.jpg",
    "rating": 4.7,
    "reviews": 38,
    "popular": 64,
    "desc": "Un mélange flamboyant aux épices chaudes et aux fleurs séchées, pour une maison qui sent la fête.",
    "notes": [
      "Piment doux, Cannelle",
      "Hibiscus, Rose",
      "Oud, Résine"
    ]
  },
  {
    "id": "thiouraye-fleurie",
    "name": "Sélection Thiouraye Fleurie",
    "line": "Lot de 3 pots",
    "cat": "thiouraye",
    "family": "Floral",
    "price": 20000,
    "old": 24000,
    "size": "3 pots",
    "img": "boutique-thiouraye.jpg",
    "badge": "Promotion",
    "rating": 4.8,
    "reviews": 29,
    "popular": 72,
    "desc": "Trois thiourayes complémentaires à alterner selon les moments : floral le matin, ambré l'après-midi, musqué le soir.",
    "notes": [
      "Jasmin, Néroli",
      "Rose, Ylang-ylang",
      "Musc, Ambre"
    ]
  },
  {
    "id": "diffuseur-rose",
    "name": "Diffuseur Rose Fwah",
    "line": "Diffuseur à bâtonnets · 100 ml",
    "cat": "maison",
    "family": "Floral",
    "price": 13500,
    "size": "100 ml",
    "img": "diffuseur-rose.jpg",
    "isNew": true,
    "badge": "Nouveau",
    "rating": 4.6,
    "reviews": 33,
    "popular": 55,
    "desc": "Un parfum d'ambiance à la rose, diffusé en continu par des bâtonnets de rotin. Jusqu'à 8 semaines de parfum.",
    "notes": [
      "Litchi, Bergamote",
      "Rose, Pivoine",
      "Musc, Bois clair"
    ]
  },
  {
    "id": "savon-mains",
    "name": "Savon Mains Oud & Aloe",
    "line": "Savon liquide · 500 ml",
    "cat": "maison",
    "family": "Boisé",
    "price": 11000,
    "size": "500 ml",
    "img": "savon-mains.jpg",
    "rating": 4.7,
    "reviews": 27,
    "popular": 45,
    "desc": "Un savon doux enrichi en aloe vera, au parfum boisé discret. Un geste de luxe au quotidien.",
    "notes": [
      "Agrumes",
      "Aloe, Thé vert",
      "Oud, Musc"
    ]
  },
  {
    "id": "rituel-corps",
    "name": "Rituel Corps Musc Blanc",
    "line": "Lait, huile & beurre",
    "cat": "maison",
    "family": "Musqué",
    "price": 32000,
    "size": "Set de 6",
    "img": "rituel-corps.jpg",
    "rating": 4.8,
    "reviews": 22,
    "popular": 58,
    "desc": "Un rituel complet pour le corps au musc blanc : lait hydratant, huile sèche et beurre nourrissant, pour superposer les couches de parfum.",
    "notes": [
      "Coton, Poudre",
      "Musc blanc, Iris",
      "Vanille, Santal"
    ]
  },
  {
    "id": "coffret-prestige",
    "name": "Coffret Prestige Bonnemamankasugu",
    "line": "Parfum, bakhoor & brûleur",
    "cat": "coffrets",
    "family": "Oriental",
    "price": 58000,
    "old": 68000,
    "size": "Coffret",
    "img": "coffret-prestige.jpg",
    "gallery": [
      "trio-parfums.jpg"
    ],
    "badge": "Bestseller",
    "rating": 4.9,
    "reviews": 64,
    "popular": 86,
    "desc": "Un écrin prêt à offrir : une eau de parfum, un bakhoor artisanal et un brûleur. Pour les mariages, baptêmes et attentions précieuses.",
    "notes": [
      "Safran, Rose",
      "Ambre, Oliban",
      "Oud, Musc"
    ]
  },
  {
    "id": "coffret-rituel-oud",
    "name": "Coffret Rituel Oud & Laiton",
    "line": "Bois d'oud + 3 brûleurs en laiton",
    "cat": "coffrets",
    "family": "Boisé",
    "price": 75000,
    "size": "Coffret",
    "img": "bois-oud-bruleurs.jpg",
    "gallery": [
      "copeaux-oud.jpg"
    ],
    "badge": "Nouveau",
    "isNew": true,
    "rating": 4.9,
    "reviews": 12,
    "popular": 62,
    "desc": "Bâtonnets de bois d'oud et trois brûleurs en laiton ciselé : tout le nécessaire pour un rituel d'encens d'exception.",
    "notes": [
      "Résine",
      "Bois d'agar",
      "Cuir, Fumée"
    ]
  }
];

export const FAMILIES: Family[] = ["Boisé", "Oriental", "Floral", "Ambré", "Musqué", "Épicé"];

export const img = (file: string) => `/img/${file}`;
export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);
export const isCategory = (v: string | null | undefined): v is CategoryId => !!v && v in CATEGORIES;
