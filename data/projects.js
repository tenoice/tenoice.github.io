/* =====================================================================
   PROJECTS.JS — tous tes projets sont ici.
   ---------------------------------------------------------------------
   AJOUTER UN PROJET EN 2 ÉTAPES :
   1) Crée un dossier  assets/images/projects/NOM-DU-PROJET/
      et dépose tes images dedans (cover.webp, thumb.webp, 01.webp…).
   2) Copie un bloc { ... } ci-dessous, colle-le, change les textes.
      "slug" doit être EXACTEMENT le nom du dossier.

   • Les noms d'images simples ("cover.webp") sont cherchés dans le
     dossier du projet. Un chemin complet ("assets/…") ou un lien
     "https://…" fonctionne aussi.
   • Image manquante ou mal nommée = placeholder gris, jamais de casse.
   • Les projets sont classés automatiquement du plus récent au plus
     ancien, d'après "date" (année-mois, ex. "2026-02"). L'ordre dans
     ce fichier n'a donc pas d'importance. "order: 1" fait passer un
     projet en fin de liste, quelle que soit sa date.
   • Tout champ optionnel peut être supprimé ou laissé vide.
   ===================================================================== */

window.PROJECTS = [

  /* ------------------------------------------------------------------
     LIONNE
     ------------------------------------------------------------------ */
  {
    slug: "lionne",
    title: { en: "Lioness", fr: "Lionne" },
    short: { en: "Character, groom and fur simulation", fr: "Personnage, groom et simulation du pelage" },
    category: ["Character", "Groom"],
    year: 2026,
    date: "2026-12",
    featured: true,
    context: { en: "Team project", fr: "Projet d'équipe" },
    role: { en: "Character, groom, fur simulation", fr: "Personnage, groom, simulation du pelage" },
    team: { en: "Environment, FX and animation by the rest of the team", fr: "Environnement, FX et animation par le reste de l'équipe" },   // à compléter avec les noms
    software: ["Blender", "Substance 3D Painter", "Houdini", "Karma", "Nuke"],
    description: {
      en: "A lioness built for close-ups. I'm in charge of the character, the groom and the fur simulation.\n\nThe coat is made in Houdini, area by area: body, neck and belly, face, ears, whiskers. Each area has its own guides, so the direction, length and density of the hair can be adjusted without touching the rest. The simulation then moves those guides, and the hair follows.\n\nThe images on this page are presentation renders, made to judge the coat in plain light.",
      fr: "Une lionne pensée pour les gros plans. Je m'occupe du personnage, du groom et de la simulation du pelage.\n\nLe pelage est fait dans Houdini, zone par zone : corps, cou et ventre, visage, oreilles, moustaches. Chaque zone a ses propres guides, ce qui permet de régler la direction, la longueur et la densité des poils sans toucher au reste. La simulation anime ensuite ces guides, et le poil suit.\n\nLes images de cette page sont des rendus de présentation, faits pour juger le pelage en pleine lumière.",
    },
    cover: "cover.webp",
    coverVideo: "cover-loop.mp4",             // couverture animée, en boucle (l'image ci-dessus reste affichée pendant le chargement)
    coverAlt: { en: "Close-up of the 3D lioness looking at the camera, warm savanna light", fr: "Gros plan de la lionne 3D face caméra, lumière chaude de savane" },
    seo: {                                    // ce que Google affiche
      title: { en: "Lioness, 3D character and Houdini fur groom", fr: "Lionne 3D, personnage et groom de fourrure Houdini" },
      description: { en: "A 3D lioness built for close-ups: character, fur groom in Houdini and coat simulation, shown from mesh to guides to final Karma render.", fr: "Une lionne 3D pensée pour les gros plans : personnage, groom de fourrure dans Houdini et simulation du pelage, du maillage au rendu Karma." },
    },
    thumbnail: "cover.webp",
    // passes = curseur : des images de MÊME cadrage qui se recouvrent l'une après l'autre
    passes: {
      title: { en: "From mesh to fur", fr: "Du maillage au pelage" },
      images: [
        { src: "pass-mesh.webp",   size: "1440x810", name: { en: "Model", fr: "Modèle" } },
        { src: "pass-guides.webp", size: "1440x810", name: { en: "Guides", fr: "Guides" } },
        { src: "pass-fur.webp",    size: "1440x810", name: { en: "Fur", fr: "Pelage" } },
        { src: "pass-final.webp",  size: "1440x810", name: { en: "Final", fr: "Final" } },
      ],
    },
    videosFirst: true,
    videos: [
      { url: "turn.mp4",    poster: "turn.webp", loop: true, caption: { en: "Turntable", fr: "Turntable" } },
      { url: "lookdev.mp4", poster: "wide.webp",  loop: true, caption: { en: "Lookdev", fr: "Lookdev" } },
    ],
    gallery: [
      { src: "portrait-open.webp", size: "1920x1080", alt: { en: "3D lioness with her mouth open, colour chart in the corner", fr: "Lionne 3D gueule ouverte, mire de couleurs dans l'angle" } },
      { src: "portrait-side.webp", size: "1920x1080", alt: { en: "3D lioness turning her head, three-quarter view", fr: "Lionne 3D qui tourne la tête, vue de trois quarts" } },
    ],
    breakdown: [],
    challenges: [
      { title: { en: "A face that looked thin", fr: "Un visage trop clairsemé" },
        text: { en: "Adding hair did nothing. The density map was holding the face back: I repainted it, since a face needs more density than a body.", fr: "Ajouter des poils ne changeait rien. C'est la carte de densité qui bridait le visage : je l'ai repeinte, car un visage demande plus de densité que le corps." } },
      { title: { en: "Skin showing through", fr: "La peau visible entre les poils" },
        text: { en: "I tinted the skin with the colour of the coat. The small gaps disappear, and skin stays visible only where it is on a real lioness: nose, lips, eyelids, ears.", fr: "J'ai teinté la peau de la couleur du pelage. Les petits trous disparaissent, et la peau ne reste visible que là où elle l'est chez une vraie lionne : nez, lèvres, paupières, oreilles." } },
      { title: { en: "Hair that stretched", fr: "Des poils qui s'allongeaient" },
        text: { en: "When the neck turned, the deformation of the skin stretched the hair. Its length is now locked for the whole animation.", fr: "Quand le cou tournait, la déformation de la peau étirait les poils. Leur longueur est maintenant bloquée pendant toute l'animation." } },
    ],
    references: { en: "Footage of real lionesses, for the way the coat lies, its colour from one area to the next, and the posture.", fr: "Des vidéos de vraies lionnes, pour l'orientation du pelage, ses variations de couleur d'une zone à l'autre et la posture." },
  },

  /* ------------------------------------------------------------------
     DEMOREEL 2026 — images extraites de la démo (à remplacer par
     des rendus HD quand tu veux, en gardant les mêmes noms)
     ------------------------------------------------------------------ */
  {
    slug: "demoreel-2026",
    title: "Demoreel 2026",
    short: { en: "Second-year work at ARTFX", fr: "Travaux de 2e année à ARTFX" },
    category: ["Demoreel", "School", "Personal"],
    year: 2026,
    listed: false,                            // n'apparaît ni sur l'accueil ni dans Work : on y accède par le bouton sous la démo
    featured: false,
    context: { en: "Second-year demoreel, ARTFX", fr: "Démo de 2e année, ARTFX" },
    role: { en: "Character, groom, texturing, assets, lighting, rendering", fr: "Character, groom, texturing, assets, éclairage, rendu" },
    software: ["Maya", "Blender", "ZBrush", "Substance 3D Painter", "Yeti", "Arnold", "Nuke", "DaVinci Resolve"],
    description: {
      en: "A mix of personal projects and second-year work from ARTFX. Proud of how this one turned out.\n\nMy main focus was creature design and CFX, especially grooming with Yeti (Peregrine Labs). That direction grew out of the Neytiri project.",
      fr: "Un mélange de projets personnels et de travaux de 2e année à ARTFX. Je suis fier du résultat.\n\nJe me suis surtout concentré sur le creature design et le CFX, en particulier le groom avec Yeti (Peregrine Labs). Cette direction est née du projet Neytiri.",
    },
    cover: "cover.webp",
    coverAlt: { en: "The 3D Sinraptor in a forest, demoreel still", fr: "Le Sinraptor 3D en forêt, image de la demoreel" },
    seo: {                                    // ce que Google affiche
      title: { en: "Demoreel 2026, characters, groom and assets", fr: "Demoreel 2026, personnages, groom et assets" },
      description: { en: "The 2026 demoreel of Lorenzo Brun Di Dia, shot by shot: Neytiri, Sinraptor, phoenix, Alien, Formula 1 and diorama.", fr: "La demoreel 2026 de Lorenzo Brun Di Dia, plan par plan : Neytiri, Sinraptor, phénix, Alien, Formule 1 et diorama." },
    },
    thumbnail: "thumb.webp",
    videosFirst: true,                        // la vidéo s'affiche avant la galerie
    videos: [
      { url: "assets/video/showreel.mp4", poster: "assets/video/showreel-poster.webp", caption: "Demoreel 2026" },
    ],
    gallery: [
      { src: "05-neytiri.webp",          size: "1920x804", alt: { en: "Neytiri 3D render, front view with braided hair", fr: "Rendu 3D de Neytiri de face, cheveux tressés" }, caption: "Neytiri: sculpt, texturing, groom" },
      { src: "06-neytiri-closeup.webp",  size: "1920x804", alt: { en: "Close-up of Neytiri's eyes", fr: "Gros plan des yeux de Neytiri" } },
      { src: "01-sinraptor.webp",        size: "1920x804", alt: { en: "Sinraptor raising its head in a forest", fr: "Le Sinraptor lève la tête dans une forêt" }, caption: "Sinraptor: full pipeline" },
      { src: "03-alien.webp",            size: "1920x804", alt: { en: "Soldier and creature near a yellow car, Alien: Out of Sight shot", fr: "Un soldat et une créature près d'une voiture jaune, plan d'Alien, Out of Sight" }, caption: { en: "Alien, Out of Sight: texturing, and sculpt with Nicolas Piedallu", fr: "Alien, Out of Sight : texturing, et sculpt avec Nicolas Piedallu" } },
      { src: "02-phoenix.webp",          size: "1920x804", alt: { en: "Golden phoenix spreading its wings inside a glass sphere", fr: "Phénix doré déployant ses ailes dans une sphère de verre" }, caption: "Phoenix, Encapsulated World" },
      { src: "04-formule1.webp",         size: "1920x804", alt: { en: "Red Formula 1 car framed by light tubes", fr: "Formule 1 rouge entourée de tubes lumineux" }, caption: "Formule 1: hard surface" },
      { src: "07-diorama.webp",          size: "1920x804", alt: { en: "Diorama of a warmly lit lounge at night", fr: "Diorama d'un salon à l'éclairage chaud, de nuit" }, caption: "Diorama: hard surface, comp" },
    ],
    breakdown: [
      { title: "Neytiri, groom", text: { en: "Grayscale, wireframe, guide curves, strand IDs and groom beauty.", fr: "Grayscale, wireframe, courbes guides, strand IDs et beauty du groom." },
        images: [{ src: "bd-neytiri-groom.webp", size: "1920x804", alt: { en: "Neytiri groom sheet: grayscale, wireframe, groom beauty, strand ID and guide curves", fr: "Planche de groom de Neytiri : grayscale, wireframe, beauty, strand ID et courbes guides" } }] },
      { title: "Sinraptor, rig & anim", text: { en: "Final animation, controls, joints and alpha passes.", fr: "Animation finale, contrôleurs, joints et passes alpha." },
        images: [{ src: "bd-sinraptor-rig.webp", size: "1920x804", alt: { en: "Rig sheet of the Sinraptor: final animation, controls, joints and alpha", fr: "Planche de rig du Sinraptor : animation finale, contrôleurs, joints et alpha" } }] },
    ],
  },

  /* ------------------------------------------------------------------
     NEYTIRI — images extraites de la démo
     ------------------------------------------------------------------ */
  {
    slug: "neytiri",
    title: "Neytiri",
    short: { en: "Sculpt, texturing and groom", fr: "Sculpt, texturing et groom" },
    category: ["Character", "Groom", "Personal"],
    year: 2025,
    date: "2025-12",                          // année-mois : sert à classer les projets (le plus récent en haut)
    featured: true,
    context: { en: "Personal project", fr: "Projet personnel" },
    role: { en: "Sculpt, texturing, groom, compositing", fr: "Sculpt, texturing, groom, compositing" },
    software: ["Maya", "ZBrush", "Substance 3D Painter", "Yeti", "Arnold", "Nuke"],   // à vérifier
    description: {
      en: "A character study of Neytiri from Avatar: sculpt, textures and a full braided groom.\n\nThis is the project where my focus on creature work and CFX began: my first real groom in Yeti (Peregrine Labs). The workflow was entirely new to me.",
      fr: "Une étude de personnage de Neytiri, d'Avatar : sculpt, textures et un groom complet de tresses.\n\nC'est le projet qui a lancé mon intérêt pour le travail de créature et le CFX : mon premier vrai groom sous Yeti (Peregrine Labs). Tout, dans ce workflow, était nouveau pour moi.",
    },
    cover: "cover.webp",
    coverAlt: { en: "Close-up of Neytiri's yellow eyes and blue skin, 3D render", fr: "Gros plan sur les yeux jaunes et la peau bleue de Neytiri, rendu 3D" },
    seo: {                                    // ce que Google affiche
      title: { en: "Neytiri, 3D character study and Yeti groom", fr: "Neytiri, étude de personnage 3D et groom Yeti" },
      description: { en: "A 3D character study of Neytiri from Avatar: ZBrush sculpt, skin textures and a full braided groom made with Yeti.", fr: "Une étude de personnage 3D de Neytiri, d'Avatar : sculpt ZBrush, textures de peau et un groom complet de tresses avec Yeti." },
    },
    thumbnail: "thumb.webp",
    gallery: [
      { src: "01-front.webp",         size: "1920x804", alt: { en: "Neytiri 3D render, front view with braided hair", fr: "Rendu 3D de Neytiri de face, cheveux tressés" } },
      { src: "02-three-quarter.webp", size: "1920x804", alt: { en: "Neytiri 3D render, three-quarter view", fr: "Rendu 3D de Neytiri de trois quarts" } },
      { src: "03-back.webp",          size: "1920x804", alt: { en: "Neytiri from behind, long braided groom", fr: "Neytiri de dos, long groom de tresses" } },
      { src: "04-closeup.webp",       size: "1920x804", alt: { en: "Close-up of Neytiri's eyes and luminous freckles", fr: "Gros plan des yeux et des points lumineux de Neytiri" } },
    ],
    breakdown: [
      { title: "Sculpt & groom", text: { en: "Grayscale, wireframe, guide curves, strand IDs and groom beauty.", fr: "Grayscale, wireframe, courbes guides, strand IDs et beauty du groom." },
        images: [{ src: "bd-groom-sheet.webp", size: "1920x804", alt: { en: "Neytiri groom sheet: grayscale, wireframe, groom beauty, strand ID and guide curves", fr: "Planche de groom de Neytiri : grayscale, wireframe, beauty, strand ID et courbes guides" } }] },
      { title: "Textured", text: { en: "Skin textures and headband before the groom.", fr: "Textures de peau et bandeau, avant le groom." },
        images: [
          { src: "bd-textured-front.webp", size: "1000x804", alt: { en: "Textured Neytiri before the groom, front view", fr: "Neytiri texturée avant le groom, de face" }, half: true },
          { src: "bd-textured-34.webp",    size: "1000x804", alt: { en: "Textured Neytiri before the groom, three-quarter view", fr: "Neytiri texturée avant le groom, de trois quarts" }, half: true },
        ] },
      { title: "Compositing", text: { en: "Final comp on the left, render before compositing on the right.", fr: "Compositing final à gauche, rendu avant compositing à droite." },
        // compare = slider avant / après (l'« avant » s'affiche à droite)
        compare: { before: "bd-comp-before.webp", after: "bd-comp-after.webp", size: "1920x804" } },
    ],
  },

  /* ------------------------------------------------------------------
     SINRAPTOR — images de la démo + page ArtStation
     ------------------------------------------------------------------ */
  {
    slug: "sinraptor",
    title: "Sinraptor",
    short: { en: "Full pipeline, from sculpt to comp", fr: "Pipeline complet, du sculpt au compositing" },
    category: ["Character", "Personal"],
    year: 2026,
    date: "2026-02",
    featured: true,
    context: { en: "Personal project", fr: "Projet personnel" },
    role: { en: "Full pipeline: sculpt, retopo, texturing, rig, animation, environment, render & comp", fr: "Pipeline complet : sculpt, retopo, texturing, rig, animation, environnement, rendu & comp" },
    software: ["ZBrush", "Substance 3D Painter", "Blender", "Nuke"],
    description: {
      en: "A full Sinraptor, from first sculpt to final shot. I handled the entire production pipeline: sculpting and modeling, then retopology and baking for a clean, optimized mesh. I then designed the rig and animated the creature to truly bring it to life.\n\nFor the texturing, I combined Substance Painter with hand-painted details in Blender. I also used Blender to build the environment, and handled the compositing in Nuke to achieve the final look. This end-to-end workflow allowed me to push the realism of the skin and the overall integration of the shot.",
      fr: "Un Sinraptor complet, de la première sculpture au plan final. J'ai pris en charge tout le pipeline de production : sculpt et modélisation, puis retopologie et baking pour un maillage propre et optimisé. J'ai ensuite conçu le rig et animé la créature pour lui donner vie.\n\nPour les textures, j'ai combiné Substance Painter et des détails peints à la main dans Blender. J'ai aussi construit l'environnement dans Blender, puis réalisé le compositing dans Nuke pour obtenir le rendu final. Ce workflow de bout en bout m'a permis de pousser le réalisme de la peau et l'intégration globale du plan.",
    },
    cover: "render-head.webp",                // rendu ArtStation (net, sans compression vidéo)
    coverVideo: "cover-loop.mp4",             // couverture animée, en boucle (l'image ci-dessus reste affichée pendant le chargement)
    coverAlt: { en: "Head of the 3D Sinraptor in profile, detailed scales on black", fr: "Tête du Sinraptor 3D de profil, écailles détaillées sur fond noir" },
    seo: {                                    // ce que Google affiche
      title: { en: "Sinraptor, 3D dinosaur from sculpt to comp", fr: "Sinraptor, dinosaure 3D du sculpt au compositing" },
      description: { en: "A complete 3D Sinraptor: sculpt, retopology, texturing, rig, animation, forest environment in Blender and compositing in Nuke.", fr: "Un Sinraptor 3D complet : sculpt, retopologie, textures, rig, animation, décor de forêt dans Blender et compositing dans Nuke." },
    },
    thumbnail: "thumb.webp",                  // gros plan de la tête (vignette de l'accueil et de Work)
    videosFirst: true,
    videos: [
      { url: "shot-closeup.mp4", poster: "shot-closeup-poster.webp", caption: "Close-up shot" },
      { url: "shot-forest.mp4",  poster: "shot-forest-poster.webp",  caption: "Forest shot" },
    ],
    gallery: [
      { src: "01-closeup.webp",   size: "1920x804", alt: { en: "Sinraptor close-up between trees, warm light", fr: "Gros plan du Sinraptor entre les arbres, lumière chaude" } },
      { src: "02-forest.webp",    size: "1920x804", alt: { en: "Sinraptor raising its head in a forest", fr: "Le Sinraptor lève la tête dans une forêt" } },
    ],
    breakdown: [
      { title: "Sculpt", text: { en: "Retopologized mesh, then the detailed sculpt.", fr: "Maillage retopologisé, puis le sculpt détaillé." },
        images: [
          { src: "bd-retopo.webp",   size: "1187x667", alt: { en: "Retopologized Sinraptor model, side view", fr: "Modèle retopologisé du Sinraptor, de profil" }, half: true, caption: "Retopo" },
          { src: "bd-detailed.webp", size: "1188x667", alt: { en: "Detailed Sinraptor sculpt, side view", fr: "Sculpt détaillé du Sinraptor, de profil" }, half: true, caption: "Detailed sculpt" },
        ] },
      { title: "Texture", text: { en: "Substance Painter textures with hand-painted details in Blender.", fr: "Textures Substance Painter et détails peints à la main dans Blender." },
        images: [
          { src: "bd-textured.webp",     size: "1183x667", alt: { en: "Textured Sinraptor, side view on black", fr: "Sinraptor texturé, de profil sur fond noir" } },
          { src: "bd-sculpt-side.webp",  size: "1000x804", alt: { en: "Textured Sinraptor posed on a stone base, side view", fr: "Sinraptor texturé posé sur un socle en pierre, de profil" }, half: true },
          { src: "bd-sculpt-front.webp", size: "1000x804", alt: { en: "Textured Sinraptor posed on a stone base, three-quarter view", fr: "Sinraptor texturé posé sur un socle en pierre, de trois quarts" }, half: true },
        ] },
      { title: "Rig & anim", text: { en: "Rig, then final animation with controls, joints and alpha passes.", fr: "Rig, puis animation finale avec contrôleurs, joints et passes alpha." },
        images: [
          { src: "bd-rigged.webp", size: "1189x668", alt: { en: "Sinraptor with its rig controls", fr: "Le Sinraptor avec les contrôleurs de son rig" } },
          { src: "bd-rig.webp",    size: "1920x804", alt: { en: "Rig sheet of the Sinraptor: final animation, controls, joints and alpha", fr: "Planche de rig du Sinraptor : animation finale, contrôleurs, joints et alpha" } },
        ] },
      { title: "Set dressing", text: { en: "Clay render, then the forest set built around the creature in Blender.", fr: "Rendu clay, puis le décor de forêt construit autour de la créature dans Blender." },
        images: [
          { src: "bd-clay.webp", size: "1000x804", alt: { en: "Clay render of the Sinraptor", fr: "Rendu clay du Sinraptor" }, half: true },
          { src: "bd-set.webp",  size: "1000x804", alt: { en: "Clay Sinraptor in the forest set", fr: "Sinraptor en clay dans le décor de forêt" }, half: true },
        ] },
      { title: "Render & comp", text: { en: "Final lighting, render and compositing in Nuke.", fr: "Éclairage, rendu et compositing finaux dans Nuke." },
        images: [{ src: "bd-comp.webp", size: "1920x804", alt: { en: "Final composited shot of the Sinraptor in the forest", fr: "Plan final composité du Sinraptor en forêt" } }] },
    ],
  },

  /* ------------------------------------------------------------------
     N7-T1.2 — casque (images extraites de "HELMET PRESENTATION.pdf")
     ------------------------------------------------------------------ */
  {
    slug: "n7-t1-2",
    title: "N7-T1.2",
    short: { en: "Hard surface, from concept to render", fr: "Hard surface, du concept au rendu" },
    category: ["Hard Surface"],
    year: 2026,                               // à vérifier
    date: "2026-11",                          // projet le plus récent (mois à confirmer)
    featured: true,
    // context: "School project — ARTFX",     // à compléter : école ou perso ?
    role: { en: "Concept, modeling, UVs, texturing, lookdev, rendering", fr: "Concept, modélisation, UVs, texturing, lookdev, rendu" },
    software: ["ZBrush", "Maya", "Substance 3D Painter", "Arnold"],
    description: {
      en: "A sci-fi helmet, taken from concept to final render.\n\nI gathered helmets with organic, almost insect-like shapes, and technical designs with tubes, respirators and side modules. From the organic references, I kept the fluid volumes and a separate jaw, so the helmet reads as a shell rather than military gear. The technical helmets gave me the round ear module and the rear nozzle. For the palette, I chose an almost fully black base with two turquoise sensors on the forehead and a dark amber visor, finished with a fine mesh texture that echoes the respirator grilles.",
      fr: "Un casque de science-fiction, mené du concept jusqu'au rendu final.\n\nJ'ai rassemblé des casques aux formes organiques, presque insectoïdes, et des designs techniques avec tubes, respirateurs et modules latéraux. Des références organiques, j'ai gardé les volumes fluides et une mâchoire séparée, pour que le casque se lise comme une carapace plutôt que comme un équipement militaire. Les casques techniques m'ont donné le module d'oreille rond et la buse arrière. Pour la palette, j'ai choisi une base presque entièrement noire, deux capteurs turquoise sur le front et une visière ambre foncé, avec une fine texture de maille qui rappelle les grilles des respirateurs.",
    },
    cover: "cover-profile.webp",              // profil, rendu Karma XPU
    coverVideo: "cover-loop.mp4",             // couverture animée, en boucle (l'image ci-dessus reste affichée pendant le chargement)
    coverAlt: { en: "Black sci-fi helmet with an amber visor, side view on a grey background", fr: "Casque de science-fiction noir à visière ambre, de profil sur fond gris" },
    seo: {                                    // ce que Google affiche
      title: { en: "N7-T1.2, 3D sci-fi helmet", fr: "N7-T1.2, casque de science-fiction 3D" },
      description: { en: "N7-T1.2, a black sci-fi helmet with an amber visor: concept, hard surface modeling, UVs, texturing in Substance Painter and lookdev.", fr: "N7-T1.2, un casque de science-fiction noir à visière ambre : concept, modélisation hard surface, UVs, textures Substance Painter et lookdev." },
    },
    thumbnail: "thumb.webp",                  // affiche verticale
    videosFirst: true,
    videos: [{ url: "film.mp4", poster: "render-side.webp", caption: { en: "Presentation film", fr: "Film de présentation" } }],
    gallery: [
      { src: "presentation.webp",     size: "2560x1440", alt: { en: "N7-T1.2 title image, black helmet in front of large letters", fr: "Image titre du N7-T1.2, casque noir devant de grandes lettres" }, caption: "N7-T1.2" },
      { src: "render-reveal.webp",  size: "2560x1440", alt: { en: "Front of the helmet lit from above, amber visor and two cyan sensors", fr: "Le casque de face éclairé d'en haut, visière ambre et deux capteurs cyan" }, caption: "Reveal" },
      { src: "render-shadow.webp",  size: "2560x1440", alt: { en: "Front of the helmet in shadow, amber visor glowing", fr: "Le casque de face dans l'ombre, visière ambre" }, half: true, caption: "In the shadows" },
      { src: "render-side.webp",    size: "2560x1440", alt: { en: "Side of the helmet, round ear module and amber visor", fr: "Le casque de profil, module d'oreille rond et visière ambre" }, half: true, caption: "Side view" },
      { src: "render-lookdev.webp", size: "2560x1440", alt: { en: "Helmet on a lookdev set with softboxes, colour chart and reference spheres", fr: "Le casque sur un plateau de lookdev avec boîtes à lumière, mire et sphères de référence" }, caption: "Lookdev setup" },
    ],
    breakdown: [
      { title: "Concept", text: { en: "Exploring the line, concept line, then color concept.", fr: "Recherche de silhouette, line de concept, puis concept couleur." },
        images: [{ src: "bd-concept.webp", size: "2550x860", alt: { en: "Helmet concept: silhouette sketches, line drawing and colour version", fr: "Concept du casque : croquis de silhouettes, dessin au trait et version couleur" } }] },
      { title: "Modeling", text: {
          en: "Between the concept phase and the 3D model, the helmet's appearance evolved: the slit became an amber, wraparound visor; the row of LEDs was replaced by two cyan sensors; the cables vanished, giving way to a smooth shell featuring round ports; and the chin section now retains only its perforated grille.",
          fr: "Entre la phase de concept et le modèle 3D, l'apparence du casque a évolué : la fente est devenue une visière ambre enveloppante, la rangée de LED a laissé place à deux capteurs cyan, les câbles ont disparu au profit d'une coque lisse percée de ports ronds, et la mentonnière ne garde plus que sa grille perforée." },
        images: [
          { src: "bd-wire-lookdev.webp", size: "2560x1440", alt: { en: "Wireframe of the helmet on the lookdev set", fr: "Maillage du casque sur le plateau de lookdev" } },
        ] },
      { title: "UVs", text: { en: "UV layout checked with a test pattern.", fr: "Dépliage UV vérifié avec une mire de test." },
        images: [
          { src: "bd-uv-lookdev.webp", size: "2560x1440", alt: { en: "Helmet covered with a coloured UV test pattern", fr: "Casque recouvert d'une mire UV colorée" } },
        ] },
      { title: "Textures", text: { en: "Four materials: the main mesh shell, the secondary surfaces, cables & caps, and the amber glass of the visor.", fr: "Quatre matériaux : la coque principale maillée, les surfaces secondaires, les câbles et embouts, et le verre ambre de la visière." },
        images: [
          { src: "bd-mat-main.webp",      size: "900x900", alt: { en: "Material ball of the main shell, black with a hexagonal mesh", fr: "Sphère de matériau de la coque, noir à maille hexagonale" }, half: true, caption: "Main" },
          { src: "bd-mat-secondary.webp", size: "900x900", alt: { en: "Material ball of the secondary surfaces, satin black", fr: "Sphère de matériau des surfaces secondaires, noir satiné" }, half: true, caption: "Secondary" },
          { src: "bd-mat-cables.webp",    size: "900x900", alt: { en: "Material ball of the cables and caps, matte black", fr: "Sphère de matériau des câbles et embouts, noir mat" }, half: true, caption: "Cables / Caps" },
          { src: "bd-mat-glass.webp",     size: "900x900", alt: { en: "Material ball of the visor, amber glass", fr: "Sphère de matériau de la visière, verre ambre" }, half: true, caption: "Glass" },
        ] },
      { title: "Visor", text: { en: "With visor on the left, without on the right.", fr: "Avec visière à gauche, sans visière à droite." },
        compare: { before: "render-no-visor.webp", after: "render-visor.webp", size: "2560x1440" } },
    ],
  },

  /* ==================================================================
     MODÈLE VIDE À COPIER
     Il est désactivé car il se trouve à l'intérieur de ce commentaire.
     Copie de la ligne "{" jusqu'à la ligne "}," (incluses), puis colle
     au-dessus de ce cadre, juste après le projet précédent.
     ==================================================================
  {
    slug: "mon-nouveau-projet",
    title: "Mon nouveau projet",
    category: "Character",
    year: 2026,
    date: "2026-03",                          // année-mois : le plus récent s'affiche en premier
    featured: false,
    context: "Personal project",
    role: "Character Artist",
    software: ["Maya", "ZBrush"],
    description: "Short description.",
    cover: "cover.webp",
    thumbnail: "thumb.webp",
    gallery: [
      { src: "01.webp", size: "1920x1080", caption: "" },
    ],
    videos: [
      // { url: "https://www.youtube.com/watch?v=XXXXXXXXXXX", caption: "Turntable" },
      // { url: "https://vimeo.com/123456789" },
    ],
    breakdown: [],
  },
     ================================================================== */

];
