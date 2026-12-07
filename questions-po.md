# Questions à clarifier auprès du Product Owner — Menu Maker by Qwenta

**Projet :** Menu Maker by Qwenta
**Interlocuteur :** Souphiane — Product Owner
**Date de rédaction :** 7 décembre 2026
**Objectif :** Lever les ambiguïtés fonctionnelles qui peuvent influencer les choix techniques, les critères d'acceptation ou le périmètre des tickets.

Les questions P1 sont à traiter avant de figer le premier périmètre. Les questions P2/P3 et transversales peuvent être abordées ensuite, sauf si leur réponse modifie une décision technique immédiate.

## Questions prioritaires — P1

### Authentification par e-mail

**P1-01 — Validité du lien :** K06 prévoit un lien à usage unique valable 15 minutes. Cette durée et cette règle correspondent-elles aux attentes de Qwenta ?

**Réponse / décision :** À compléter
**Impact :** K06, spécifications techniques
**Statut :** En attente

**P1-02 — Lien expiré ou utilisé :** Lorsqu'un lien a expiré ou a déjà été utilisé, l'utilisateur peut-il demander immédiatement un nouveau lien depuis l'application ?

**Réponse / décision :** À compléter
**Impact :** K05–K07, expérience de connexion
**Statut :** En attente

**P1-03 — Destination après connexion :** Après validation du lien, l'utilisateur doit-il arriver directement sur son dashboard ou reprendre le parcours qu'il avait commencé ?

**Réponse / décision :** À compléter
**Impact :** K07, navigation
**Statut :** En attente

### Catégories et plats

**P1-04 — Unicité des catégories :** Le nom d'une catégorie doit-il être unique au sein d'un menu, ou deux catégories peuvent-elles porter le même nom ?

**Réponse / décision :** À compléter
**Impact :** K04, K10–K11, validation
**Statut :** En attente

**P1-05 — Suppression d'une catégorie ou d'un plat :** La suppression doit-elle être disponible dès le premier périmètre ? Si oui, faut-il demander une confirmation et que doit-il advenir des plats d'une catégorie supprimée ? Ces suppressions ne sont pas couvertes par les tickets actuels et nécessiteraient leur mise à jour.

**Réponse / décision :** À compléter
**Impact :** périmètre, modèle de données, nouveaux tickets
**Statut :** En attente

**P1-06 — Photo du plat :** Une photo est-elle facultative pour chaque plat ?

**Réponse / décision :** À compléter
**Impact :** K13, K15–K17, validation du formulaire
**Statut :** En attente

**P1-07 — Prix :** Le prix est-il obligatoire ? Accepte-t-on uniquement un montant numérique (avec décimales), ou aussi des libellés tels que « Prix sur demande » ?

**Réponse / décision :** À compléter
**Impact :** K04, K13, K15, affichage et validation
**Statut :** En attente

**P1-08 — Description :** La description est-elle obligatoire ? Peut-elle être vide et existe-t-il une longueur maximale à respecter ?

**Réponse / décision :** À compléter
**Impact :** K04, K13, K15, validation et affichage
**Statut :** En attente

**P1-09 — Fichiers image :** Quels formats de fichiers et quelles tailles maximales Qwenta accepte-t-elle pour les photos de plats ? Les limites sont-elles différentes pour le logo prévu en P3 ?

**Réponse / décision :** À compléter
**Impact :** K04, K16, branding P3, configuration Cloudinary
**Statut :** En attente

### Sauvegarde et menus précédents

**P1-10 — Moment de la sauvegarde :** La sauvegarde est-elle déclenchée uniquement par une action explicite du restaurateur, ou certaines modifications doivent-elles être sauvegardées automatiquement ?

**Réponse / décision :** À compléter
**Impact :** K21–K25, interface et appels API
**Statut :** En attente

**P1-11 — Création d'un menu :** À quel moment un nouveau menu devient-il un menu enregistré : au premier clic sur « Enregistrer », après la première catégorie ou selon un autre événement ?

**Réponse / décision :** À compléter
**Impact :** K21–K24, état initial et parcours de création
**Statut :** En attente

