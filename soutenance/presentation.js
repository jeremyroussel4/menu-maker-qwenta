const pptxgen = require("/tmp/pptxgen/node_modules/pptxgenjs");
const path = require("path");

const img = (name) => path.join(__dirname, "images", name);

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
    "Méthodologie et sprint",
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
      "Puis la méthode : Agile, sprints courts, Kanban. Je détaille un seul sprint, le premier, celui du socle technique. Je m’arrête ensuite sur le tableau. " +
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
  s.addText("Approche Agile, avec des sprints courts, suivie sur un tableau Kanban.", {
    x: 0.55, y: 1.28, w: 12, h: 0.4,
    fontFace: SANS, fontSize: 18, color: C.soft, margin: 0,
  });
  const cards = [
    ["01", "Avancer progressivement", "Le travail est découpé en tâches courtes. On livre un morceau utile, puis le suivant."],
    ["02", "Valider chaque étape", "Chaque tâche a des critères d’acceptation. On sait quand elle est vraiment terminée."],
    ["03", "Rester flexible", "Si le client précise un point, on ajuste le tableau sans reprendre tout le plan."],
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
    "J’ai organisé la préparation en Agile, avec des sprints courts plutôt qu’un gros planning figé.\n\n" +
      "Le Kanban sert à voir l’état de chaque tâche. L’intérêt, c’est de pouvoir avancer par petits morceaux, " +
      "vérifier que le morceau répond au besoin, et changer l’ordre si Qwenta précise quelque chose.\n\n" +
      "Le sprint que je détaille ensuite n’a pas encore été joué. C’est l’organisation prévue pour démarrer le développement. " +
      "L’outil du quotidien reste le tableau, et le découpage des user stories en tâches techniques."
  );
}

// ── 6. Sprint 1 ─────────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  bg(s);
  titleBlock(s, "03   ·   SPRINT", "Sprint 1 — le socle");
  s.addText("Une semaine. Objectif : l’application démarre, l’API répond, les tables existent.", {
    x: 0.55, y: 1.28, w: 12.2, h: 0.38,
    fontFace: SANS, fontSize: 18, color: C.soft, margin: 0,
  });
  const facts = [
    ["Durée", "5 jours ouvrés. Planning le lundi, réalisation du mardi au jeudi, revue et rétrospective le vendredi."],
    ["Tâches", "K01 Vue, K02 Express, K03 PostgreSQL, K04 le schéma. 13 points. K01 avance en parallèle des trois autres."],
    ["Pourquoi celles-ci", "Aucune story métier ne peut commencer avant ce socle. K04 dépend de K03, qui dépend de K02."],
  ];
  facts.forEach((fact, i) => {
    const y = 1.85 + i * 1.45;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: 0.55, y, w: 12.23, h: 1.28,
      fill: { color: C.card },
      line: { color: C.line, width: 1 },
      rectRadius: 0.08,
    });
    s.addText(fact[0], {
      x: 0.8, y: y + 0.16, w: 11.7, h: 0.36,
      fontFace: FONT, fontSize: 20, color: C.ink, margin: 0,
    });
    s.addText(fact[1], {
      x: 0.8, y: y + 0.58, w: 11.7, h: 0.5,
      fontFace: SANS, fontSize: 16, color: C.soft, margin: 0,
    });
  });
  footer(s, 6);
  s.addNotes(
    "Ce sprint n’a pas été exécuté. Le développement n’a pas commencé. Je montre comment je le ferais tourner.\n\n" +
      "Je l’ai choisi en partant des dépendances du Kanban. K02, K03 et K04 se suivent. K01, le projet Vue, ne dépend de rien : il peut avancer en même temps. " +
      "Ensemble, 13 points, ça tient dans une semaine. Le but est vérifiable : npm run dev affiche l’application, l’API répond, les tables sont créées.\n\n" +
      "Je ne décris pas les sprints suivants. Un seul suffit pour montrer la méthode."
  );
}

