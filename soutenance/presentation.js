const pptxgen = require("/tmp/pptxgen/node_modules/pptxgenjs");
const path = require("path");

const img = (name) => path.join(__dirname, "images", name);
const feedlyCapture = (name) => path.join(__dirname, "feedly-captures", name);

const C = {
  bg: "F4EFE6",
  ink: "1C1915",
  soft: "3F3933",
  muted: "6E675F",
  teal: "0F6E62",
  tealDeep: "0C574E",
  card: "FFFCF8",
  line: "E4D9CB",
  chip: "E7F3F0",
  white: "FFFFFF",
};

const FONT = "Georgia";
const SANS = "Arial";
const W = 13.333;
const H = 7.5;

const pres = new pptxgen();
pres.defineLayout({ name: "WIDE", width: W, height: H });
pres.layout = "WIDE";
pres.title = "Menu Maker by Qwenta — Soutenance";
pres.author = "Jérémy Roussel";
pres.subject = "Préparation du développement — spécifications techniques et organisation";

function bg(slide) {
  slide.background = { color: C.bg };
}

function footer(slide, n) {
  slide.addText("Menu Maker by Qwenta", {
    x: 0.55, y: 7.08, w: 6, h: 0.28,
    fontFace: SANS, fontSize: 11, color: C.muted, margin: 0, valign: "middle",
  });
  slide.addText(String(n).padStart(2, "0"), {
    x: W - 1.15, y: 7.08, w: 0.6, h: 0.28,
    fontFace: FONT, fontSize: 12, italic: true, color: C.muted,
    align: "right", margin: 0, valign: "middle",
  });
}

function titleBlock(slide, eyebrow, title) {
  slide.addText(eyebrow, {
    x: 0.55, y: 0.32, w: 10, h: 0.28,
    fontFace: SANS, fontSize: 12, color: C.teal, margin: 0,
    charSpacing: 1.4,
  });
  slide.addText(title, {
    x: 0.55, y: 0.58, w: 12, h: 0.52,
    fontFace: FONT, fontSize: 32, color: C.ink, margin: 0,
  });
}

// ── 1. Titre ────────────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  bg(s);
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 0.18, h: H, fill: { color: C.teal },
  });
  s.addText("OPENCLASSROOMS   ·   PROJET 9", {
    x: 0.75, y: 1.45, w: 8, h: 0.32,
    fontFace: SANS, fontSize: 13, color: C.teal, margin: 0, charSpacing: 1.6,
  });
  s.addText("Menu Maker", {
    x: 0.75, y: 1.9, w: 8, h: 0.9,
    fontFace: FONT, fontSize: 60, color: C.ink, margin: 0,
  });
  s.addText("by Qwenta", {
    x: 0.75, y: 2.78, w: 8, h: 0.7,
    fontFace: FONT, fontSize: 40, italic: true, color: C.teal, margin: 0,
  });
  s.addText("Jérémy Roussel", {
    x: 0.75, y: 4.05, w: 7, h: 0.4,
    fontFace: SANS, fontSize: 20, color: C.ink, margin: 0,
  });
  s.addText("Décembre 2026", {
    x: 0.75, y: 4.48, w: 7, h: 0.32,
    fontFace: SANS, fontSize: 16, color: C.muted, margin: 0,
  });

  const cards = [
    ["01", "Spécifications techniques"],
    ["02", "Organisation du travail"],
    ["03", "Veille technologique"],
  ];
  cards.forEach((item, i) => {
    const y = 1.55 + i * 1.35;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: 9.15, y, w: 3.55, h: 1.15,
      fill: { color: C.card },
      line: { color: C.line, width: 1 },
      rectRadius: 0.08,
    });
    s.addText(item[0], {
      x: 9.35, y: y + 0.16, w: 3.15, h: 0.32,
      fontFace: FONT, fontSize: 14, italic: true, color: C.teal, margin: 0,
    });
    s.addText(item[1], {
      x: 9.35, y: y + 0.48, w: 3.15, h: 0.46,
      fontFace: SANS, fontSize: 15, color: C.ink, margin: 0,
    });
  });

  s.addNotes(
    "Bonjour. Je m’appelle Jérémy Roussel.\n\n" +
      "Je présente la préparation du projet Menu Maker by Qwenta, dans le cadre du projet 9 OpenClassrooms.\n\n" +
      "Qwenta veut une application pour que les restaurateurs créent leurs menus. " +
      "Mon rôle n’est pas de développer l’application. Je prépare ce développement : " +
      "les spécifications techniques, l’organisation du travail, et la veille qui justifie les choix.\n\n" +
      "La date affichée est décembre 2026. La remplacer par le jour exact de la soutenance si besoin."
  );
}

// ── 2. Sommaire ─────────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  bg(s);
  titleBlock(s, "SOMMAIRE", "Le fil de la présentation");
  const items = [
    { label: "Contexte du projet", slide: 3 },
    { label: "Aperçu de la maquette", slide: 4 },
    { label: "Sprints et estimations", slide: 8 },
    { label: "Tableau Kanban", slide: 9 },
    { label: "Spécifications techniques", slide: 10 },
    { label: "Veille technologique", slide: 11 },
    { label: "Conclusion", slide: 12 },
    { label: "Questions", slide: 13 },
  ];
  items.forEach((item, i) => {
    const col = i < 4 ? 0 : 1;
    const row = i % 4;
    const x = 0.55 + col * 6.35;
    const y = 1.55 + row * 1.25;
    const hyperlink = {
      slide: item.slide,
      tooltip: `Aller à la diapositive « ${item.label} »`,
    };
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y, w: 6.0, h: 1.05,
      fill: { color: C.card },
      line: { color: C.line, width: 1 },
      rectRadius: 0.08,
    });
    s.addText(String(i + 1).padStart(2, "0"), {
      x: x + 0.22, y: y + 0.26, w: 0.8, h: 0.52,
      fontFace: FONT, fontSize: 22, italic: true, color: C.teal, margin: 0, valign: "middle",
      hyperlink,
    });
    s.addText(item.label, {
      x: x + 1.15, y: y + 0.26, w: 4.5, h: 0.52,
      fontFace: SANS, fontSize: 20, color: C.ink, margin: 0, valign: "middle",
      hyperlink,
    });
  });
  footer(s, 2);
  s.addNotes(
    "Je garde le plan du modèle de soutenance.\n\n" +
      "D’abord le besoin de Qwenta et mon rôle. Ensuite la maquette, pour montrer ce que le restaurateur pourra faire. " +
      "Puis la méthode : Agile, sprints de deux semaines et Kanban. Je détaille le premier sprint, puis la prévision des sept sprints et leur durée totale. " +
      "Je m’arrête ensuite sur le tableau. " +
      "Après, les choix techniques, avec un exemple simple : pourquoi PostgreSQL. " +
      "Puis la veille, sur Vue 3 et Cloudinary. Je conclus et j’ouvre les questions."
  );
}

// ── 3. Contexte ─────────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  bg(s);
  titleBlock(s, "01   ·   CONTEXTE", "Contexte du projet");
  const cards = [
    ["Le client", "Qwenta veut une application pour créer des menus de restaurants."],
    ["L’objectif", "Permettre aux restaurateurs de créer, personnaliser et publier leurs menus facilement."],
    ["Mon rôle", "Préparer le développement : les spécifications techniques et l’organisation du travail."],
  ];
  cards.forEach((card, i) => {
    const y = 1.5 + i * 1.7;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: 0.55, y, w: 12.23, h: 1.52,
      fill: { color: C.card },
      line: { color: C.line, width: 1 },
      rectRadius: 0.08,
    });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: 0.8, y: y + 0.4, w: 0.72, h: 0.72,
      fill: { color: C.chip },
      rectRadius: 0.08,
    });
    s.addText(String(i + 1), {
      x: 0.8, y: y + 0.4, w: 0.72, h: 0.72,
      fontFace: FONT, fontSize: 22, color: C.teal, align: "center", valign: "middle", margin: 0,
    });
    s.addText(card[0], {
      x: 1.8, y: y + 0.28, w: 10.5, h: 0.4,
      fontFace: FONT, fontSize: 20, color: C.ink, margin: 0,
    });
    s.addText(card[1], {
      x: 1.8, y: y + 0.74, w: 10.5, h: 0.5,
      fontFace: SANS, fontSize: 16, color: C.soft, margin: 0,
    });
  });
  footer(s, 3);
  s.addNotes(
    "Qwenta est le client. Le produit s’appelle Menu Maker. " +
      "Un restaurateur doit pouvoir composer un menu sans savoir faire de la mise en page.\n\n" +
      "Concrètement, il crée un menu, ajoute des catégories et des plats, choisit une typographie et une couleur, " +
      "voit le résultat tout de suite, puis peut le retrouver, le télécharger ou le diffuser.\n\n" +
      "Mon livrable, c’est la préparation. L’application n’est pas encore développée. " +
      "J’ai traduit le besoin en spécifications techniques, et j’ai découpé le travail pour qu’une équipe puisse le réaliser."
  );
}