**P1-12 — Date de la liste :** Dans « Mes menus », faut-il afficher la date de création du menu ou la date de sa dernière modification ?

**Réponse / décision :** À compléter
**Impact :** K04, K23, libellé et tri de la liste
**Statut :** En attente

**P1-13 — Suppression des photos :** Lorsqu'un menu ou un plat est supprimé, les images associées doivent-elles aussi être supprimées de Cloudinary, ou conservées pour une éventuelle réutilisation ?

**Réponse / décision :** À compléter
**Impact :** K16, K26, stockage et cycle de vie des médias
**Statut :** En attente

### Export PDF

**P1-14 — Format et usage :** Le PDF est-il destiné principalement à l'impression ou à la consultation numérique ? Un format est-il imposé (par exemple A4 portrait ou paysage) ?

**Réponse / décision :** À compléter
**Impact :** K28–K29, dimensions et résolution du rendu
**Statut :** En attente

**P1-15 — Pagination et marges :** Pour un menu de plusieurs pages, quelles règles de pagination, marges ou zones de sécurité l'imprimeur exige-t-il ?

**Réponse / décision :** À compléter
**Impact :** K28, prototype et critères de qualité
**Statut :** En attente

**P1-16 — Fidélité visuelle :** La priorité est-elle de conserver les styles sélectionnés (typographie et couleurs) tout en garantissant la lisibilité, ou des contraintes précises de rendu d'impression doivent-elles primer ? Une reproduction strictement identique pixel par pixel à l'aperçu n'est pas présumée.

**Réponse / décision :** À compléter
**Impact :** K20, K28–K29, choix de la solution d'export
**Statut :** En attente

### Commande d'impression et informations du dashboard

**P1-17 — URL de commande :** Quelle est l'URL officielle du back-office Qwenta destiné à la commande d'impression ?

**Réponse / décision :** À compléter
**Impact :** K30, configuration du front-end
**Statut :** En attente

**P1-18 — Authentification au back-office :** Le restaurateur devra-t-il se connecter séparément au back-office, ou existe-t-il une authentification commune à Menu Maker ?

**Réponse / décision :** À compléter
**Impact :** K30, intégration et parcours utilisateur
**Statut :** En attente

**P1-19 — Articles du blog :** Quelle source doit fournir les trois derniers articles du blog Qwenta (API, flux RSS, données fournies par Qwenta ou autre) ?

**Réponse / décision :** À compléter
**Impact :** dashboard, intégration et mise à jour des articles
**Statut :** En attente

**P1-20 — Contraintes d'hébergement :** Qwenta impose-t-elle un hébergeur, une région de stockage, un fournisseur d'e-mails ou un budget maximal pour les services externes ?

**Réponse / décision :** À compléter
**Impact :** architecture, déploiement, données et coûts
**Statut :** En attente

## Questions complémentaires — P2 et P3

### Instagram — P2/P3

La User Story prévoit des images carrées et une redirection, mais la méthode de partage reste à préciser.

**P2-01 — Mode de partage :** Le restaurateur télécharge-t-il les images pour les publier lui-même, ou une publication directe sur Instagram est-elle attendue ?

**Réponse / décision :** À compléter
**Impact :** génération des images, intégration et autorisations Instagram
**Statut :** En attente

**P2-02 — Nombre d'images :** Combien d'images carrées faut-il générer par menu, et selon quelle règle de découpage ?

**Réponse / décision :** À compléter
**Impact :** génération et pagination des visuels
**Statut :** En attente

**P2-03 — Prévisualisation :** Le restaurateur doit-il pouvoir prévisualiser et choisir les images avant de les télécharger ou de les partager ?

**Réponse / décision :** À compléter
**Impact :** interface et parcours Instagram
**Statut :** En attente

### Deliveroo — P2/P3

**P2-04 — Nature de la connexion :** La simple redirection vers Deliveroo est-elle suffisante, ou le menu doit-il être transmis automatiquement au compte Deliveroo du restaurateur ? Une transmission constituerait une intégration supplémentaire, non prévue par les tickets actuels.

