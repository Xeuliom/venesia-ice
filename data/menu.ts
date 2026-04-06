export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  ingredients?: string[];
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  items: MenuItem[];
}

export const menuData: Category[] = [
  {
    id: "petits-dejeuners",
    slug: "petits-dejeuners",
    name: "Nos Petits Déjeuners",
    description: "Commencez votre journée avec nos sélections de petits déjeuners traditionnels et modernes.",
    image: "/univers_breakfast.png",
    items: [
      {
        id: "pd_express",
        name: "L'express",
        description: "Une viennoiserie au choix, Pain toasté, beurre, confiture, Boisson chaude au choix (hors spécialité), Bouteille d'eau 33cl.",
        price: 37,
        image: "/images/categories/petits-dejeuners.png"
      },
      {
        id: "pd_parisien",
        name: "Le parisien",
        description: "Une viennoiserie au choix, Croque monsieur parisien, Yaourt compote de pomme et granola, Boisson chaude au choix (hors spécialité), Jus d'orange pressé ou jus de carottes, Bouteille d'eau 33cl.",
        price: 51,
        image: "/images/categories/petits-dejeuners.png"
      },
      {
        id: "pd_gourmand",
        name: "Le gourmand",
        description: "Une viennoiserie au choix, Œufs au choix (au plat ou brouillés ou omelette), Panier de maître boulanger, Coupelles : Jben, olives noires, huile d'olive. Yaourt compote de pomme et granola, Boisson chaude au choix (hors spécialité), Jus d'orange pressé ou jus de carottes, Bouteille d'eau 33cl.",
        price: 67,
        image: "/images/categories/petits-dejeuners.png"
      },
      {
        id: "pd_anglais",
        name: "L'anglais",
        description: "Assiette gourmande : Deux œufs au plat, saucisses de boeuf, jambon de boeuf, haricots blancs à la sauce tomate, Panier de maître boulanger. Boisson chaude au choix (hors spécialités), Jus d'orange pressé ou jus détox, Bouteille d'eau 33cl.",
        price: 74,
        image: "/images/categories/petits-dejeuners.png"
      },
      {
        id: "pd_beldi",
        name: "Le beldi",
        description: "Tajine au khlie, Assortiment marocain : Msamen, harcha, pain. Coupelles : Jben, miel, olives noires. Yaourt aux amandes grillées, Boisson chaude au choix (hors spécialités), Jus d'orange pressé ou jus détox, Bouteille d'eau 33cl.",
        price: 70,
        image: "/images/categories/petits-dejeuners.png"
      },
      {
        id: "pd_duo",
        name: "Le duo matinal",
        description: "Trois œufs au khlie, Panier de maître boulanger, Assortiment marocain : Msamen, harcha. Toast au fromage, Coupelles : Jben, huile d'olive, miel. Deux mini pancakes, Deux viennoiseries au choix, Deux yaourts compote de pomme et granola, Deux boissons chaudes au choix (hors spécialités), Deux verres de jus d'orange, Deux bouteilles d'eau 33cl.",
        price: 136,
        image: "/images/categories/petits-dejeuners.png"
      },
      {
        id: "pd_brunch",
        name: "Le brunch signature",
        description: "Œufs au choix : au plat ou brouillés ou omelette (nature ou fromage ou western), Assortiment de saucisses de boeuf, jambon de boeuf et fromage, Panier de maître boulanger, Salade fitness : Mesclun de salade, mangue, saumon fumé, tomates cerises, concombre. Une viennoiserie au choix, Coupelles : Jben, huile d'olive, miel, Yaourt compote de pomme et granola, Boisson chaude au choix (hors spécialités), Jus d'orange pressé ou jus de carottes, Bouteille d'eau 33cl.",
        price: 140,
        image: "/images/categories/petits-dejeuners.png"
      },
      {
        id: "pd_healthy",
        name: "Le healthy",
        description: "Tartine œuf poché, avocat, crème cheese. Salade fitness : Mesclun de salade, mangue, saumon fumé, tomates cerises, concombre. Salade orange à la cannelle. Yaourt nature, granola et fruits de saison. Tea time Tchaba, Jus d'orange pressé ou jus détox, Bouteille d'eau 33cl.",
        price: 75,
        image: "/images/categories/petits-dejeuners.png"
      },
      {
        id: "pd_junior",
        name: "Le p'tit déj junior",
        description: "Enfant moins de 12 ans : Un chocolat chaud, Un bol de corn flaxes au yaourt, Une salade de fruits, Deux pancakes nutella.",
        price: 40,
        image: "/images/categories/petits-dejeuners.png"
      }
    ]
  },
  {
    id: "nos-salades",
    slug: "nos-salades",
    name: "Nos Salades Fraîcheur",
    description: "Des compositions colorées et nutritives pour un repas léger et équilibré.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2070&auto=format&fit=crop",
    items: [
      { id: "sl_nicoise", name: "Niçoise", description: "Mesclun de salade, thon, œuf, tomates, haricots verts, olives.", price: 60, image: "/images/categories/la-table-salee.png" },
      { id: "sl_cesar", name: "César", description: "Laitue, poulet grillé, croûtons, parmesan, sauce césar maison.", price: 72, image: "/images/categories/la-table-salee.png" },
      { id: "sl_oceane", name: "Océane", description: "Mesclun de salade, saumon fumé, crevettes, avocat, mangue.", price: 85, image: "/images/categories/la-table-salee.png" },
      { id: "sl_hollywood", name: "Hollywood", description: "Salade, poulet croustillant, tomates cerises, maïs, sauce miel moutarde.", price: 72, image: "/images/categories/la-table-salee.png" },
      { id: "sl_gambas", name: "Gambas", description: "Mesclun, gambas poêlées, avocat, tomates séchées, noix.", price: 79, image: "/images/categories/la-table-salee.png" }
    ]
  },
  {
    id: "nos-burgers",
    slug: "nos-burgers",
    name: "Nos Burgers Gourmet",
    description: "Burgers artisanaux préparés avec des ingrédients frais et savoureux.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2000&auto=format&fit=crop",
    items: [
      { id: "bg_gourmet", name: "Gourmet Burger", description: "140g de steak haché, oignons caramélisés, champignons, gouda, sauce cocktail.", price: 75, image: "/images/categories/la-table-salee.png" },
      { id: "bg_crispy", name: "Crispy Chicken", description: "Poulet croustillant, cheddar, salade, sauce césar maison.", price: 75, image: "/images/categories/la-table-salee.png" },
      { id: "bg_moroccan", name: "Moroccan Burger", description: "Steak mariné aux épices locales, oignons, cheddar, sauce BBQ olive.", price: 69, image: "/images/categories/la-table-salee.png" },
      { id: "bg_signature", name: "Burger Signature", description: "Double steak haché, jambon de boeuf, cheddar, sauce cocktail spéciale.", price: 89, image: "/images/categories/la-table-salee.png" }
    ]
  },
  {
    id: "paninis-bagels",
    slug: "paninis-bagels",
    name: "Paninis & Bagels",
    description: "Sandwichs chauds et croustillants pour une pause déjeuner rapide et savoureuse.",
    image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?q=80&w=2000&auto=format&fit=crop",
    items: [
      { id: "pn_3fromages", name: "Panini 3 Fromages", description: "Mélange de trois fromages fondants.", price: 49, image: "/images/categories/la-table-salee.png" },
      { id: "pn_thon", name: "Panini Thon", description: "Thon, mozzarella, olives.", price: 55, image: "/images/categories/la-table-salee.png" },
      { id: "pn_poulet", name: "Panini Poulet", description: "Poulet mariné, mozzarella, sauce maison.", price: 59, image: "/images/categories/la-table-salee.png" },
      { id: "bg_saumon", name: "Bagel Saumon", description: "Saumon fumé, Philadelphia, concombre.", price: 69, image: "/images/categories/la-table-salee.png" }
    ]
  },
  {
    id: "pizzas-artisanales",
    slug: "pizzas-artisanales",
    name: "Pizzas Artisanales",
    description: "Pizzas cuites au four avec une pâte fine et des ingrédients de première qualité.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop",
    items: [
      { id: "pz_margherita", name: "Margherita", description: "Sauce tomate, mozzarella, origan.", price: 60, image: "/images/categories/la-table-salee.png" },
      { id: "pz_vegetariana", name: "Végétariana", description: "Sauce tomate, mozzarella, légumes grillés, origan.", price: 70, image: "/images/categories/la-table-salee.png" },
      { id: "pz_bismarck", name: "Bismarck", description: "Sauce tomate, mozzarella, jambon de boeuf, œuf, origan.", price: 75, image: "/images/categories/la-table-salee.png" },
      { id: "pz_al_tonno", name: "Al Tonno", description: "Sauce tomate, mozzarella, thon, oignons, olives, origan.", price: 75, image: "/images/categories/la-table-salee.png" },
      { id: "pz_con_pollo", name: "Con Pollo", description: "Sauce tomate, mozzarella, poulet, champignons, poivrons, origan.", price: 75, image: "/images/categories/la-table-salee.png" },
      { id: "pz_4formaggi", name: "4 Formaggi", description: "Crème fraîche, mozzarella, gorgonzola, parmesan, emmental, origan.", price: 85, image: "/images/categories/la-table-salee.png" },
      { id: "pz_frutti", name: "Frutti di Mare", description: "Sauce tomate, mozzarella, fruits de mer, ail, persil.", price: 85, image: "/images/categories/la-table-salee.png" }
    ]
  },
  {
    id: "nos-pastas",
    slug: "nos-pastas",
    name: "Nos Pastas",
    description: "Spaghettis, pennes ou linguines avec nos sauces signature.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=2020&auto=format&fit=crop",
    items: [
      { id: "ps_frutti", name: "Pastas Frutti di Mare", description: "Cocktail de fruits de mer en persillade, sauce rose.", price: 90, image: "/images/categories/la-table-salee.png" },
      { id: "ps_alfredo", name: "Alfredo", description: "Poulet, champignons, crème fraîche.", price: 75, image: "/images/categories/la-table-salee.png" },
      { id: "ps_bolognaise", name: "Bolognaise", description: "Viande hachée, sauce tomate maison.", price: 70, image: "/images/categories/la-table-salee.png" },
      { id: "ps_carbonara", name: "Carbonara", description: "Jambon de boeuf, crème fraîche, jaune d'œuf, parmesan.", price: 70, image: "/images/categories/la-table-salee.png" },
      { id: "ps_al_tonno", name: "Al Tonno", description: "Thon, sauce tomate, olives, câpres.", price: 70, image: "/images/categories/la-table-salee.png" }
    ]
  },
  {
    id: "crepes-salees",
    slug: "crepes-salees",
    name: "Crêpes Salées",
    description: "Une alternative originale et savoureuse pour vos repas.",
    image: "https://images.unsplash.com/photo-1506459225024-1428097a7e18?q=80&w=2000&auto=format&fit=crop",
    items: [
      { id: "cs_fromage", name: "Fromage", description: "Mélange de fromages fondant.", price: 49, image: "/images/categories/la-table-salee.png" },
      { id: "cs_saumon", name: "Saumon", description: "Saumon fumé, crème, mozzarella.", price: 72, image: "/images/categories/la-table-salee.png" },
      { id: "cs_parisienne", name: "Parisienne", description: "Jambon de boeuf, champignons, oeuf, fromage.", price: 60, image: "/images/categories/la-table-salee.png" }
    ]
  },
  {
    id: "nos-crepes-sucrees",
    slug: "nos-crepes-sucrees",
    name: "Nos Crêpes Sucrées",
    description: "Douceurs gourmandes nappées de chocolat ou de miel.",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?q=80&w=2000",
    items: [
      { id: "cr_nutella", name: "Nutella", description: "La classique au Nutella fondant.", price: 49, image: "/images/categories/glaces-et-desserts.png" },
      { id: "cr_supreme", name: "Suprême", description: "Nutella, banane, amandes grillées.", price: 59, image: "/images/categories/glaces-et-desserts.png" },
      { id: "cr_fruits", name: "Fruits Rouges", description: "Coulis de fruits rouges, fruits frais.", price: 65, image: "/images/categories/glaces-et-desserts.png" }
    ]
  },
  {
    id: "l-art-de-la-glace",
    slug: "l-art-de-la-glace",
    name: "L'Art de la Glace",
    description: "L'excellence artisanale depuis 1999. Coupes signatures, sorbets et créations glacées.",
    image: "/images/categories/glaces-et-desserts.png",
    items: [
      { id: "cp_oreo", name: "La Fantaisie Oreo", description: "3 boules de glace (chocolat, vanille, cookies), biscuit Oreo, sauce chocolat, chantilly.", price: 72, image: "/images/categories/glaces-et-desserts.png" },
      { id: "cp_charmeuse", name: "La Charmeuse", description: "3 boules de glace (vanille, fraise, amande), fruits frais, coulis fraise, chantilly.", price: 67, image: "/images/categories/glaces-et-desserts.png" },
      { id: "cp_havana", name: "La Havana", description: "3 boules de glace (café, chocolat, vanille), sauce café, grains de café choco, chantilly.", price: 67, image: "/images/categories/glaces-et-desserts.png" },
      { id: "cp_banquise", name: "3 Banquises", description: "3 boules de glace vanille, sauce chocolat chaud, chantilly.", price: 67, image: "/images/categories/glaces-et-desserts.png" },
      { id: "cp_hawaienne", name: "L'Hawaïenne", description: "3 boules de glace (coco, ananas, mangue), morceaux d'ananas, coulis exotique, chantilly.", price: 67, image: "/images/categories/glaces-et-desserts.png" },
      { id: "cp_exotique", name: "L'Exotique", description: "Sorbets ananas, mangue, passion, fruits de saison.", price: 82, image: "/images/categories/glaces-et-desserts.png" },
      { id: "cp_toi_moi", name: "Toi et Moi", description: "Coupe géante à partager, assortiment de 8 parfums, fruits, sauces et chantilly.", price: 135, image: "/images/categories/glaces-et-desserts.png" },
      { id: "cp_junior", name: "Coupe Enfant", description: "2 boules de glace au choix, smarties, chantilly.", price: 42, image: "/images/categories/glaces-et-desserts.png" },
      { id: "gl_aromes", name: "Nos Arômes Traditionnels", description: "Pistache, Noisette, Chocolat, Yaourt, Sorbets Framboise, Mangue, Passion.", price: 0, image: "/images/categories/glaces-et-desserts.png" }
    ]
  },
  {
    id: "patisseries-desserts",
    slug: "patisseries-desserts",
    name: "Pâtisseries & Desserts",
    description: "Gâteaux artisanaux et pâtisseries fines pour toutes vos envies sucrées.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1989&auto=format&fit=crop",
    items: [
      { id: "pt_layer", name: "Layer Cake", description: "Gâteau à étages (Praliné, Fruits Rouges ou Choco).", price: 45, image: "/images/categories/glaces-et-desserts.png" },
      { id: "pt_muffin", name: "Muffin Gourmet", description: "Chocolat ou myrtille.", price: 27, image: "/images/categories/glaces-et-desserts.png" },
      { id: "pt_cookie", name: "Cookie Géant", description: "Pépites de chocolat fondant.", price: 27, image: "/images/categories/glaces-et-desserts.png" }
    ]
  },
  {
    id: "mousses-specialites",
    slug: "mousses-specialites",
    name: "Mousses & Spécialités",
    description: "Desserts onctueux et spécialités chocolatées.",
    image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?q=80&w=2000&auto=format&fit=crop",
    items: [
      { id: "sp_fondant", name: "Fondant Gourmet", description: "Cœur coulant chocolat, servi avec glace vanille.", price: 45, image: "/images/categories/glaces-et-desserts.png" },
      { id: "sp_brownie", name: "Brownie Maison", description: "Noix craquantes et chocolat intense.", price: 45, image: "/images/categories/glaces-et-desserts.png" },
      { id: "sp_cheesecake", name: "Cheesecake", description: "Aux fruits rouges ou aux cookies Oreo.", price: 33, image: "/images/categories/glaces-et-desserts.png" },
      { id: "sp_charlotte", name: "Charlotte aux Fruits", description: "Biscuit à la cuillère et mousse de fruits frais.", price: 38, image: "/images/categories/glaces-et-desserts.png" },
      { id: "sp_mousse_choc", name: "Mousse au Chocolat", description: "Onctueuse et légère, Brazilia ou Forêt Noire.", price: 30, image: "/images/categories/glaces-et-desserts.png" }
    ]
  },
  {
    id: "detox-shakes",
    slug: "detox-shakes",
    name: "Jus Détox & Shakes",
    description: "Boissons vitaminées et milkshakes onctueux.",
    image: "https://images.unsplash.com/photo-1623855244183-52fd8d3ce2f7?q=80&w=1974&auto=format&fit=crop",
    items: [
      { id: "js_green", name: "Jus Green", description: "Pomme verte, concombre, menthe.", price: 40, image: "/images/categories/cafes-et-boissons.png" },
      { id: "js_tonic", name: "Jus Tonic", description: "Concombre, citron, gingembre, menthe.", price: 47, image: "/images/categories/cafes-et-boissons.png" },
      { id: "sh_oreo", name: "Oreo Shake", description: "Glace vanille, cookies Oreo, chantilly.", price: 62, image: "/images/categories/cafes-et-boissons.png" },
      { id: "sh_smoothie", name: "Smoothie Saison", description: "Fruits frais mixés à l'eau minérale.", price: 57, image: "/images/categories/cafes-et-boissons.png" }
    ]
  },
  {
    id: "jus-cocktails",
    slug: "jus-cocktails",
    name: "Jus Frais & Cocktails",
    description: "Le meilleur des fruits en verre.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1974&auto=format&fit=crop",
    items: [
      { id: "js_orange", name: "Orange Pressée", description: "100% pur jus d'orange.", price: 25, image: "/images/categories/cafes-et-boissons.png" },
      { id: "ck_mojito", name: "Virgin Mojito", description: "Menthe fraîche, citron, soda.", price: 55, image: "/images/categories/cafes-et-boissons.png" },
      { id: "ck_pina", name: "Pina Colada", description: "Ananas, coco, jus frais.", price: 55, image: "/images/categories/cafes-et-boissons.png" }
    ]
  },
  {
    id: "cafeteria-formules",
    slug: "cafeteria-formules",
    name: "Cafétéria & Formules",
    description: "L'art du café italien et nos formules gourmandes.",
    image: "/images/categories/cafes-et-boissons.png",
    items: [
      { id: "cf_espresso", name: "Espresso", description: "Intense et parfumé.", price: 18, image: "/images/categories/cafes-et-boissons.png" },
      { id: "cf_moka", name: "Moka Viennois", description: "Café, chocolat, chantilly.", price: 32, image: "/images/categories/cafes-et-boissons.png" },
      { id: "fm_gourmand", name: "Café Gourmand", description: "Café au choix + 3 mini desserts.", price: 35, image: "/images/categories/cafes-et-boissons.png" },
      { id: "fm_pause", name: "Pause Gourmande", description: "Pâtisserie au choix + Boisson chaude.", price: 45, image: "/images/categories/cafes-et-boissons.png" }
    ]
  }
];