// ── 4. Maquette ─────────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  bg(s);
  titleBlock(s, "02   ·   MAQUETTE", "Aperçu de la maquette");
  s.addText(
    [
      {
        text: "Ouvrir la maquette interactive →",
        options: {
          hyperlink: {
            url: "https://www.figma.com/proto/Q6NEUPqwz1U3HFaCaVoF7N/Maquette-desktop---Menu-Maker-by-Qwenta?node-id=0-6&t=hkmB7hRqHDkALztg-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=0%3A658",
          },
          fontFace: SANS,
          fontSize: 13,
          color: C.teal,
          underline: { color: C.teal },
        },
      },
    ],
    { x: 0.55, y: 1.12, w: 12.2, h: 0.24, align: "center", margin: 0 }
  );

  // Landing 394×540. Creation 431×322. Bottom-aligned, pair centered.
  const landH = 4.4;
  const landW = landH * (394 / 540);
  const creH = 4.05;
  const creW = creH * (431 / 322);
  const gap = 0.32;
  const pairW = landW + gap + creW;
  const landX = (W - pairW) / 2;
  const bottom = 5.78;
  const landY = bottom - landH;
  const creX = landX + landW + gap;
  const creY = bottom - creH;
  s.addImage({
    path: img("landing.png"),
    x: landX, y: landY, w: landW, h: landH,
    altText: "Page d'accueil de la maquette Menu Maker by Qwenta",
  });
  s.addImage({
    path: img("creation.png"),
    x: creX, y: creY, w: creW, h: creH,
    altText: "Écran de création de menu de la maquette, avec aperçu du menu",
  });
  s.addText("Page d’accueil", {
    x: landX, y: bottom + 0.06, w: landW, h: 0.26,
    fontFace: SANS, fontSize: 13, color: C.muted, align: "center", margin: 0,
  });
  s.addText("Création du menu", {
    x: creX, y: bottom + 0.06, w: creW, h: 0.26,
    fontFace: SANS, fontSize: 13, color: C.muted, align: "center", margin: 0,
  });

  const points = ["Créer un menu", "Ajouter des plats", "Personnaliser", "Publier"];
  const chipW = 2.85;
  const chipGap = 0.18;
  const chipStart = 0.55;
  const chipY = 6.28;
  points.forEach((label, i) => {
    const x = chipStart + i * (chipW + chipGap);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: chipY, w: chipW, h: 0.46,
      fill: { color: C.chip },
      rectRadius: 0.08,
    });
    s.addText(label, {
      x, y: chipY, w: chipW, h: 0.46,
      fontFace: SANS, fontSize: 14, color: C.tealDeep, align: "center", valign: "middle", margin: 0,
    });
  });
  footer(s, 4);
  s.addNotes(
    "À gauche, la page d’accueil. Le visiteur comprend tout de suite à quoi sert Menu Maker : " +
      "réaliser et diffuser son menu. La page explique aussi la personnalisation et les trois étapes.\n\n" +
      "À droite, la création. Le restaurateur est guidé : ajouter des plats, choisir une typographie et une couleur, " +
      "puis exporter et diffuser. L’aperçu du menu se met à jour à côté du formulaire.\n\n" +
      "Les pastilles de couleur sur la page d’accueil sont des curseurs d’autres personnes présentes dans le fichier Figma au moment de la capture. " +
      "Si je veux une capture nette pour le jour J, je peux la remplacer par un export Figma.\n\n" +
      "Maquette : https://www.figma.com/proto/Q6NEUPqwz1U3HFaCaVoF7N/Maquette-desktop---Menu-Maker-by-Qwenta?node-id=0-6&t=hkmB7hRqHDkALztg-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=0%3A658"
  );
}

// ── 5. Méthodologie ─────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  bg(s);
  titleBlock(s, "03   ·   MÉTHODE", "Méthodologie");
  s.addText("Approche Agile : un tableau Kanban et une prévision de sept sprints de deux semaines.", {
    x: 0.55, y: 1.28, w: 12, h: 0.4,
    fontFace: SANS, fontSize: 18, color: C.soft, margin: 0,
  });
  const cards = [
    ["01", "Avancer progressivement", "Le travail est découpé en tâches courtes. Chaque sprint vise un résultat vérifiable."],
    ["02", "Estimer puis ajuster", "149 points initiaux, répartis en sept sprints. La capacité sera recalibrée après le premier sprint réel."],
    ["03", "Rester flexible", "Les sept sprints sont étiquetés dans Trello comme prévision, à confirmer avec le PO."],
  ];
  cards.forEach((card, i) => {
    const x = 0.55 + i * 4.15;
    const y = 2.28;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y, w: 3.95, h: 3.55,
      fill: { color: C.card },
      line: { color: C.line, width: 1 },
      rectRadius: 0.1,
    });
    s.addText(card[0], {
      x: x + 0.32, y: y + 0.32, w: 3.3, h: 0.5,
      fontFace: FONT, fontSize: 28, italic: true, color: C.teal, margin: 0,
    });
    s.addText(card[1], {
      x: x + 0.32, y: y + 1.0, w: 3.3, h: 0.7,
      fontFace: FONT, fontSize: 22, color: C.ink, margin: 0,
    });
    s.addText(card[2], {
      x: x + 0.32, y: y + 1.8, w: 3.3, h: 1.4,
      fontFace: SANS, fontSize: 16, color: C.soft, margin: 0,
    });
  });
  footer(s, 5);
  s.addNotes(
    "J’ai organisé la préparation en Agile, avec des sprints de deux semaines comme hypothèse de planification, plutôt qu’un planning figé.\n\n" +
      "Le Kanban sert à voir l’état de chaque tâche. Le total de 149 points est une estimation initiale, pas une vélocité mesurée. " +
      "La capacité devra être recalibrée après le premier sprint réellement réalisé.\n\n" +
      "Les étiquettes Sprint 1 à 7 sont maintenant dans Trello selon cette proposition. Elles décrivent une prévision, pas des sprints déjà réalisés; le périmètre reste à confirmer avec le PO."
  );
}