// ── 7. Déroulement du sprint ────────────────────────────────────────────────
{
  const s = pres.addSlide();
  bg(s);
  titleBlock(s, "03   ·   SPRINT", "Déroulement et rôles");
  const days = [
    ["Lundi", "Sprint Planning", "1 heure. Le PO rappelle l’objectif. On retient K01 à K04 et on vérifie que la charge tient."],
    ["Mardi — jeudi", "Daily Scrum", "15 minutes, chaque matin. Fini, prévu, blocage. Le reste de la journée est la réalisation."],
    ["Vendredi", "Review, puis rétro", "Démo du socle. Ensuite 30 minutes : ce qui a ralenti, ce qu’on change au sprint suivant."],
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
  s.addText("Soufiane est le product owner : il porte le besoin de Qwenta. Je suis le développeur. J’anime aussi le planning, le daily et la rétrospective. Je n’invente pas un Scrum Master supplémentaire.", {
    x: 0.8, y: 5.2, w: 11.7, h: 0.95,
    fontFace: SANS, fontSize: 16, color: C.soft, margin: 0,
  });
  footer(s, 7);
  s.addNotes(
    "Les trois événements demandés sont là : Sprint Planning, Daily Scrum, Sprint Retrospective. La revue du vendredi montre le résultat au PO avant la rétrospective.\n\n" +
      "Rôles : Soufiane, product owner. Moi, développeur. Comme l’équipe de réalisation est réduite à une personne, j’anime les événements. " +
      "Je le dis tel quel. Je n’ajoute pas un collègue fictif.\n\n" +
      "Si on me demande la différence avec le Kanban : le tableau porte les tâches de tout le projet. Le sprint est la tranche qu’on s’engage à finir dans la semaine."
  );
}

// ── 6. Kanban ───────────────────────────────────────────────────────────────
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
    altText: "Tableau Trello du projet, colonne À faire avec 30 tâches",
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
  s.addText("Chaque tâche a des critères d’acceptation et une estimation.", {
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
  footer(s, 8);
  s.addNotes(
    "Le tableau est public : https://trello.com/b/Dm4hK2bs/projet-9-menu-maker-by-qwenta\n\n" +
      "Quatre colonnes : À faire, En cours, À tester, Terminé. " +
      "Les cartes vont de K01 à K43 : P1, puis P2, puis le branding P3. Elles sont dans À faire, parce que le développement n’a pas commencé. " +
      "La capture à l’écran a été prise quand le tableau public ne montrait encore que les 30 cartes P1. Les cartes K31 à K43 sont dans le document Kanban. " +
      "À tester sert à vérifier la tâche avant de la considérer comme finie.\n\n" +
      "Chaque carte vient d’une user story. Elle décrit le comment, côté développeur. " +
      "On y trouve des critères d’acceptation, formulés en « étant donné, lorsque, alors », " +
      "une estimation en points de Fibonacci, et les sous-tâches.\n\n" +
      "Exemple : K01 initialise Vue 3, K04 définit les tables PostgreSQL, K16 téléverse la photo d’un plat vers Cloudinary."
  );
}

// ── 7. Spécifications ───────────────────────────────────────────────────────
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
  footer(s, 9);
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

// ── 8. Veille ───────────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  bg(s);
  titleBlock(s, "06   ·   VEILLE", "Veille technologique");

  const axes = [
    {
      kicker: "AXE 1",
      title: "Vue 3",
      body: "Retenu pour sa légèreté et sa documentation claire. L’interface réagit tout de suite : l’aperçu change quand on modifie un plat, une police ou une couleur.",
      alt: "Alternatives regardées : React, et JavaScript sans framework.",
    },
    {
      kicker: "AXE 2",
      title: "Cloudinary",
      body: "Les photos de plats sont hébergées et transformées à la demande : redimensionnement, recadrage carré pour un partage.",
      alt: "Alternative regardée : stocker les fichiers directement sur le serveur.",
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

  const sources = ["Documentation officielle", "Articles techniques", "Retours d’expérience"];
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
  s.addText("La veille a confirmé les choix, et elle a aussi identifié des alternatives.", {
    x: 0.55, y: 6.0, w: 12.2, h: 0.36,
    fontFace: SANS, fontSize: 15, color: C.ink, margin: 0,
  });
  footer(s, 10);
  s.addNotes(
    "Dans Feedly, les sources sont rangées en deux dossiers : Menu Maker, pour les technologies du projet, et Développement web général, pour les standards, l’accessibilité et la sécurité. " +
      "Le livrable de veille doit montrer cinq captures par dossier, avec le nom du dossier et les flux visibles. " +
      "Le premier PDF montrait le flux All, donc les deux axes n’apparaissaient pas.\n\n" +
      "Sur le fond : d’abord le framework d’interface. J’ai comparé Vue 3, React, et le JavaScript sans framework, " +
      "sur des besoins concrets : lister des catégories, saisir plusieurs plats, mettre à jour l’aperçu. " +
      "J’ai retenu Vue 3 pour sa légèreté et sa documentation claire. La doc officielle recommande aussi Vite pour un nouveau projet.\n\n" +
      "Ensuite les images. Cloudinary gère l’import et les transformations. PostgreSQL ne stocke pas le fichier, seulement la référence. " +
      "L’autre piste était de garder les images sur notre serveur.\n\n" +
      "Méthode : je classe les sources. Documentation officielle d’abord, puis articles techniques, puis retours d’expérience. " +
      "La veille a confirmé la stack, et elle a aussi servi à écarter des intégrations trop tôt, par exemple une API Instagram : " +
      "la user story demande une redirection, pas une publication automatique.\n\n" +
      "Tableau Feedly : https://feedly.com/i/board/content/user/b20eefd1-8207-46b6-81a9-19d86073d8f1/tag/846b6c70-21b8-4da6-b152-c5851e95b44d"
  );
}

// ── 9. Conclusion ───────────────────────────────────────────────────────────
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
  footer(s, 11);
  s.addNotes(
    "Trois points à retenir.\n\n" +
      "J’ai transformé le besoin de Qwenta en spécifications : ce que l’application doit faire, avec quelle stack, et comment les données s’organisent.\n\n" +
      "J’ai organisé le travail. Les stories P1, P2 et P3 sont découpées en cartes, avec une façon de vérifier qu’elles sont finies.\n\n" +
      "La solution est réaliste pour ce projet. Elle n’est pas encore figée : quelques questions restent ouvertes avec le product owner, " +
      "par exemple le détail du partage Instagram et Deliveroo.\n\n" +
      "Je suis prêt pour les questions."
  );
}

// ── 10. Questions ───────────────────────────────────────────────────────────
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
      "— le sprint 1 : pourquoi K01 à K04, et le rôle de chacun ;\n" +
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
