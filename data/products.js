/**
 * ============================================================================
 * AUBAINE — FICHIER DE CONFIGURATION ET CATALOGUE PRODUITS
 * ============================================================================
 * Modifiez simplement ce fichier pour mettre à jour :
 *   1. Les coordonnées du showroom (WhatsApp, téléphone, e-mail, réseaux)
 *   2. Les univers (catégories)
 *   3. Les pièces coup de cœur (nom, prix en FCFA, photo, disponibilité)
 *   4. Les photos de la galerie du showroom
 *
 * Aucune connaissance technique avancée n'est requise : modifiez uniquement
 * le texte entre guillemets "..." et enregistrez le fichier.
 * ============================================================================
 */

window.AUBAINE_CONFIG = {
  nom: "AUBAINE",
  devise: "FCFA",

  // ⚠️ À COMPLÉTER : remplacez par le vrai numéro WhatsApp au format international
  // sans "+" ni espaces (exemple Sénégal : "221771234567").
  // Tant que la valeur reste vide ou commence par "221XXXXXXXXX", le site
  // affiche clairement l'indication de configuration à finaliser.
  whatsappNumero: "221XXXXXXXXX",
  whatsappAffichage: "[Numéro WhatsApp à renseigner]",

  // ⚠️ À COMPLÉTER : numéro de téléphone d'appel du showroom
  telephoneLien: "+221XXXXXXXXX",
  telephoneAffichage: "[Numéro de téléphone à renseigner]",

  // ⚠️ À COMPLÉTER : adresse e-mail officielle
  email: "",
  emailAffichage: "[Adresse e-mail à renseigner]",

  // Localisation (issue de la vidéo du showroom — à confirmer si besoin)
  adresseLigne1: "Mermoz VDN, près du Dispensaire",
  adresseLigne2: "Dakar, Sénégal",
  plusCode: "PG2J+X2M",
  mapsItineraireUrl:
    "https://www.google.com/maps/dir/?api=1&destination=PG2J%2BX2M+Dakar+Senegal",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=PG2J%2BX2M+Dakar+Senegal&output=embed",

  // Horaires (affiche vitrine : 7j/7 jusqu'à 22h — heure d'ouverture 8h/9h à confirmer)
  horairesResume: "Ouvert 7j/7 — 9h à 22h (ouverture 8h/9h à confirmer)",
  horairesDetail: [
    { jours: "Lundi au Dimanche", heures: "7j/7 — [8h ou 9h à confirmer] à 22h" }
  ],

  // Réseaux sociaux
  reseaux: {
    tiktok: "https://www.tiktok.com/@aubaine_sn",
    tiktokHandle: "@aubaine_sn",
    instagram: "", // ⚠️ À COMPLÉTER : ex. "https://www.instagram.com/aubaine_sn"
    instagramHandle: "[Instagram à renseigner]",
    facebook: "",  // ⚠️ À COMPLÉTER : ex. "https://www.facebook.com/aubaine.sn"
    facebookHandle: "[Facebook à renseigner]"
  },

  // Message WhatsApp par défaut (bouton Accueil & bouton flottant mobile)
  messageAccueilWhatsApp:
    "Bonjour AUBAINE, je souhaite avoir des informations sur votre showroom à Mermoz VDN."
};

/**
 * NOS UNIVERS (6 catégories présentes en showroom)
 */
window.AUBAINE_CATEGORIES = [
  {
    id: "decoration",
    numero: "01",
    titre: "Décoration & Horloges",
    accroche: "Horloges murales, sculptures dorées, miroirs et cadres pour signer votre pièce.",
    image: "assets/img/cat-deco-horloges.webp",
    alt: "Rayon décoration et cadres dorés au showroom AUBAINE",
    filtre: "decoration"
  },
  {
    id: "eclairage",
    numero: "02",
    titre: "Éclairage & Senteurs",
    accroche: "Suspensions design, lampes de table dorées et touches lumineuses chaleureuses.",
    image: "assets/img/cat-eclairage.webp",
    alt: "Suspensions lumineuses modernes au rayon éclairage AUBAINE",
    filtre: "eclairage"
  },
  {
    id: "cuisine",
    numero: "03",
    titre: "Cuisine & Arts de la table",
    accroche: "Porcelaine blanche, verrerie, mugs, poêles et ustensiles pour recevoir avec goût.",
    image: "assets/img/cat-cuisine.webp",
    alt: "Vaisselle blanche en porcelaine et bols dorés au showroom AUBAINE",
    filtre: "cuisine"
  },
  {
    id: "electromenager",
    numero: "04",
    titre: "Électroménager",
    accroche: "Cafetières, bouilloires, blenders et appareils pratiques pour le quotidien.",
    image: "assets/img/cat-electromenager.webp",
    alt: "Rayon petit électroménager avec cafetières et bouilloires chez AUBAINE",
    filtre: "electromenager"
  },
  {
    id: "beaute",
    numero: "05",
    titre: "Hygiène & Beauté",
    accroche: "Soins corporels, maquillage, sèche-cheveux et rangements acryliques.",
    image: "assets/img/cat-beaute.webp",
    alt: "Rayon hygiène, soins corporels et beauté au showroom AUBAINE",
    filtre: "beaute"
  },
  {
    id: "maison",
    numero: "06",
    titre: "Maison, Bureau & Enfant",
    accroche: "Articles ménagers, entretien, multimédia, accessoires bureau et univers enfant.",
    image: "assets/img/cat-maison.webp",
    alt: "Allées maison, articles ménagers et multimédia chez AUBAINE",
    filtre: "tous"
  }
];