// ── 6. Sprint 1 ─────────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  bg(s);
  titleBlock(s, "03   ·   SPRINT", "Sprint 1 — un premier parcours testable");

  const facts = [
    ["Objectif", "Demander un lien e-mail pour se connecter ou créer un compte."],
    ["Durée", "Deux semaines. Prévision : le sprint n’a pas été réalisé."],
    ["Périmètre", "Sept cartes, 24 points. K07 relie les briques."],
  ];
  facts.forEach((fact, i) => {
    const x = 0.55 + i * 4.15;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: 1.28, w: 3.95, h: 1.22,
      fill: { color: C.chip },
      rectRadius: 0.08,
    });
    s.addText(fact[0].toUpperCase(), {
      x: x + 0.22, y: 1.4, w: 3.5, h: 0.24,
      fontFace: SANS, fontSize: 12, color: C.teal, margin: 0, charSpacing: 0.8,
    });
    s.addText(fact[1], {
      x: x + 0.22, y: 1.68, w: 3.5, h: 0.66,
      fontFace: SANS, fontSize: 15, color: C.ink, margin: 0,
    });
  });

  const groups = [
    {
      title: "1. Socle technique",
      tasks: ["K01 · Vue 3 et Vite", "K02 · API Express"],
    },
    {
      title: "2. Données",
      tasks: ["K03 · Connexion PostgreSQL", "K04 · Modèle des données"],
    },
    {
      title: "3. Parcours e-mail",
      tasks: [
        "K05 · Formulaire de connexion",
        "K06 · Authentification par e-mail",
        "K07 · Relier formulaire et API",
      ],
    },
  ];
  groups.forEach((group, i) => {
    const x = 0.55 + i * 4.15;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: 2.7, w: 3.95, h: 2.05,
      fill: { color: C.card },
      line: { color: C.line, width: 1 },
      rectRadius: 0.1,
    });
    s.addText(group.title, {
      x: x + 0.24, y: 2.86, w: 3.48, h: 0.4,
      fontFace: FONT, fontSize: 18, color: C.ink, margin: 0,
    });
    group.tasks.forEach((task, taskIndex) => {
      s.addText(task, {
        x: x + 0.24, y: 3.38 + taskIndex * 0.42, w: 3.48, h: 0.4,
        fontFace: SANS, fontSize: 14, color: C.soft, margin: 0,
      });
    });
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 0.55, y: 4.98, w: 12.23, h: 0.72,
    fill: { color: C.chip },
    rectRadius: 0.08,
  });
  s.addText("K07 relie formulaire et API : le restaurateur peut demander son lien d’accès ou de création de compte. C’est un premier parcours testable.", {
    x: 0.8, y: 4.98, w: 11.75, h: 0.72,
    fontFace: SANS, fontSize: 15, color: C.tealDeep, margin: 0, valign: "middle",
  });
  s.addText("Voir le scénario de test prévu →", {
    x: 0.55, y: 5.92, w: 3.8, h: 0.36,
    fontFace: SANS, fontSize: 12, bold: true, color: C.teal,
    margin: 0,
    hyperlink: { slide: 21, tooltip: "Ouvrir le scénario de test du premier parcours" },
  });
  footer(s, 6);
  s.addNotes(
    "Lire les trois pastilles, puis les trois groupes de cartes.\n\n" +
      "« Le Sprint 1 vise un premier parcours testable : un restaurateur peut demander par e-mail le lien pour accéder à son compte ou en créer un. " +
      "La durée prévue est de deux semaines. Sept tâches sont retenues, estimées à 24 points. " +
      "K01 à K04 posent le socle technique et les données. K05 crée le formulaire, K06 implémente l’authentification par e-mail côté API, et K07 relie le formulaire à cette API. " +
      "K07 transforme donc les briques précédentes en un parcours visible et testable : saisie de l’adresse, demande du lien, puis retour de confirmation ou d’erreur. " +
      "C’est une prévision : ce sprint n’a pas encore été réalisé. Les points mesurent un effort, pas des jours de travail. »\n\n" +
      "Le lien ouvre une annexe qui décrit comment ce parcours pourrait être vérifié une fois développé."
  );
}

// ── 7. Déroulement du sprint ────────────────────────────────────────────────
{
  const s = pres.addSlide();
  bg(s);
  titleBlock(s, "03   ·   SPRINT", "Déroulement et rôles");
  const days = [
    ["Au début", "Sprint Planning", "Choisir les sept tâches et fixer l’objectif des deux semaines."],
    ["Chaque jour", "Daily Scrum", "15 minutes : ce qui avance, la prochaine étape, les blocages."],
    ["À la fin", "Sprint Review", "Présenter le résultat et recueillir les retours du Product Owner."],
    ["Juste après", "Sprint Retrospective", "Choisir une amélioration pour le sprint suivant."],
  ];
  days.forEach((day, i) => {
    const x = 0.55 + i * 3.095;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: 1.32, w: 2.945, h: 2.72,
      fill: { color: C.card },
      line: { color: C.line, width: 1 },
      rectRadius: 0.1,
    });
    s.addText(day[0].toUpperCase(), {
      x: x + 0.16, y: 1.48, w: 2.62, h: 0.26,
      fontFace: SANS, fontSize: 11, color: C.teal, margin: 0, charSpacing: 0.5,
    });
    s.addText(day[1], {
      x: x + 0.16, y: 1.82, w: 2.62, h: 0.78,
      fontFace: FONT, fontSize: 18, color: C.ink, margin: 0,
    });
    s.addText(day[2], {
      x: x + 0.16, y: 2.68, w: 2.62, h: 1.15,
      fontFace: SANS, fontSize: 14, color: C.soft, margin: 0,
    });
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 0.55, y: 4.26, w: 12.23, h: 1.95,
    fill: { color: C.chip },
    rectRadius: 0.08,
  });
  const roles = [
    {
      title: "PRODUCT OWNER",
      x: 0.82,
      w: 3.55,
      description: "Clarifie la vision et ordonne le Product Backlog pour maximiser la valeur du produit.",
    },
    {
      title: "DÉVELOPPEURS",
      x: 4.78,
      w: 3.55,
      description: "Planifient le travail du sprint et créent un incrément conforme à la Definition of Done.",
    },
    {
      title: "SCRUM MASTER",
      x: 8.74,
      w: 3.55,
      description: "Aide l’équipe à appliquer Scrum, facilite les événements et soutient son efficacité.",
    },
  ];
  roles.forEach((role) => {
    s.addText(role.title, {
      x: role.x, y: 4.48, w: role.w, h: 0.28,
      fontFace: SANS, fontSize: 12, color: C.teal, margin: 0, charSpacing: 0.7,
    });
    s.addText(role.description, {
      x: role.x, y: 4.94, w: role.w, h: 1.08,
      fontFace: SANS, fontSize: 14, color: C.soft, margin: 0,
    });
  });
  footer(s, 7);
  s.addNotes(
    "Lire les quatre cartes de gauche à droite, puis les deux rôles.\n\n" +
      "« Au début, le Sprint Planning choisit les sept tâches et fixe l’objectif. " +
      "Chaque jour, le Daily Scrum dure 15 minutes. " +
      "À la fin, la Sprint Review présente le résultat et recueille les retours. " +
      "Juste après, la Sprint Retrospective choisit une amélioration pour le sprint suivant. »\n\n" +
      "Le Product Owner clarifie la vision, ordonne le Product Backlog et cherche à maximiser la valeur. Les développeurs planifient le travail du sprint et créent un incrément conforme à la Definition of Done. Le Scrum Master aide l’équipe à appliquer Scrum, facilite les événements et soutient son efficacité.\n\n" +
      "Ce déroulement est prévu, pas déjà vécu. Le Kanban suit tout le projet. Le sprint correspond aux deux semaines."
  );
}

// ── Prévision des sprints ────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  bg(s);
  titleBlock(s, "03   ·   SPRINTS", "Prévision des sprints");

  const columns = [
    { label: "Sprint", width: 1.25 },
    { label: "Périmètre prévisionnel", width: 8.1 },
    { label: "Points", width: 1.2 },
    { label: "Durée estimée", width: 1.68 },
  ];
  const rows = [
    ["Sprint 1", "K01-K07 · Socle et connexion par e-mail", "24", "2 semaines"],
    ["Sprint 2", "K08-K15 · Premier menu et plats", "30", "2 semaines"],
    ["Sprint 3", "K16-K20 · Aperçu et personnalisation", "17", "2 semaines"],
    ["Sprint 4", "K21-K27 · Gestion des menus", "24", "2 semaines"],
    ["Sprint 5", "K28-K35 · Export et diffusion", "23", "2 semaines"],
    ["Sprint 6", "K36-K39 · Compte restaurateur", "13", "2 semaines"],
    ["Sprint 7", "K40-K43 · Espace restaurant et identité", "18", "2 semaines"],
  ];
  const tableX = 0.55;
  const tableY = 1.38;
  const headerH = 0.42;
  const rowH = 0.49;
  const tableW = columns.reduce((total, column) => total + column.width, 0);

  s.addShape(pres.shapes.RECTANGLE, {
    x: tableX, y: tableY, w: tableW, h: headerH,
    fill: { color: C.teal },
    line: { color: C.teal, width: 1 },
  });
  let columnX = tableX;
  columns.forEach((column) => {
    s.addText(column.label, {
      x: columnX + 0.12, y: tableY + 0.07, w: column.width - 0.24, h: 0.26,
      fontFace: SANS, fontSize: 12, bold: true, color: C.white, margin: 0,
      valign: "middle",
    });
    columnX += column.width;
  });

  rows.forEach((row, rowIndex) => {
    const y = tableY + headerH + rowIndex * rowH;
    s.addShape(pres.shapes.RECTANGLE, {
      x: tableX, y, w: tableW, h: rowH - 0.035,
      fill: { color: rowIndex % 2 === 0 ? C.card : C.white },
      line: { color: C.line, width: 0.7 },
    });
    let x = tableX;
    row.forEach((value, columnIndex) => {
      const column = columns[columnIndex];
      s.addText(value, {
        x: x + 0.12, y: y + 0.08, w: column.width - 0.24, h: 0.28,
        fontFace: SANS, fontSize: columnIndex === 1 ? 12 : 11.5,
        bold: columnIndex === 0, color: columnIndex === 0 ? C.tealDeep : C.ink,
        margin: 0, valign: "middle",
      });
      x += column.width;
    });
  });

  s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 0.55, y: 5.48, w: 12.23, h: 0.68,
    fill: { color: C.chip },
    rectRadius: 0.08,
  });
  s.addText("7 sprints × 2 semaines = 14 semaines (environ 70 jours ouvrés, hors congés) · 149 points estimés", {
    x: 0.78, y: 5.48, w: 11.75, h: 0.68,
    fontFace: FONT, fontSize: 18, color: C.tealDeep, margin: 0, valign: "middle",
  });
  s.addText("Prévision initiale : les sept sprints sont étiquetés dans Trello. S2-S7 restent à valider avec le PO; les estimations seront recalibrées après le premier sprint réel.", {
    x: 0.55, y: 6.32, w: 12.23, h: 0.5,
    fontFace: SANS, fontSize: 11, color: C.soft, margin: 0,
  });
  footer(s, 8);
  s.addNotes(
    "Les 43 cartes K01 à K43 totalisent 149 points : 104 points P1, 35 points P2 et 10 points P3.\n\n" +
      "Le tableau répartit les cartes dans l’ordre de leur dépendance et de leur périmètre. Chaque sprint est une timebox de deux semaines; la durée totale estimée est donc de 14 semaines, soit environ 70 jours ouvrés, hors congés, attente de validation et imprévus.\n\n" +
      "Les cartes K01 à K43 sont maintenant réparties entre les étiquettes Sprint 1 à 7 dans Trello, en conservant les priorités existantes. C’est une proposition de planification, pas des sprints déjà réalisés; le périmètre des sprints 2 à 7 reste à valider avec le PO.\n\n" +
      "Les points sont des estimations initiales, pas des jours de travail. Aucune vélocité d’équipe n’a encore été observée; les prévisions devront être recalibrées après le premier sprint réellement exécuté."
  );
}

