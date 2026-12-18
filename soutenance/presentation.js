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
    "Contexte du projet",
    "Aperçu de la maquette",
    "Sprints et estimations",
    "Tableau Kanban",
    "Spécifications techniques",
    "Veille technologique",
    "Conclusion",
    "Questions",
  ];
  items.forEach((label, i) => {
    const col = i < 4 ? 0 : 1;
    const row = i % 4;
    const x = 0.55 + col * 6.35;
    const y = 1.55 + row * 1.25;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y, w: 6.0, h: 1.05,
      fill: { color: C.card },
      line: { color: C.line, width: 1 },
      rectRadius: 0.08,
    });
    s.addText(String(i + 1).padStart(2, "0"), {
      x: x + 0.22, y: y + 0.26, w: 0.8, h: 0.52,
      fontFace: FONT, fontSize: 22, italic: true, color: C.teal, margin: 0, valign: "middle",
    });
    s.addText(label, {
      x: x + 1.15, y: y + 0.26, w: 4.5, h: 0.52,
      fontFace: SANS, fontSize: 20, color: C.ink, margin: 0, valign: "middle",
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
      "Maquette : https://www.figma.com/design/Q6NEUPqwz1U3HFaCaVoF7N/Maquette-desktop---Menu-Maker-by-Qwenta"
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
  titleBlock(s, "03   ·   SPRINT", "Sprint 1 — préparer le terrain");
  s.addText("Avant de créer les menus, je mets en place une base fonctionnelle.", {
    x: 0.55, y: 1.28, w: 12.2, h: 0.38,
    fontFace: SANS, fontSize: 18, color: C.soft, margin: 0,
  });
  const steps = [
    ["1. L’application", "K01-K02 : préparer la partie visible du site et le serveur."],
    ["2. Les données", "K03-K04 : relier PostgreSQL et définir les premières tables."],
    ["3. La connexion", "K05-K06 : créer le formulaire et le lien d’accès par e-mail."],
  ];
  steps.forEach((step, i) => {
    const x = 0.55 + i * 4.15;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: 2.0, w: 3.95, h: 2.45,
      fill: { color: C.card },
      line: { color: C.line, width: 1 },
      rectRadius: 0.1,
    });
    s.addText(step[0], {
      x: x + 0.24, y: 2.25, w: 3.45, h: 0.7,
      fontFace: FONT, fontSize: 19, color: C.ink, margin: 0,
    });
    s.addText(step[1], {
      x: x + 0.24, y: 3.12, w: 3.45, h: 1.0,
      fontFace: SANS, fontSize: 15, color: C.soft, margin: 0,
    });
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 0.55, y: 4.78, w: 12.23, h: 0.82,
    fill: { color: C.chip },
    rectRadius: 0.08,
  });
  s.addText("6 tâches · 21 points · 2 semaines estimées", {
    x: 0.8, y: 4.78, w: 11.75, h: 0.82,
    fontFace: FONT, fontSize: 21, color: C.tealDeep, margin: 0, valign: "middle",
  });
  s.addText("Prévision de départ : ce sprint n’a pas encore été réalisé.", {
    x: 0.55, y: 5.85, w: 12.23, h: 0.34,
    fontFace: SANS, fontSize: 13, color: C.muted, margin: 0,
  });
  footer(s, 6);
  s.addNotes(
    "Version simple à dire :\n" +
      "« Le Sprint 1, c’est préparer le terrain. Avant de créer les menus, je mets en place le site et le serveur. Ensuite, je les relie à la base de données. Enfin, je prépare le formulaire et le lien de connexion par e-mail. Cela représente six tâches, estimées à 21 points, sur deux semaines. C’est une prévision : le sprint n’a pas encore été réalisé. »\n\n" +
      "Pour expliquer les étapes : K01-K02 démarrent l’interface et le serveur; K03-K04 préparent la base de données; K05-K06 permettent au restaurateur de commencer sa connexion. L’objectif est d’avoir une fondation avant de travailler sur les menus.\n\n" +
      "Les 21 points représentent une estimation d’effort, pas 21 jours. La durée de deux semaines est une hypothèse de planification; elle sera ajustée après un premier sprint réellement réalisé."
  );
}