/**
 * PIÈCES COUP DE CŒUR (8 produits)
 * ----------------------------------------------------------------------------
 * Pour renseigner un vrai prix, remplacez `prix: null` par un nombre,
 * par exemple : `prix: 25000` -> s'affichera automatiquement "25 000 FCFA".
 * Tant que `prix` est `null`, un emplacement clairement signalé s'affiche.
 */
window.AUBAINE_PRODUCTS = [
  {
    id: "aub-01",
    nom: "Lampe de table dorée minimaliste",
    categorie: "eclairage",
    categorieLabel: "Éclairage",
    description: "Pied fin finition laiton doré et lumière douce pour salon, chevet ou bureau.",
    prix: null, // ⚠️ Exemple : 25000 (en FCFA)
    image: "assets/img/prod-lampe-doree.webp",
    alt: "Lampes de table dorées et cristal alignées en showroom AUBAINE",
    badge: "Touche dorée"
  },
  {
    id: "aub-02",
    nom: "Horloges & cadres muraux hexagonaux noir et or",
    categorie: "decoration",
    categorieLabel: "Décoration & Horloges",
    description: "Lignes géométriques noir mat et contours dorés pour habiller un mur d'entrée ou de salon.",
    prix: null,
    image: "assets/img/prod-cadres-horloges.webp",
    alt: "Pièces murales hexagonales noir et or au rayon décoration AUBAINE",
    badge: "Signature"
  },
  {
    id: "aub-03",
    nom: "Sculptures décoratives dorées & contemporaines",
    categorie: "decoration",
    categorieLabel: "Décoration",
    description: "Statuettes dorées et bustes design en finition brillante ou blanche pour console et étagère.",
    prix: null,
    image: "assets/img/prod-sculptures-dorees.webp",
    alt: "Collection de sculptures décoratives dorées et blanches chez AUBAINE",
    badge: "Coup de cœur"
  },
  {
    id: "aub-04",
    nom: "Suspension anneaux LED design noir mat",
    categorie: "eclairage",
    categorieLabel: "Éclairage",
    description: "Luminaire suspendu contemporain à anneaux entrelacés pour salle à manger ou réception.",
    prix: null,
    image: "assets/img/prod-suspensions.webp",
    alt: "Suspensions design à anneaux noirs au rayon éclairage AUBAINE",
    badge: "Design"
  },
  {
    id: "aub-05",
    nom: "Service de table porcelaine blanche & bols dorés",
    categorie: "cuisine",
    categorieLabel: "Arts de la table",
    description: "Assiettes épurées blanches associées à des coupes dorées pour les grandes tablées.",
    prix: null,
    image: "assets/img/prod-vaisselle.webp",
    alt: "Assiettes en porcelaine blanche et bols dorés au showroom AUBAINE",
    badge: "Arts de la table"
  },
  {
    id: "aub-06",
    nom: "Collection de mugs céramique bicolores",
    categorie: "cuisine",
    categorieLabel: "Cuisine",
    description: "Tasses en céramique aux teintes pastel et franches pour le café ou le thé du matin.",
    prix: null,
    image: "assets/img/prod-mugs.webp",
    alt: "Mugs en céramique colorés exposés chez AUBAINE",
    badge: "Quotidien"
  },
  {
    id: "aub-07",
    nom: "Cafetière filtre & bouilloire électrique",
    categorie: "electromenager",
    categorieLabel: "Électroménager",
    description: "Essentiels petit-déjeuner en finition noir, verre ou inox pour la maison et le bureau.",
    prix: null,
    image: "assets/img/prod-electromenager.webp",
    alt: "Cafetières et bouilloires électriques exposées au rayon électroménager AUBAINE",
    badge: "Pratique"
  },
  {
    id: "aub-08",
    nom: "Organiseur maquillage & soins en acrylique",
    categorie: "beaute",
    categorieLabel: "Hygiène & Beauté",
    description: "Rangement transparent à compartiments pour garder cosmétiques et accessoires à portée de main.",
    prix: null,
    image: "assets/img/prod-rangement-beaute.webp",
    alt: "Organiseurs transparents au rayon maquillage du showroom AUBAINE",
    badge: "Rangement"
  }
];

/**
 * GALERIE DU SHOWROOM (6 vues réelles extraites de vos vidéos)
 */
window.AUBAINE_GALLERY = [
  {
    image: "assets/img/facade-enseigne.webp",
    alt: "Façade noire et rouge avec enseigne lumineuse AUBAINE",
    legende: "La façade AUBAINE à Mermoz VDN"
  },
  {
    image: "assets/img/showroom-entree.webp",
    alt: "Entrée principale vitrée rouge et noire du showroom AUBAINE",
    legende: "L'entrée et son tapis rouge"
  },
  {
    image: "assets/img/showroom-interieur.webp",
    alt: "Vue intérieure des rayons organisés par univers chez AUBAINE",
    legende: "Des rayons clairs et faciles à parcourir"
  },
  {
    image: "assets/img/showroom-accueil.webp",
    alt: "Espace accueil et caisse du showroom AUBAINE",
    legende: "Accueil et conseil en magasin"
  },
  {
    image: "assets/img/prod-lampe-doree.webp",
    alt: "Détail des lampes dorées exposées en rayon",
    legende: "Sélection déco et touches dorées"
  },
  {
    image: "assets/img/showroom-immeuble.webp",
    alt: "Immeuble AUBAINE visible depuis la VDN à Mermoz Dakar",
    legende: "L'immeuble AUBAINE sur la VDN"
  }
];