// ── Tableau Kanban ──────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  bg(s);
  titleBlock(s, "04   ·   SUIVI", "Tableau Kanban");

  // 2200×1271. Keep a gap before the right panel and the slide edge.
  const kW = 7.95;
  const kH = kW * (1271 / 2200);
  s.addImage({
    path: img("kanban.jpg"),
    x: 0.48, y: 1.36, w: kW, h: kH,
    altText: "Tableau Trello public affichant 43 cartes avec les étiquettes de sprint et les colonnes de suivi",
  });

  const panelX = 8.85;
  s.addText("Quatre colonnes", {
    x: panelX, y: 1.36, w: 3.95, h: 0.34,
    fontFace: SANS, fontSize: 16, color: C.ink, margin: 0,
  });
  const cols = [
    ["À faire", "K01 à K43"],
    ["En cours", "le travail démarré"],
    ["À tester", "à vérifier avant de clore"],
    ["Terminé", "critères validés"],
  ];
  cols.forEach((col, i) => {
    const y = 1.82 + i * 0.72;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: panelX, y, w: 3.95, h: 0.62,
      fill: { color: C.card },
      line: { color: C.line, width: 1 },
      rectRadius: 0.06,
    });
    s.addText(col[0], {
      x: panelX + 0.16, y: y + 0.04, w: 3.7, h: 0.28,
      fontFace: SANS, fontSize: 13, color: C.ink, margin: 0,
    });
    s.addText(col[1], {
      x: panelX + 0.16, y: y + 0.3, w: 3.7, h: 0.24,
      fontFace: SANS, fontSize: 12, color: C.muted, margin: 0,
    });
  });
  s.addText("43 cartes réparties sur 7 sprints; les priorités sont conservées.", {
    x: panelX, y: 4.72, w: 3.95, h: 0.58,
    fontFace: SANS, fontSize: 14, color: C.soft, margin: 0,
  });
  s.addText(
    [
      {
        text: "Ouvrir le tableau Trello →",
        options: {
          hyperlink: {
            url: "https://trello.com/invite/b/6b0ea33862f2dc7d495f318a/ATTI5ee50175f0b41e01488367e35cf95ce1B4FC2E3C/projet-9-menu-maker-by-qwenta",
          },
          fontFace: SANS,
          fontSize: 13,
          color: C.teal,
        },
      },
    ],
    { x: panelX, y: 5.38, w: 3.95, h: 0.28, margin: 0 }
  );
  s.addText(
    [
      {
        text: "Consulter les user stories",
        options: {
          hyperlink: {
            url: "https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&source=copy_link",
          },
          fontFace: SANS,
          fontSize: 13,
          color: C.teal,
        },
      },
    ],
    { x: panelX, y: 5.72, w: 3.95, h: 0.28, margin: 0 }
  );
  footer(s, 9);
  s.addNotes(
    "Le tableau Trello : https://trello.com/invite/b/6b0ea33862f2dc7d495f318a/ATTI5ee50175f0b41e01488367e35cf95ce1B4FC2E3C/projet-9-menu-maker-by-qwenta\n" +
      "Les user stories : https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&source=copy_link\n\n" +
      "Quatre colonnes : À faire, En cours, À tester, Terminé. " +
      "Les 43 cartes vont de K01 à K43 : P1, puis P2, puis le branding P3. Elles sont dans À faire, parce que le développement n’a pas commencé. " +
      "Les cartes K01 à K43 ont maintenant une étiquette Sprint 1 à 7, sans modifier leur priorité ni leur état : elles restent toutes dans À faire car le développement n’a pas commencé. " +
      "À tester sert à vérifier la tâche avant de la considérer comme finie.\n\n" +
      "Chaque carte vient d’une user story. Elle décrit le comment, côté développeur. " +
      "On y trouve des critères d’acceptation, formulés en « étant donné, lorsque, alors », " +
      "une estimation en points de Fibonacci, et les sous-tâches.\n\n" +
      "Exemple : K01 initialise Vue 3, K04 définit les tables PostgreSQL, K16 téléverse la photo d’un plat vers Cloudinary."
  );
}

// ── Spécifications techniques ───────────────────────────────────────────────
{
  const s = pres.addSlide();
  bg(s);
  titleBlock(s, "05   ·   TECHNIQUE", "Spécifications techniques");

  const stack = [
    ["Front", "Vue 3 + Vite"],
    ["Back", "Node.js + Express"],
    ["Données", "PostgreSQL"],
    ["Images", "Cloudinary"],
  ];
  stack.forEach((item, i) => {
    const x = 0.55 + i * 3.2;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: 1.32, w: 3.02, h: 0.95,
      fill: { color: C.card },
      line: { color: C.line, width: 1 },
      rectRadius: 0.08,
    });
    s.addText(item[0].toUpperCase(), {
      x: x + 0.16, y: 1.4, w: 2.7, h: 0.26,
      fontFace: SANS, fontSize: 11, color: C.teal, margin: 0, charSpacing: 0.8,
    });
    s.addText(item[1], {
      x: x + 0.16, y: 1.68, w: 2.7, h: 0.4,
      fontFace: SANS, fontSize: 16, color: C.ink, margin: 0,
    });
  });

  s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 0.55, y: 2.48, w: 12.23, h: 1.35,
    fill: { color: C.chip },
    rectRadius: 0.08,
  });
  s.addText("Pourquoi PostgreSQL plutôt que MongoDB ?", {
    x: 0.78, y: 2.6, w: 11.7, h: 0.36,
    fontFace: FONT, fontSize: 16, color: C.tealDeep, margin: 0,
  });
  s.addText("Un restaurateur possède des menus, un menu des catégories, une catégorie des plats. Ces liens sont stables. PostgreSQL les garantit avec des clés étrangères. Une base de documents les rendrait plus fragiles à maintenir.", {
    x: 0.78, y: 3.02, w: 11.7, h: 0.64,
    fontFace: SANS, fontSize: 14, color: C.soft, margin: 0,
  });

  const nodes = [
    ["Restaurateur", "le compte"],
    ["Menu", "typo, couleur"],
    ["Catégorie", "Entrées, Plats…"],
    ["Plat", "nom, prix, photo"],
  ];
  nodes.forEach((node, i) => {
    const x = 0.55 + i * 3.2;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: 4.15, w: 2.55, h: 1.35,
      fill: { color: C.card },
      line: { color: C.teal, width: 1.25 },
      rectRadius: 0.08,
    });
    s.addText(node[0], {
      x: x + 0.12, y: 4.32, w: 2.3, h: 0.48,
      fontFace: FONT, fontSize: 16, color: C.ink, align: "center", margin: 0,
    });
    s.addText(node[1], {
      x: x + 0.12, y: 4.84, w: 2.3, h: 0.4,
      fontFace: SANS, fontSize: 13, color: C.muted, align: "center", margin: 0,
    });
    if (i < 3) {
      s.addText("→", {
        x: x + 2.55, y: 4.52, w: 0.65, h: 0.48,
        fontFace: SANS, fontSize: 20, color: C.teal, align: "center", valign: "middle", margin: 0,
      });
    }
  });
  s.addText("La photo du plat est envoyée à Cloudinary. PostgreSQL ne garde que son identifiant et son adresse.", {
    x: 0.55, y: 5.7, w: 12.2, h: 0.4,
    fontFace: SANS, fontSize: 14, color: C.soft, margin: 0,
  });
  s.addText("Ouvrir la carte d’architecture →", {
    x: 0.55, y: 6.22, w: 3.8, h: 0.42,
    fontFace: SANS, fontSize: 13, bold: true, color: C.white,
    fill: { color: C.teal },
    align: "center", valign: "middle", margin: 0.04,
    hyperlink: { slide: 20, tooltip: "Ouvrir la carte mentale détaillée" },
  });
  s.addText("Voir la carte du parcours →", {
    x: 4.55, y: 6.22, w: 3.8, h: 0.42,
    fontFace: SANS, fontSize: 12, bold: true, color: C.teal,
    fill: { color: C.chip },
    align: "center", valign: "middle", margin: 0.04,
    hyperlink: { slide: 22, tooltip: "Ouvrir la carte du parcours technique" },
  });
  footer(s, 10);
  s.addNotes(
    "La stack proposée : Vue 3 et Vite pour l’interface, Node.js et Express pour l’API, PostgreSQL pour les données, Cloudinary pour les images.\n\n" +
      "Le choix à expliquer simplement, c’est la base. Les données sont relationnelles. " +
      "Si je supprime un menu, ses catégories et ses plats doivent partir avec lui. " +
      "PostgreSQL le fait avec des clés étrangères. MongoDB sait stocker des documents imbriqués, " +
      "mais il protège moins bien ce genre de liens.\n\n" +
      "Sur le schéma : restaurateur, menu, catégorie, plat. La photo ne va pas dans la base. " +
      "Cloudinary la stocke, et la base conserve le lien.\n\n" +
      "Le bouton ouvre une carte d’architecture en annexe, avec les avantages et les alternatives envisagées.\n\n" +
      "Ce sont des propositions, à valider avec le product owner. Plusieurs points restent ouverts, par exemple la durée du lien de connexion."
  );
}