**Réponse / décision :** À compléter
**Impact :** périmètre, intégration et éventuels nouveaux tickets
**Statut :** En attente

### Compte utilisateur — P2

**P2-05 — Adresses e-mail :** Comment une adresse secondaire est-elle ajoutée et vérifiée ? Le changement d'adresse principale nécessite-t-il une confirmation par e-mail ?

**Réponse / décision :** À compléter
**Impact :** User Story « Infos utilisateur », sécurité et modèle du compte
**Statut :** En attente

### Tarifs et mentions légales

**P2-06 — Page des tarifs :** Quelle est l'URL définitive de la page des tarifs de Qwenta ?

**Réponse / décision :** À compléter
**Impact :** configuration du lien externe et landing page
**Statut :** En attente

**P2-07 — Mentions légales :** Qui fournit le texte définitif des mentions légales et qui est responsable de leur mise à jour ?

**Réponse / décision :** À compléter
**Impact :** contenu et maintenance de la page légale
**Statut :** En attente

### Branding restaurateur — P3

**P3-01 — Logo :** Quels formats, dimensions et limites de taille sont attendus pour le logo de l'établissement ?

**Réponse / décision :** À compléter
**Impact :** formulaire, validation et stockage du logo
**Statut :** En attente

**P3-02 — Couleurs :** Le restaurateur peut-il choisir librement les couleurs de base ou doit-il utiliser une palette prédéfinie ?

**Réponse / décision :** À compléter
**Impact :** interface de personnalisation et règles de contraste
**Statut :** En attente

## Questions transversales à arbitrer

Ces questions peuvent avoir un impact sur le modèle de données ou le périmètre. Elles ne sont à traiter avant le premier développement que si les User Stories ou les maquettes les impliquent.

**T-01 — Établissements :** Un compte restaurateur peut-il gérer plusieurs établissements, chacun avec ses propres menus et son identité visuelle ?

**Réponse / décision :** À compléter
**Impact :** modèle de données, autorisations, menus et branding
**Statut :** En attente

**T-02 — Ordre des éléments :** Le restaurateur doit-il pouvoir réorganiser les catégories et les plats ? L'ordre choisi doit-il être conservé à la sauvegarde et dans les exports ?

**Réponse / décision :** À compléter
**Impact :** éditeur, modèle de données, aperçu et export
**Statut :** En attente

**T-03 — Visibilité des menus :** Les menus restent-ils privés dans le compte du restaurateur, ou une consultation publique par URL est-elle prévue ?

**Réponse / décision :** À compléter
**Impact :** accès, sécurité, partage et routes publiques
**Statut :** En attente

**T-04 — Nombre de menus :** Une limite de menus enregistrés par compte est-elle prévue ?

**Réponse / décision :** À compléter
**Impact :** règles produit, stockage et interface
**Statut :** En attente

## Décisions déjà inscrites dans les tickets

- Les réglages de typographie et de couleur sont sauvegardés avec le menu et restaurés lors de son ouverture (K22 et K24) ; ils ne sont donc pas repris comme question ouverte.
- K06 propose un lien d'authentification à usage unique, valable 15 minutes. P1-01 demande confirmation de cette proposition, sans la présenter comme une décision déjà validée par le PO.
- Les catégories/plats et les URL externes ne doivent pas être considérés comme des fonctionnalités ou destinations supplémentaires tant que le PO ne les a pas confirmés ; toute extension du périmètre devra être reportée dans les User Stories et le Kanban.

## Suivi des décisions

Pour chaque question, consigner la réponse et mettre à jour les documents touchés :

- **Question :** identifiant et sujet à clarifier.
- **Réponse / décision du PO :** décision ou précision apportée.
- **Impact :** User Story, spécifications techniques, Kanban ou plusieurs de ces documents.
- **Statut :** En attente, clarifié ou décision à revoir.

Les réponses doivent être reportées dans les documents concernés afin de conserver la cohérence entre les User Stories, les spécifications techniques et le Kanban. Les questions P2/P3 peuvent être traitées lors d'un échange ultérieur ; les questions P1 doivent être privilégiées avant de figer les choix techniques du premier périmètre.