// ── 7. Déroulement du sprint ────────────────────────────────────────────────
{
  const s = pres.addSlide();
  bg(s);
  titleBlock(s, "03   ·   SPRINT", "Déroulement et rôles");
  const days = [
    ["Au début", "Sprint Planning", "On choisit les six tâches et on se met d’accord sur l’objectif des deux semaines."],
    ["Chaque jour", "Daily Scrum", "Un point de 15 minutes : ce qui avance, la prochaine étape et les blocages."],
    ["À la fin", "Review + rétrospective", "Je montre le résultat au PO, puis on choisit une amélioration pour la suite."],
  ];
  days.forEach((day, i) => {
    const x = 0.55 + i * 4.15;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: 1.85, w: 3.95, h: 2.55,
      fill: { color: C.card },
      line: { color: C.line, width: 1 },
      rectRadius: 0.1,
    });
    s.addText(day[0], {
      x: x + 0.22, y: 2.0, w: 3.5, h: 0.32,
      fontFace: SANS, fontSize: 13, color: C.teal, margin: 0,
    });
    s.addText(day[1], {
      x: x + 0.22, y: 2.38, w: 3.5, h: 0.7,
      fontFace: FONT, fontSize: 20, color: C.ink, margin: 0,
    });
    s.addText(day[2], {
      x: x + 0.22, y: 3.15, w: 3.5, h: 1.0,
      fontFace: SANS, fontSize: 14, color: C.soft, margin: 0,
    });
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 0.55, y: 4.6, w: 12.23, h: 1.85,
    fill: { color: C.chip },
    rectRadius: 0.08,
  });
  s.addText("Rôles sur cette équipe réduite", {
    x: 0.8, y: 4.75, w: 11.7, h: 0.36,
    fontFace: FONT, fontSize: 18, color: C.ink, margin: 0,
  });
  s.addText("Soufiane porte le besoin et valide le résultat (PO). Je réalise le développement et j’anime les points d’équipe, car je suis seul côté développement.", {
    x: 0.8, y: 5.2, w: 11.7, h: 0.95,
    fontFace: SANS, fontSize: 16, color: C.soft, margin: 0,
  });
  footer(s, 7);
  s.addNotes(
    "Version simple à dire :\n" +
      "« Au début, on choisit les tâches et on clarifie l’objectif. Chaque jour, on fait un point rapide de 15 minutes. À la fin des deux semaines, je montre le résultat à Soufiane, puis on décide ce qu’on peut améliorer. »\n\n" +
      "Les noms des événements sont Sprint Planning, Daily Scrum, Sprint Review et Sprint Retrospective. Soufiane est le product owner; je suis le développeur et j’anime les échanges de l’équipe réduite.\n\n" +
      "Le sprint reste prévisionnel, pas déjà exécuté. Le Kanban suit les tâches de tout le projet; le sprint correspond au travail prévu pendant deux semaines."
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
    ["Sprint 1", "K01-K06 · Socle technique et connexion e-mail", "21", "2 semaines"],
    ["Sprint 2", "K07-K13 · Connexion, accueil et formulaire de création", "25", "2 semaines"],
    ["Sprint 3", "K14-K20 · Plats, photos et aperçu du menu", "25", "2 semaines"],
    ["Sprint 4", "K21-K26 · Sauvegarde et gestion des menus", "22", "2 semaines"],
    ["Sprint 5", "K27-K33 · Nouveau menu, export et informations complémentaires", "18", "2 semaines"],
    ["Sprint 6", "K34-K39 · Partage, déconnexion et compte", "20", "2 semaines"],
    ["Sprint 7", "K40-K43 · Tableau de bord, blog et branding", "18", "2 semaines"],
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
    x: panelX, y: 4.8, w: 3.95, h: 0.7,
    fontFace: SANS, fontSize: 14, color: C.soft, margin: 0,
  });
  s.addText(
    [
      {
        text: "trello.com/b/Dm4hK2bs",
        options: {
          hyperlink: { url: "https://trello.com/b/Dm4hK2bs/projet-9-menu-maker-by-qwenta" },
          fontFace: SANS,
          fontSize: 13,
          color: C.teal,
        },
      },
    ],
    { x: panelX, y: 5.58, w: 3.95, h: 0.32, margin: 0 }
  );
  footer(s, 9);
  s.addNotes(
    "Le tableau est public : https://trello.com/b/Dm4hK2bs/projet-9-menu-maker-by-qwenta\n\n" +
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
  footer(s, 10);
  s.addNotes(
    "La stack proposée : Vue 3 et Vite pour l’interface, Node.js et Express pour l’API, PostgreSQL pour les données, Cloudinary pour les images.\n\n" +
      "Le choix à expliquer simplement, c’est la base. Les données sont relationnelles. " +
      "Si je supprime un menu, ses catégories et ses plats doivent partir avec lui. " +
      "PostgreSQL le fait avec des clés étrangères. MongoDB sait stocker des documents imbriqués, " +
      "mais il protège moins bien ce genre de liens.\n\n" +
      "Sur le schéma : restaurateur, menu, catégorie, plat. La photo ne va pas dans la base. " +
      "Cloudinary la stocke, et la base conserve le lien.\n\n" +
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
      body: "W3C, MDN, web.dev, Chrome for Developers et PortSwigger : standards, API web, accessibilité et sécurité.",
      alt: "5 sources suivies · 5 captures en annexe.",
    },
    {
      kicker: "AXE 2 · MENU MAKER",
      title: "Technologies du projet",
      body: "Cloudinary, Node.js, Express.js, Vue.js, jsPDF et html-to-image : les flux suivis couvrent les technologies de la stack.",
      alt: "6 sources suivies · 5 captures en annexe.",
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

  const sources = ["Deux axes identifiés", "5 captures par axe", "Abonnement ≠ lecture"];
  sources.forEach((label, i) => {
    const x = 0.55 + i * 4.2;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: 5.12, w: 4.0, h: 0.7,
      fill: { color: C.chip },
      rectRadius: 0.08,
    });
    s.addText(label, {
      x, y: 5.12, w: 4.0, h: 0.7,
      fontFace: SANS, fontSize: 14, color: C.tealDeep, align: "center", valign: "middle", margin: 0,
    });
  });
  s.addText("Les captures prouvent le suivi de sources dans Feedly, pas la lecture ou l’utilisation de chaque article.", {
    x: 0.55, y: 6.0, w: 12.2, h: 0.36,
    fontFace: SANS, fontSize: 15, color: C.ink, margin: 0,
  });
  s.addNotes(
    "Dans Feedly, les deux axes sont « Développement web général » et « Menu Maker ». " +
      "Le premier rassemble W3C, MDN, web.dev, Chrome for Developers et PortSwigger. " +
      "Le second rassemble Cloudinary, Node.js, Express.js, Vue.js, jsPDF et html-to-image. " +
      "Cinq captures représentatives sont ajoutées pour chaque axe.\n\n" +
      "Point important à dire à l’oral : ces captures prouvent que je suivais ces sources dans Feedly. " +
      "Elles ne prouvent pas que j’ai lu ni utilisé chaque article affiché. Je ne présente donc pas ces articles comme des lectures réalisées. " +
      "PostgreSQL News n’est pas dans la liste des flux suivis et n’est pas revendiqué comme tel.\n\n" +
      "Les choix techniques restent ceux présentés dans les spécifications : Vue 3 pour les interfaces réactives, " +
      "Cloudinary pour les photos, et des liens de partage plutôt qu’une publication automatique sur Instagram. " +
      "Je distingue ces décisions de la preuve d’abonnement apportée par Feedly.\n\n" +
      "Tableau Feedly : https://feedly.com/i/board/content/user/b20eefd1-8207-46b6-81a9-19d86073d8f1/tag/846b6c70-21b8-4da6-b152-c5851e95b44d"
  );
  footer(s, 11);
}