// ── Veille technologique ────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  bg(s);
  titleBlock(s, "06   ·   VEILLE", "Veille technologique");

  const axes = [
    {
      kicker: "AXE 1 · DÉVELOPPEMENT WEB GÉNÉRAL",
      title: "Standards et bonnes pratiques",
      body: "Exemple : MDN pour les standards, les API Web et les bonnes pratiques.",
      alt: "Autres flux : W3C, web.dev, Chrome for Developers et PortSwigger.",
    },
    {
      kicker: "AXE 2 · MENU MAKER",
      title: "Technologies du projet",
      body: "Exemple : Vue.js, en lien avec l’interface et l’aperçu réactif.",
      alt: "Autres flux : Cloudinary, Node.js, Express, PostgreSQL, jsPDF et html-to-image.",
    },
  ];
  axes.forEach((axis, i) => {
    const x = 0.55 + i * 6.4;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: 1.35, w: 6.15, h: 3.55,
      fill: { color: C.card },
      line: { color: C.line, width: 1 },
      rectRadius: 0.1,
    });
    s.addText(axis.kicker, {
      x: x + 0.28, y: 1.52, w: 5.6, h: 0.28,
      fontFace: SANS, fontSize: 12, color: C.teal, margin: 0, charSpacing: 1.1,
    });
    s.addText(axis.title, {
      x: x + 0.28, y: 1.84, w: 5.6, h: 0.46,
      fontFace: FONT, fontSize: 26, color: C.ink, margin: 0,
    });
    s.addText(axis.body, {
      x: x + 0.28, y: 2.42, w: 5.6, h: 1.35,
      fontFace: SANS, fontSize: 15, color: C.soft, margin: 0,
    });
    s.addText(axis.alt, {
      x: x + 0.28, y: 3.9, w: 5.6, h: 0.7,
      fontFace: SANS, fontSize: 14, italic: true, color: C.muted, margin: 0,
    });
  });

  const sources = ["Deux axes identifiés", "5 et 7 sources", "Abonnement ≠ lecture"];
  sources.forEach((label, i) => {
    const x = 0.55 + i * 4.2;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: 5.08, w: 4.0, h: 0.58,
      fill: { color: C.chip },
      rectRadius: 0.08,
    });
    s.addText(label, {
      x, y: 5.08, w: 4.0, h: 0.58,
      fontFace: SANS, fontSize: 14, color: C.tealDeep, align: "center", valign: "middle", margin: 0,
    });
  });
  s.addText("Un exemple par axe; les captures détaillées sont en annexe.", {
    x: 0.55, y: 5.84, w: 12.2, h: 0.3,
    fontFace: SANS, fontSize: 15, color: C.ink, margin: 0,
  });
  s.addText(
    [
      {
        text: "Ouvrir Feedly →",
        options: {
          hyperlink: {
            url: "https://feedly.com/i/my/me",
          },
          fontFace: SANS,
          fontSize: 14,
          color: C.teal,
        },
      },
    ],
    { x: 0.55, y: 6.28, w: 4.6, h: 0.3, margin: 0 }
  );
  s.addText("Voir les captures en annexe →", {
    x: 7.25, y: 6.28, w: 5.5, h: 0.3,
    fontFace: SANS, fontSize: 14, color: C.teal,
    align: "right", margin: 0,
    hyperlink: { slide: 14, tooltip: "Ouvrir les captures détaillées de la veille en annexe" },
  });
  s.addNotes(
    "Dans Feedly, les deux axes sont « Développement web général » et « Menu Maker ». " +
      "Le premier rassemble cinq sources : W3C, MDN, web.dev, Chrome for Developers et PortSwigger. " +
      "Le second en rassemble sept : Cloudinary, Node.js, Express.js, Vue.js, PostgreSQL News, jsPDF et html-to-image.\n\n" +
      "À l’oral, présenter un exemple par axe. Les captures des autres sources sont en annexe.\n\n" +
      "Point important à dire à l’oral : ces captures prouvent que je suivais ces sources dans Feedly. " +
      "Elles ne prouvent pas que j’ai lu ni utilisé chaque article affiché. Je ne présente donc pas ces articles comme des lectures réalisées.\n\n" +
      "Les choix techniques restent ceux présentés dans les spécifications : Vue 3 pour les interfaces réactives, " +
      "Cloudinary pour les photos, et des liens de partage plutôt qu’une publication automatique sur Instagram. " +
      "Je distingue ces décisions de la preuve d’abonnement apportée par Feedly.\n\n" +
      "Le lien ouvre Feedly : https://feedly.com/i/my/me"
  );
  footer(s, 11);
}

// ── Conclusion ──────────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  bg(s);
  titleBlock(s, "07   ·   CONCLUSION", "Conclusion");
  const points = [
    ["01", "Besoin traduit", "Les besoins du client sont devenus des spécifications techniques claires."],
    ["02", "Travail organisé", "Le Kanban couvre le P1, le P2 et le P3, avec critères d’acceptation et estimations."],
    ["03", "Solution réaliste", "La stack proposée est adaptée au projet, et elle reste à valider avec Qwenta."],
  ];
  points.forEach((p, i) => {
    const y = 1.55 + i * 1.45;
    s.addText(p[0], {
      x: 0.55, y, w: 1.15, h: 0.7,
      fontFace: FONT, fontSize: 26, italic: true, color: C.teal, margin: 0, valign: "middle",
    });
    s.addText(p[1], {
      x: 1.9, y, w: 10.5, h: 0.42,
      fontFace: FONT, fontSize: 22, color: C.ink, margin: 0,
    });
    s.addText(p[2], {
      x: 1.9, y: y + 0.46, w: 10.5, h: 0.5,
      fontFace: SANS, fontSize: 16, color: C.soft, margin: 0,
    });
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 0.55, y: 5.95, w: 12.23, h: 0.78,
    fill: { color: C.chip },
    rectRadius: 0.08,
  });
  s.addText("Je suis prêt à répondre aux questions.", {
    x: 0.8, y: 5.95, w: 11.75, h: 0.78,
    fontFace: FONT, fontSize: 20, italic: true, color: C.tealDeep, margin: 0, valign: "middle",
  });
  footer(s, 12);
  s.addNotes(
    "Trois points à retenir.\n\n" +
      "J’ai transformé le besoin de Qwenta en spécifications : ce que l’application doit faire, avec quelle stack, et comment les données s’organisent.\n\n" +
      "J’ai organisé le travail. Les stories P1, P2 et P3 sont découpées en cartes, avec une façon de vérifier qu’elles sont finies.\n\n" +
      "La solution est réaliste pour ce projet. Elle n’est pas encore figée : quelques questions restent ouvertes avec le product owner, " +
      "par exemple le détail du partage Instagram et Deliveroo.\n\n" +
      "Je suis prêt pour les questions."
  );
}

