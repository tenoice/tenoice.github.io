/* =====================================================================
   SITE.JS — tes textes, tes liens, ta showreel.
   ---------------------------------------------------------------------
   Règles simples :
   • Le texte est entre guillemets "comme ceci".
   • Chaque ligne se termine par une virgule.
   • Un texte peut être bilingue : { en: "Hello", fr: "Bonjour" }
     ou juste en anglais : "Hello" (le FR affichera alors l'anglais).
   • Les lignes qui commencent par // sont des commentaires (ignorées).
   ===================================================================== */

window.SITE = {

  /* ---------- Identité ---------- */
  name: "Lorenzo Brun Di Dia",   // chaque espace = un mot séparé dans le grand titre de l'accueil
  role: { en: "Character & Groom Artist", fr: "Character & Groom Artist" },
  status: { en: "Third-year student at ARTFX Montpellier", fr: "Étudiant en 3e année à ARTFX Montpellier" },
  tagline: {
    en: "I build believable characters, from the first sculpt to the last strand of hair.",
    fr: "Je crée des personnages crédibles, de la première sculpture à la dernière mèche de cheveux.",
  },
  // Phrase affichée en bas de chaque page, au-dessus de l'email
  availability: {
    en: "Available for internships during school holidays.",
    fr: "Disponible en stage pendant les vacances scolaires.",
  },
  location: "Montpellier, France",
  email: "brundidialorenzo@gmail.com",

  /* ---------- Accueil : vidéo muette derrière ton nom ----------
     poster = image affichée pendant le chargement */
  hero: { video: "assets/video/hero.mp4", poster: "assets/video/hero-poster.webp" },

  /* ---------- Icônes des logiciels (bas de l'accueil et bandeau des projets) (ordre = ordre d'affichage) ----------
     Icône : image carrée claire sur fond transparent (PNG), dans assets/images/tools/ */
  tools: [
    { name: "ZBrush",               icon: "assets/images/tools/zbrush.png" },
    { name: "Maya",                 icon: "assets/images/tools/maya.png" },
    { name: "Blender",              icon: "assets/images/tools/blender.png" },
    { name: "Nuke",                 icon: "assets/images/tools/nuke.png" },
    { name: "Substance 3D Painter", icon: "assets/images/tools/substance-painter.png" },
    { name: "DaVinci Resolve",      icon: "assets/images/tools/davinci-resolve.png" },
    { name: "Yeti",                 icon: "assets/images/tools/yeti.png" },
    { name: "Arnold",               icon: "assets/images/tools/arnold.png" },
    { name: "Houdini",              icon: "assets/images/tools/houdini.svg" },
    { name: "Karma",                icon: "assets/images/tools/karma.png" },
    { name: "V-Ray",                icon: "assets/images/tools/vray.png" },
  ],

  /* ---------- Réseaux (ordre = ordre d'affichage) ---------- */
  socials: [
    { label: "ArtStation", url: "https://www.artstation.com/lorenzo_brun" },
    { label: "LinkedIn",   url: "https://www.linkedin.com/in/lorenzobrun/" },
    { label: "Instagram",  url: "https://www.instagram.com/lorenzo__bdd/" },
  ],

  /* ---------- Référencement (Google) ----------
     title = titre de l'onglet et du résultat Google (60 caractères environ)
     description = le texte sous le titre (155 caractères au plus)
     googleVerification = code donné par Google Search Console (méthode « Balise HTML »), facultatif */
  seo: {
    googleVerification: "zmgZwiyYMp3GRpPP-_NsjnnLdTEI8AYQ0MTmmCr-iGw",
    home: {
      title: { en: "Lorenzo Brun Di Dia, 3D Character & Groom Artist", fr: "Lorenzo Brun Di Dia, Character & Groom Artist 3D" },
      description: { en: "Portfolio of Lorenzo Brun Di Dia, character and groom artist studying at ARTFX Montpellier: 3D characters, creatures, hair and fur.", fr: "Portfolio de Lorenzo Brun Di Dia, character et groom artist, étudiant à ARTFX Montpellier : personnages 3D, créatures, cheveux et fourrure." },
    },
    work: {
      title: { en: "3D character, creature and groom projects, Lorenzo Brun Di Dia", fr: "Projets 3D : personnages, créatures et groom, Lorenzo Brun Di Dia" },
      description: { en: "Lioness, Sinraptor, Neytiri, N7-T1.2 helmet: 3D projects by Lorenzo Brun Di Dia, from sculpt to groom, lookdev and final render.", fr: "Lionne, Sinraptor, Neytiri, casque N7-T1.2 : les projets 3D de Lorenzo Brun Di Dia, du sculpt au groom, au lookdev et au rendu final." },
    },
    about: {
      title: { en: "About Lorenzo Brun Di Dia, character artist at ARTFX", fr: "À propos de Lorenzo Brun Di Dia, character artist à ARTFX" },
      description: { en: "Lorenzo Brun Di Dia is a third-year Character Design student at ARTFX Montpellier. Background, skills and software: ZBrush, Maya, Houdini, Yeti.", fr: "Lorenzo Brun Di Dia est étudiant en 3e année de Character Design à ARTFX Montpellier. Parcours, compétences et logiciels : ZBrush, Maya, Houdini, Yeti." },
    },
    contact: {
      title: { en: "Contact Lorenzo Brun Di Dia, 3D character and groom artist", fr: "Contacter Lorenzo Brun Di Dia, character et groom artist 3D" },
      description: { en: "Contact Lorenzo Brun Di Dia for an internship during school holidays or a 3D character, creature or groom project.", fr: "Contacter Lorenzo Brun Di Dia pour un stage pendant les vacances scolaires ou un projet de personnage, de créature ou de groom 3D." },
    },
    legal: { description: { en: "Legal notice and privacy policy of Lorenzo Brun Di Dia's portfolio.", fr: "Mentions légales et politique de confidentialité du portfolio de Lorenzo Brun Di Dia." } },
    terms: { description: { en: "Terms of use of Lorenzo Brun Di Dia's portfolio.", fr: "Conditions d'utilisation du portfolio de Lorenzo Brun Di Dia." } },
  },

  /* ---------- Langue ---------- */
  defaultLang: "auto",    // "auto" (langue du navigateur), "en" ou "fr"
  showLangSwitch: true,   // false pour cacher le bouton EN / FR

  /* ---------- Showreel / modèle 3D (page d'accueil) ----------
     type: "video"  → une vidéo en boucle (fichier .mp4 OU lien YouTube / Vimeo)
     type: "model"  → un modèle 3D .glb que l'on peut tourner à la souris
     type: "none"   → la section est masquée
     Si le fichier n'existe pas encore, un placeholder s'affiche. */
  showreel: {
    type: "video",
    video: "assets/video/showreel.mp4",
    poster: "assets/video/showreel-poster.webp",   // image affichée avant la lecture (optionnel)
    model: "assets/models/character.glb",
    label: { en: "Demoreel 2026", fr: "Demoreel 2026" },
    page: "demoreel-2026",                   // slug du projet ouvert par le bouton sous la vidéo ("" = pas de bouton)
  },

  /* ---------- Page d'accueil ---------- */
  featuredLimit: 6,       // nombre max de projets sur l'accueil

  /* ---------- Page About ---------- */
  about: {
    portrait: "assets/images/about/portrait.webp",   // ta photo (format portrait 4:5)
    bio: {
      en: "I'm a third-year Character Design student at ARTFX in Montpellier. I sculpt characters and creatures, then I groom them: hair, fur, and the way it all moves.\n\nI have always loved drawing fantastic animals. I discovered 3D first and got interested in FX. When I found out I had a feel for sculpting, I moved to character design, and grooming let me combine the two: sculpting on one side, simulation on the other.",
      fr: "Je suis étudiant en 3e année de Character Design à ARTFX Montpellier. Je sculpte des personnages et des créatures, puis je m'occupe de leur groom : cheveux, fourrure, et la façon dont tout cela bouge.\n\nJ'ai toujours aimé dessiner des animaux fantastiques. J'ai d'abord découvert la 3D et je me suis intéressé aux FX. Quand je me suis découvert une facilité pour la sculpture, je suis passé au character design. Le groom m'a permis de réunir les deux : la sculpture d'un côté, la simulation de l'autre.",
    },
    education: [
      {
        years: { en: "Since 2024", fr: "Depuis 2024" },
        school: "ARTFX Montpellier",
        title: { en: "Character Design (3D), third year", fr: "Character Design (3D), 3e année" },
      },
    ],
    skills: {
      en: ["Character modeling & sculpting", "Grooming: hair, fur, facial hair", "Texturing & lookdev", "Retopology & UVs", "Lighting & rendering", "Full 3D pipeline"],
      fr: ["Modélisation & sculpture de personnages", "Groom : cheveux, fourrure, pilosité", "Texturing & lookdev", "Retopologie & UVs", "Éclairage & rendu", "Pipeline 3D complet"],
    },
    software: ["Maya", "ZBrush", "Substance 3D Painter", "Yeti", "Houdini", "Blender", "Arnold", "Karma", "V-Ray", "Nuke", "DaVinci Resolve"],
    languages: { en: "French (native), English (professional)", fr: "Français (natif), anglais (professionnel)" },
    cv: "",                                  // "" = pas de bouton CV. Pour l'afficher : "assets/cv/Lorenzo-Brun-Di-Dia-CV.pdf"
  },

  /* ---------- Page Contact ----------
     Formulaire optionnel : crée un compte gratuit sur formspree.io,
     crée un formulaire et colle ici son identifiant (ex. "xyzabcd").
     Laisse "" pour n'afficher que l'email. */
  contact: {
    formspreeId: "",
    intro: {
      en: "I'm looking for internships during school holidays. To talk characters, grooms or creatures, or just to say hello, write to me.",
      fr: "Je cherche des stages pendant les vacances scolaires. Pour parler personnages, groom ou créatures, ou simplement dire bonjour, écrivez-moi.",
    },
  },

  /* ---------- Textes de l'interface (menus, boutons…) ---------- */
  ui: {
    en: {
      reel_play: "Play with sound", team: "Team", challenges: "Challenges", references: "References", model: "3D model", new_tab: "new tab",
      nav_work: "Work", nav_about: "About", nav_contact: "Contact", menu: "Menu", close: "Close",
      skip: "Skip to content", portfolio: "Portfolio",
      selected_work: "Selected Work", all_projects: "All projects", view_project: "View project",
      work_title: "Work", filter_all: "All", filter_label: "Filter projects by category",
      overview: "Overview", drag_rotate: "Drag to rotate",
      year: "Year", role: "Role", software: "Software", context: "Context", category: "Category",
      gallery: "Gallery", videos: "Video", breakdown: "Making of",
      prev: "Previous project", next: "Next project", back_to_work: "Back to all projects",
      not_found: "This project doesn't exist (yet).",
      about_title: "About", education: "Education", skills: "Skills", languages: "Languages",
      download_cv: "Download CV (PDF)",
      contact_title: "Contact", email: "Email", elsewhere: "Elsewhere", copy: "Copy address", copied: "Copied",
      form_title: "Or send a message", form_name: "Name", form_email: "Your email", form_message: "Message",
      form_send: "Send message", form_sending: "Sending…", form_ok: "Thanks, your message has been sent.",
      form_error: "Something went wrong. Please email me directly.",
      placeholder: "Your render here", placeholder_video: "Your video here", placeholder_portrait: "Your portrait here",
      showreel_soon: "Showreel coming soon", model_soon: "3D model coming soon",
      pause: "Pause", play: "Play", sound_on: "Sound on", sound_off: "Sound off", enter: "Enter", enter_text: "Welcome to my portfolio.", theme_light: "Light version", theme_dark: "Dark version",
      reel_page: "See what is in the demoreel, shot by shot",
      embed_play: "Play video", embed_note: "Playing loads the video from {provider}, which may collect data about you.",
      form_privacy: "Your name, email and message are sent through Formspree (formspree.io) and used only to reply to you —",
      compare_before: "Before", compare_after: "After", compare_label: "Before / after comparison",
      open_image: "Open image fullscreen", back_top: "Back to top", rights: "All rights reserved",
      lang_label: "Language", page_404: "This page wandered off.", home: "Back home",
      legal_nav: "Legal", legal_link: "Legal notice & privacy", terms_link: "Terms of use", updated: "Last updated",
    },
    fr: {
      reel_play: "Lire avec le son", team: "Équipe", challenges: "Difficultés", references: "Références", model: "Modèle 3D", new_tab: "nouvel onglet",
      nav_work: "Projets", nav_about: "À propos", nav_contact: "Contact", menu: "Menu", close: "Fermer",
      skip: "Aller au contenu", portfolio: "Portfolio",
      selected_work: "Projets choisis", all_projects: "Tous les projets", view_project: "Voir le projet",
      work_title: "Projets", filter_all: "Tous", filter_label: "Filtrer les projets par catégorie",
      overview: "Aperçu", drag_rotate: "Glisse pour tourner",
      year: "Année", role: "Rôle", software: "Logiciels", context: "Contexte", category: "Catégorie",
      gallery: "Galerie", videos: "Vidéo", breakdown: "Fabrication",
      prev: "Projet précédent", next: "Projet suivant", back_to_work: "Retour aux projets",
      not_found: "Ce projet n'existe pas (encore).",
      about_title: "À propos", education: "Formation", skills: "Compétences", languages: "Langues",
      download_cv: "Télécharger mon CV (PDF)",
      contact_title: "Contact", email: "Email", elsewhere: "Ailleurs", copy: "Copier l'adresse", copied: "Copié",
      form_title: "Ou envoie un message", form_name: "Nom", form_email: "Ton email", form_message: "Message",
      form_send: "Envoyer", form_sending: "Envoi…", form_ok: "Merci, votre message a bien été envoyé.",
      form_error: "Une erreur est survenue. Écris-moi directement par email.",
      placeholder: "Ton rendu ici", placeholder_video: "Ta vidéo ici", placeholder_portrait: "Ta photo ici",
      showreel_soon: "Showreel bientôt disponible", model_soon: "Modèle 3D bientôt disponible",
      pause: "Pause", play: "Lecture", sound_on: "Activer le son", sound_off: "Couper le son", enter: "Entrer", enter_text: "Bienvenue dans mon portfolio.", theme_light: "Version claire", theme_dark: "Version sombre",
      reel_page: "Voir le détail de la demoreel",
      embed_play: "Lire la vidéo", embed_note: "La lecture charge la vidéo depuis {provider}, qui peut collecter des données vous concernant.",
      form_privacy: "Tes nom, email et message sont transmis via Formspree (formspree.io) et servent uniquement à te répondre —",
      compare_before: "Avant", compare_after: "Après", compare_label: "Comparaison avant / après",
      open_image: "Ouvrir l'image en plein écran", back_top: "Haut de page", rights: "Tous droits réservés",
      lang_label: "Langue", page_404: "Cette page s'est égarée.", home: "Retour à l'accueil",
      legal_nav: "Informations légales", legal_link: "Mentions légales & confidentialité", terms_link: "Conditions d'utilisation", updated: "Dernière mise à jour",
    },
  },
};