// ── Captures Feedly ─────────────────────────────────────────────────────────
{
  const captureSlides = [
    {
      axis: "AXE · MENU MAKER",
      title: "Menu Maker — captures 1/3",
      sources: "Sources suivies : Cloudinary Blog, Node.js Blog, Express.js Blog, Vue.js releases, jsPDF releases et html-to-image.",
      captures: [
        { name: "Cloudinary Blog", file: "menu-maker-1-cloudinary.png" },
        { name: "Node.js Blog", file: "menu-maker-2-nodejs.png" },
      ],
    },
    {
      axis: "AXE · MENU MAKER",
      title: "Menu Maker — captures 2/3",
      sources: "Sources suivies : Cloudinary Blog, Node.js Blog, Express.js Blog, Vue.js releases, jsPDF releases et html-to-image.",
      captures: [
        { name: "Express.js Blog", file: "menu-maker-3-express.png" },
        { name: "Vue.js releases", file: "menu-maker-4-vuejs.png" },
      ],
    },
    {
      axis: "AXE · MENU MAKER",
      title: "Menu Maker — captures 3/3",
      sources: "Sources suivies : Cloudinary Blog, Node.js Blog, Express.js Blog, Vue.js releases, jsPDF releases et html-to-image.",
      captures: [{ name: "jsPDF releases", file: "menu-maker-5-jspdf.png" }],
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
    titleBlock(s, group.axis, group.title);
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
    s.addText("Capture d’un flux suivi dans Feedly : elle ne prouve pas la lecture de chaque article.", {
      x: 0.55, y: 6.84, w: 12.23, h: 0.18,
      fontFace: SANS, fontSize: 10, color: C.muted, margin: 0,
    });
    footer(s, 12 + groupIndex);
    s.addNotes(
      `${group.axis}. Sources suivies dans ce dossier : ${group.sources.replace("Sources suivies : ", "")}\n\n` +
        `Cette page présente ${group.captures.map((capture) => capture.name).join(" et ")}. ` +
        "La capture permet d’identifier la source et l’axe, mais elle atteste uniquement d’un abonnement ou d’un flux suivi dans Feedly. " +
        "Elle ne prouve pas la lecture ni l’utilisation de chaque article."
    );
  });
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
  footer(s, 18);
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
  s.addNotes(
    "Je laisse la parole.\n\n" +
      "Points sur lesquels je peux revenir si on me le demande :\n" +
      "— le schéma PostgreSQL et la différence avec une base document ;\n" +
      "— le sprint 1 : pourquoi K01 à K06, 21 points, et une durée prévisionnelle de deux semaines ;\n" +
      "— la prévision totale : sept sprints, quatorze semaines, à recalibrer après le premier sprint réel ;\n" +
      "— un exemple de carte Kanban, de la user story jusqu’aux critères d’acceptation ;\n" +
      "— pourquoi Vue 3 plutôt que React pour l’aperçu en direct ;\n" +
      "— ce qui reste à confirmer avec le product owner.\n\n" +
      "Tableau : https://trello.com/b/Dm4hK2bs/projet-9-menu-maker-by-qwenta"
  );
}

pres.writeFile({
  fileName: path.join(__dirname, "..", "Soutenance-Menu-Maker-Qwenta.pptx"),
}).then(() => {
  console.log("wrote pptx");
});