// ── Questions ───────────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  bg(s);
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 0.18, h: H, fill: { color: C.teal },
  });
  s.addText("MENU MAKER BY QWENTA", {
    x: 0.75, y: 2.05, w: 11, h: 0.34,
    fontFace: SANS, fontSize: 14, color: C.teal, margin: 0, charSpacing: 1.8,
  });
  s.addText("Questions ?", {
    x: 0.75, y: 2.5, w: 11, h: 1.1,
    fontFace: FONT, fontSize: 60, color: C.ink, margin: 0,
  });
  s.addText("Jérémy Roussel    ·    Décembre 2026", {
    x: 0.75, y: 3.85, w: 11, h: 0.4,
    fontFace: SANS, fontSize: 18, color: C.muted, margin: 0,
  });
  s.addText("Voir le scénario de test du premier parcours →", {
    x: 0.75, y: 4.55, w: 5.2, h: 0.38,
    fontFace: SANS, fontSize: 14, bold: true, color: C.teal,
    margin: 0,
    hyperlink: { slide: 21, tooltip: "Ouvrir l’annexe sur le test du parcours K01 à K07" },
  });
  s.addText("Voir les captures Feedly →", {
    x: 0.75, y: 5.02, w: 5.2, h: 0.38,
    fontFace: SANS, fontSize: 14, bold: true, color: C.teal,
    margin: 0,
    hyperlink: { slide: 14, tooltip: "Ouvrir les captures détaillées de la veille" },
  });
  s.addText("Voir la carte d’architecture →", {
    x: 6.8, y: 4.55, w: 5.75, h: 0.38,
    fontFace: SANS, fontSize: 14, bold: true, color: C.teal,
    margin: 0,
    hyperlink: { slide: 20, tooltip: "Ouvrir l’annexe sur l’architecture proposée" },
  });
  s.addText("Voir la carte du parcours technique →", {
    x: 6.8, y: 5.02, w: 5.75, h: 0.38,
    fontFace: SANS, fontSize: 14, bold: true, color: C.teal,
    margin: 0,
    hyperlink: { slide: 22, tooltip: "Ouvrir l’annexe sur le parcours technique" },
  });
  s.addNotes(
    "Je laisse la parole.\n\n" +
      "Points sur lesquels je peux revenir si on me le demande :\n" +
      "— le schéma PostgreSQL et la différence avec une base document ;\n" +
      "— le sprint 1 : pourquoi K01 à K07, 24 points, et comment K07 rend le parcours de connexion testable ;\n" +
      "— comment le parcours de connexion pourrait être testé, sans prétendre qu’il a déjà été développé ;\n" +
      "— la carte d’architecture et le parcours technique, pour détailler les choix et les flux ;\n" +
      "— la prévision totale : sept sprints, quatorze semaines, à recalibrer après le premier sprint réel ;\n" +
      "— un exemple de carte Kanban, de la user story jusqu’aux critères d’acceptation ;\n" +
      "— pourquoi Vue 3 plutôt que React pour l’aperçu en direct ;\n" +
      "— ce qui reste à confirmer avec le product owner.\n\n" +
      "Tableau : https://trello.com/invite/b/6b0ea33862f2dc7d495f318a/ATTI5ee50175f0b41e01488367e35cf95ce1B4FC2E3C/projet-9-menu-maker-by-qwenta\n" +
      "User stories : https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&source=copy_link\n" +
      "Feedly : https://feedly.com/i/my/me"
  );
}

// ── Annexes : captures Feedly ───────────────────────────────────────────────
{
  const captureSlides = [
    {
      axis: "AXE · MENU MAKER",
      title: "Menu Maker — captures 1/3",
      sources: "7 sources : Cloudinary, Node.js, Express, Vue.js, PostgreSQL News, jsPDF et html-to-image.",
      captures: [
        { name: "Cloudinary Blog", file: "menu-maker-1-cloudinary.png" },
        { name: "Node.js Blog", file: "menu-maker-2-nodejs.png" },
      ],
    },
    {
      axis: "AXE · MENU MAKER",
      title: "Menu Maker — captures 2/3",
      sources: "7 sources : Cloudinary, Node.js, Express, Vue.js, PostgreSQL News, jsPDF et html-to-image.",
      captures: [
        { name: "Express.js Blog", file: "menu-maker-3-express.png" },
        { name: "Vue.js releases", file: "menu-maker-4-vuejs.png" },
      ],
    },
    {
      axis: "AXE · MENU MAKER",
      title: "Menu Maker — captures 3/3",
      sources: "7 sources : Cloudinary, Node.js, Express, Vue.js, PostgreSQL News, jsPDF et html-to-image.",
      captures: [
        { name: "jsPDF releases", file: "menu-maker-5-jspdf.png" },
        { name: "PostgreSQL News", file: "menu-maker-6-postgresql.png" },
      ],
    },
    {
      axis: "AXE · DÉVELOPPEMENT WEB GÉNÉRAL",
      title: "Développement web — captures 1/3",
      sources: "Sources suivies : W3C News, MDN Blog, web.dev, Chrome for Developers et PortSwigger.",
      captures: [
        { name: "W3C News", file: "developpement-web-1-w3c.png" },
        { name: "MDN Blog", file: "developpement-web-2-mdn.png" },
      ],
    },
    {
      axis: "AXE · DÉVELOPPEMENT WEB GÉNÉRAL",
      title: "Développement web — captures 2/3",
      sources: "Sources suivies : W3C News, MDN Blog, web.dev, Chrome for Developers et PortSwigger.",
      captures: [
        { name: "web.dev", file: "developpement-web-3-webdev.png" },
        { name: "Chrome for Developers", file: "developpement-web-4-chrome.png" },
      ],
    },
    {
      axis: "AXE · DÉVELOPPEMENT WEB GÉNÉRAL",
      title: "Développement web — captures 3/3",
      sources: "Sources suivies : W3C News, MDN Blog, web.dev, Chrome for Developers et PortSwigger.",
      captures: [{ name: "PortSwigger", file: "developpement-web-5-portswigger.png" }],
    },
  ];
  const imageW = 5.55;
  const imageH = imageW * (1450 / 1590);

  captureSlides.forEach((group, groupIndex) => {
    const s = pres.addSlide();
    bg(s);
    titleBlock(s, "ANNEXE   ·   VEILLE", group.title);
    s.addText(group.sources, {
      x: 0.55, y: 1.15, w: 12.23, h: 0.27,
      fontFace: SANS, fontSize: 10.5, color: C.soft, margin: 0,
    });

    const positions = group.captures.length === 2
      ? [0.55, 7.23]
      : [(W - imageW) / 2];
    group.captures.forEach((capture, captureIndex) => {
      const x = positions[captureIndex];
      s.addText(capture.name, {
        x, y: 1.48, w: imageW, h: 0.22,
        fontFace: SANS, fontSize: 11.5, bold: true, color: C.tealDeep, margin: 0,
      });
      s.addImage({
        path: feedlyCapture(capture.file),
        x, y: 1.75, w: imageW, h: imageH,
        altText: `Feedly — ${group.axis}, source suivie : ${capture.name}`,
      });
    });
    s.addText("Annexe — captures des sources suivies dans Feedly.", {
      x: 0.55, y: 6.84, w: 12.23, h: 0.18,
      fontFace: SANS, fontSize: 10, color: C.muted, margin: 0,
    });
    footer(s, 14 + groupIndex);
    s.addNotes(
      `${group.axis}. ${group.sources}\n\n` +
        `Cette annexe présente ${group.captures.map((capture) => capture.name).join(" et ")}. ` +
        "La capture permet d’identifier la source et l’axe, mais elle atteste uniquement d’un abonnement ou d’un flux suivi dans Feedly. " +
        "Elle ne prouve pas la lecture ni l’utilisation de chaque article."
    );
  });
}

// ── Annexe : carte mentale de l’architecture ────────────────────────────────
{
  const s = pres.addSlide();
  bg(s);
  titleBlock(s, "ANNEXE   ·   TECHNIQUE", "Carte mentale de l’architecture");
  s.addText("Une proposition reliée aux besoins du restaurateur — choix à valider avant le développement", {
    x: 0.55, y: 1.12, w: 12.2, h: 0.28,
    fontFace: SANS, fontSize: 13, color: C.muted, margin: 0,
  });

  const cards = [
    {
      x: 0.55, y: 1.55, color: C.teal,
      eyebrow: "INTERFACE · APERÇU EN DIRECT",
      title: "Vue 3 + Vite",
      body: "Vue réagit aux changements pour actualiser l’aperçu; ses composants structurent l’interface. Vite fournit le serveur de développement et le build.\nAlternative : React convient aussi; Vue est retenu pour son modèle réactif, adapté à l’aperçu en direct.",
    },
    {
      x: 8.18, y: 1.55, color: "B57C34",
      eyebrow: "API · ÉCHANGES AVEC LE CLIENT",
      title: "Node.js + Express",
      body: "Node exécute JavaScript côté serveur; Express organise les routes de l’API REST avec peu de structure imposée.\nAlternative : FastAPI (Python) apporte un autre écosystème et de la validation intégrée; Node réutilise ici JavaScript côté client.",
    },
    {
      x: 0.55, y: 4.45, color: "647FB0",
      eyebrow: "DONNÉES · COHÉRENCE",
      title: "PostgreSQL",
      body: "Tables, clés étrangères et transactions encadrent les liens restaurateur → menu → catégorie → plat.\nAlternative : MongoDB est souple pour les documents; PostgreSQL correspond aux relations stables du projet.",
    },
    {
      x: 8.18, y: 4.45, color: C.tealDeep,
      eyebrow: "IMAGES · EXPORT PDF",
      title: "Cloudinary + html-to-image / jsPDF",
      body: "Cloudinary héberge et transforme les photos; PostgreSQL en garde les références. html-to-image + jsPDF réutilise l’aperçu pour produire le PDF dans le navigateur.\nAlternative : stockage objet et traitement dédié, ou génération serveur (Chromium). La qualité d’impression reste à tester.",
    },
  ];

  const centerX = 5.48;
  const centerY = 3.55;
  const centerW = 2.38;
  const centerH = 0.75;
  const connectors = [
    [centerX, centerY + 0.12, -0.33, -0.3],
    [centerX + centerW, centerY + 0.12, 0.33, -0.3],
    [centerX, centerY + centerH - 0.12, -0.33, 0.3],
    [centerX + centerW, centerY + centerH - 0.12, 0.33, 0.3],
  ];
  connectors.forEach(([x, y, w, h]) => {
    s.addShape(pres.shapes.LINE, {
      x, y, w, h, line: { color: C.line, width: 2 },
    });
  });

  cards.forEach((card) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: card.x, y: card.y, w: 4.6, h: 2.12,
      fill: { color: C.card },
      line: { color: card.color, width: 1.4 },
      rectRadius: 0.08,
    });
    s.addText(card.eyebrow, {
      x: card.x + 0.2, y: card.y + 0.15, w: 4.2, h: 0.22,
      fontFace: SANS, fontSize: 10, bold: true, color: card.color,
      charSpacing: 0.5, margin: 0,
    });
    s.addText(card.title, {
      x: card.x + 0.2, y: card.y + 0.43, w: 4.2, h: 0.36,
      fontFace: FONT, fontSize: 18, color: C.ink, margin: 0,
    });
    s.addText(card.body, {
      x: card.x + 0.2, y: card.y + 0.87, w: 4.2, h: 1.08,
      fontFace: SANS, fontSize: 11.5, color: C.soft,
      breakLine: false, margin: 0.02, valign: "top",
    });
  });

  s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: centerX, y: centerY, w: centerW, h: centerH,
    fill: { color: C.tealDeep },
    rectRadius: 0.08,
  });
  s.addText("MENU MAKER", {
    x: centerX + 0.1, y: centerY + 0.12, w: centerW - 0.2, h: 0.25,
    fontFace: FONT, fontSize: 17, bold: true, color: C.white,
    align: "center", margin: 0,
  });
  s.addText("architecture proposée", {
    x: centerX + 0.1, y: centerY + 0.4, w: centerW - 0.2, h: 0.2,
    fontFace: SANS, fontSize: 10, color: "E7F3F0",
    align: "center", margin: 0,
  });
  s.addText("Flux : Vue → API Express → PostgreSQL   ·   Photos : Cloudinary   ·   PDF : navigateur", {
    x: 0.55, y: 6.72, w: 11.9, h: 0.22,
    fontFace: SANS, fontSize: 11, color: C.muted,
    align: "center", margin: 0,
  });
  s.addText("← Retour à la diapo technique", {
    x: 10.25, y: 0.38, w: 2.55, h: 0.28,
    fontFace: SANS, fontSize: 11, bold: true, color: C.teal,
    align: "right", margin: 0,
    hyperlink: { slide: 10, tooltip: "Retour aux spécifications techniques" },
  });
  s.addText("Voir le parcours →", {
    x: 8.15, y: 0.38, w: 1.9, h: 0.28,
    fontFace: SANS, fontSize: 11, bold: true, color: C.teal,
    align: "right", margin: 0,
    hyperlink: { slide: 22, tooltip: "Ouvrir la carte du parcours technique" },
  });
  footer(s, 20);
  s.addNotes(
    "Cette carte détaille la proposition d’architecture, pas une application déjà développée.\n\n" +
      "L’interface Vue réactive l’aperçu; l’API Node et Express traite les échanges; PostgreSQL garde les données liées. " +
      "Cloudinary héberge et transforme les photos, tandis que le PDF est envisagé côté navigateur avec html-to-image et jsPDF.\n\n" +
      "Chaque alternative est une option possible, pas une comparaison universelle. " +
      "Le choix final dépendra de l’équipe, des contraintes et des tests, notamment pour la qualité du PDF.\n\n" +
      "Le lien « Voir le parcours » ouvre une deuxième carte qui suit les principales étapes côté utilisateur et côté système."
  );
}

// ── Annexe : scénario de test du premier parcours ────────────────────────────
{
  const s = pres.addSlide();
  bg(s);
  titleBlock(s, "ANNEXE   ·   SPRINT 1", "Comment tester le premier parcours");
  s.addText("Scénario futur pour K01–K07 : une demande de lien d’accès par e-mail, de l’interface à l’API.", {
    x: 0.55, y: 1.12, w: 12.2, h: 0.3,
    fontFace: SANS, fontSize: 14, color: C.muted, margin: 0,
  });

  const steps = [
    ["01   ·   SAISIR", "Dans le navigateur de bureau, ouvrir la page de connexion et saisir une adresse e-mail valide."],
    ["02   ·   ENVOYER", "Soumettre le formulaire; vérifier que la demande part vers l’API (K07) et reçoit une réponse."],
    ["03   ·   VÉRIFIER", "Contrôler le retour visible; si l’envoi est activé, vérifier le courriel et le lien reçu."],
  ];
  steps.forEach((step, i) => {
    const x = 0.55 + i * 4.15;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: 1.62, w: 3.95, h: 1.55,
      fill: { color: C.card },
      line: { color: C.line, width: 1 },
      rectRadius: 0.08,
    });
    s.addText(step[0], {
      x: x + 0.2, y: 1.82, w: 3.55, h: 0.25,
      fontFace: SANS, fontSize: 11, bold: true, color: C.teal,
      charSpacing: 0.5, margin: 0,
    });
    s.addText(step[1], {
      x: x + 0.2, y: 2.18, w: 3.55, h: 0.78,
      fontFace: SANS, fontSize: 14, color: C.soft, margin: 0,
      valign: "top",
    });
    if (i < steps.length - 1) {
      s.addText("→", {
        x: x + 3.95, y: 2.13, w: 0.2, h: 0.4,
        fontFace: SANS, fontSize: 18, color: C.teal,
        align: "center", valign: "middle", margin: 0,
      });
    }
  });

  s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 0.55, y: 3.55, w: 7.45, h: 2.15,
    fill: { color: C.chip },
    rectRadius: 0.08,
  });
  s.addText("Critères d’acceptation à vérifier", {
    x: 0.82, y: 3.78, w: 6.9, h: 0.34,
    fontFace: FONT, fontSize: 20, color: C.tealDeep, margin: 0,
  });
  s.addText(
    "• Adresse valide : la demande atteint l’API et une confirmation est affichée.\n" +
      "• Adresse vide ou invalide : une validation est présentée, sans appel API.\n" +
      "• Erreur de l’API : un message d’erreur apparaît, sans faux état de succès.",
    {
      x: 0.82, y: 4.28, w: 6.9, h: 1.16,
      fontFace: SANS, fontSize: 13, color: C.soft,
      breakLine: false, margin: 0.02, valign: "top",
    }
  );

  s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 8.25, y: 3.55, w: 4.53, h: 2.15,
    fill: { color: C.card },
    line: { color: C.line, width: 1 },
    rectRadius: 0.08,
  });
  s.addText("À confirmer avant le test", {
    x: 8.5, y: 3.78, w: 4.05, h: 0.34,
    fontFace: FONT, fontSize: 18, color: C.ink, margin: 0,
  });
  s.addText(
    "• Le message attendu et le service d’envoi.\n" +
      "• Le comportement du lien reçu : durée de validité et usage.\n" +
      "Ces règles restent à définir avec le Product Owner.",
    {
      x: 8.5, y: 4.28, w: 4.05, h: 1.16,
      fontFace: SANS, fontSize: 12, color: C.soft,
      breakLine: false, margin: 0.02, valign: "top",
    }
  );

  s.addText("Test prévu — ni l’application ni ce parcours ne sont encore développés.", {
    x: 0.55, y: 6.08, w: 12.2, h: 0.34,
    fontFace: SANS, fontSize: 13, bold: true, color: C.tealDeep,
    align: "center", margin: 0,
  });
  s.addText("← Retour à Sprint 1", {
    x: 9.45, y: 0.38, w: 1.55, h: 0.28,
    fontFace: SANS, fontSize: 10, bold: true, color: C.teal,
    align: "right", margin: 0,
    hyperlink: { slide: 6, tooltip: "Retour à la diapo Sprint 1" },
  });
  s.addText("← Questions", {
    x: 11.2, y: 0.38, w: 1.58, h: 0.28,
    fontFace: SANS, fontSize: 10, bold: true, color: C.teal,
    align: "right", margin: 0,
    hyperlink: { slide: 19, tooltip: "Retour à la diapo Questions" },
  });
  footer(s, 21);
  s.addNotes(
    "Présenter cela comme un scénario de vérification à préparer pour le futur développement, pas comme un test exécuté.\n\n" +
      "On part d’une adresse valide : le formulaire envoie une demande à l’API, puis l’utilisateur voit le retour prévu. " +
      "On vérifie aussi les cas d’adresse manquante ou invalide et l’erreur de l’API, pour éviter un faux succès.\n\n" +
      "Si l’envoi de courriel est inclus dans l’incrément, vérifier la réception dans une boîte de test et l’ouverture du lien. " +
      "La durée de validité, l’usage du lien et le message exact restent à décider avec le Product Owner."
  );
}

// ── Annexe : carte mentale du parcours technique ────────────────────────────
{
  const s = pres.addSlide();
  bg(s);
  titleBlock(s, "ANNEXE   ·   PARCOURS", "De la création à la diffusion");
  s.addText("Une vue d’ensemble du flux envisagé — détails d’authentification et d’intégration à confirmer.", {
    x: 0.55, y: 1.12, w: 12.2, h: 0.3,
    fontFace: SANS, fontSize: 13, color: C.muted, margin: 0,
  });

  const branches = [
    { x: 0.55, y: 1.52, color: C.teal, label: "01   ·   INTERFACE — VUE 3", text: "Créer ou ouvrir un menu, modifier textes et styles; Vue actualise l’aperçu." },
    { x: 0.55, y: 2.78, color: "B65D65", label: "02   ·   CONNEXION — LIEN E-MAIL", text: "Demander un lien par e-mail via l’API; le fonctionnement exact du lien reste à valider." },
    { x: 0.55, y: 4.04, color: "3D6F9E", label: "03   ·   SAUVEGARDER — POST", text: "Flux proposé : Vue envoie le menu à Express; données et droits sont vérifiés avant la réponse." },
    { x: 0.55, y: 5.3, color: "4B6193", label: "04   ·   RETROUVER — GET", text: "Flux proposé : l’API vérifie les droits et renvoie à Vue les menus enregistrés de l’utilisateur." },
    { x: 8.18, y: 1.52, color: "7B61A8", label: "05   ·   DONNÉES — POSTGRESQL", text: "Restaurateur → menus → catégories → plats; clés étrangères et suppressions en cascade." },
    { x: 8.18, y: 2.78, color: C.teal, label: "06   ·   IMAGES — CLOUDINARY", text: "Cloudinary héberge et transforme les images; PostgreSQL conserve l’identifiant et l’URL." },
    { x: 8.18, y: 4.04, color: "B65D65", label: "07   ·   PDF — EXPORT", text: "Aperçu HTML/CSS → html-to-image → jsPDF → téléchargement; rendu à tester." },
    { x: 8.18, y: 5.3, color: "C25C55", label: "08   ·   IMPRESSION / PARTAGE", text: "Impression via back-office; Instagram et Deliveroo par redirection. Modalités à confirmer." },
  ];

  const hub = { x: 5.55, y: 3.25, w: 2.23, h: 0.92 };
  branches.forEach((branch) => {
    const leftSide = branch.x < hub.x;
    const x1 = leftSide ? hub.x : hub.x + hub.w;
    const x2 = leftSide ? branch.x + 4.65 : branch.x;
    const y1 = hub.y + hub.h / 2;
    const y2 = branch.y + 0.53;
    s.addShape(pres.shapes.LINE, {
      x: x1, y: y1, w: x2 - x1, h: y2 - y1,
      line: { color: branch.color, width: 1.5 },
    });
  });

  branches.forEach((branch) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: branch.x, y: branch.y, w: 4.65, h: 1.06,
      fill: { color: C.card },
      line: { color: branch.color, width: 1.2 },
      rectRadius: 0.08,
    });
    s.addText(branch.label, {
      x: branch.x + 0.18, y: branch.y + 0.12, w: 4.29, h: 0.2,
      fontFace: SANS, fontSize: 10, bold: true, color: branch.color,
      charSpacing: 0.35, margin: 0,
    });
    s.addText(branch.text, {
      x: branch.x + 0.18, y: branch.y + 0.39, w: 4.29, h: 0.55,
      fontFace: SANS, fontSize: 11.5, color: C.soft,
      margin: 0.02, valign: "middle",
    });
  });

  s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: hub.x, y: hub.y, w: hub.w, h: hub.h,
    fill: { color: C.tealDeep },
    rectRadius: 0.1,
  });
  s.addText("MENU MAKER", {
    x: hub.x + 0.1, y: hub.y + 0.18, w: hub.w - 0.2, h: 0.26,
    fontFace: FONT, fontSize: 17, bold: true, color: C.white,
    align: "center", margin: 0,
  });
  s.addText("du besoin à la diffusion", {
    x: hub.x + 0.1, y: hub.y + 0.5, w: hub.w - 0.2, h: 0.2,
    fontFace: SANS, fontSize: 9.5, color: "E7F3F0",
    align: "center", margin: 0,
  });
  s.addText("Carte de travail : les choix et flux sont des propositions, à confirmer avec le Product Owner.", {
    x: 0.55, y: 6.61, w: 12.2, h: 0.26,
    fontFace: SANS, fontSize: 11, color: C.muted,
    align: "center", margin: 0,
  });
  s.addText("← Carte technique", {
    x: 9.5, y: 0.38, w: 1.55, h: 0.28,
    fontFace: SANS, fontSize: 10, bold: true, color: C.teal,
    align: "right", margin: 0,
    hyperlink: { slide: 20, tooltip: "Retour à la carte des choix techniques" },
  });
  s.addText("← Questions", {
    x: 11.2, y: 0.38, w: 1.58, h: 0.28,
    fontFace: SANS, fontSize: 10, bold: true, color: C.teal,
    align: "right", margin: 0,
    hyperlink: { slide: 19, tooltip: "Retour à la diapo Questions" },
  });
  footer(s, 22);
  s.addNotes(
    "Cette carte reprend le principe visuel du schéma fourni et suit les étapes du projet, de l’interface à la diffusion.\n\n" +
      "Présenter les flux POST et GET comme des propositions. Les détails du lien de connexion et des intégrations externes restent à confirmer. " +
      "Pour le PDF, rappeler que la qualité du rendu doit être validée par un prototype.\n\n" +
      "Cette vue explique le parcours général; la diapo 20 compare plus en détail les technologies et leurs alternatives."
  );
}

pres.writeFile({
  fileName: path.join(__dirname, "..", "Soutenance-Menu-Maker-Qwenta.pptx"),
}).then(() => {
  console.log("wrote pptx");
});
