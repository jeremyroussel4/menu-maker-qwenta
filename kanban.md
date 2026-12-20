# Kanban

Découper chaque User Story en tâches techniques décrivant le « comment » du point de vue développeur. Le tableau couvre l'ensemble du périmètre : K01 à K30 pour les critères P1, K31 à K41 pour les stories P2, K42 et K43 pour la story P3. Les cartes sont réparties dans les quatre colonnes ci-dessous. Une section visuelle ne correspond donc pas automatiquement à une carte.

## Répartition prévisionnelle des sprints

Les étiquettes Sprint 1 à 7 du tableau Trello regroupent les cartes ci-dessous. Cette répartition est une prévision, pas un compte rendu de sprints réalisés. Les durées de deux semaines sont des hypothèses à recalibrer après un premier sprint réel. Le découpage privilégie les dépendances et un résultat fonctionnel par sprint, pas l'équilibrage arithmétique des points. Le Sprint 2 atteint 30 Story Points ; cette charge est à examiner avant son lancement, sans déplacer un ticket au détriment de la cohérence fonctionnelle.

| Sprint | Résultat attendu | Cartes | Story Points | Durée estimée |
|---|---|---|---:|---|
| Sprint 1 — Socle et connexion | Un restaurateur peut créer son compte ou se connecter par e-mail. | K01–K07 | 24 | 2 semaines |
| Sprint 2 — Premier menu | Un restaurateur connecté peut créer des catégories et enregistrer plusieurs plats pour composer un premier menu. | K08–K15 | 30 | 2 semaines |
| Sprint 3 — Aperçu et personnalisation | Le restaurateur peut prévisualiser son menu et en personnaliser l'apparence. | K16–K20 | 17 | 2 semaines |
| Sprint 4 — Gestion des menus | Le restaurateur peut enregistrer, retrouver, ouvrir, modifier, supprimer ou créer un menu. | K21–K27 | 24 | 2 semaines |
| Sprint 5 — Export et diffusion | Le restaurateur peut exporter son menu et accéder aux options de diffusion. | K28–K35 | 23 | 2 semaines |
| Sprint 6 — Compte restaurateur | Le restaurateur peut se déconnecter et gérer les informations de son compte. | K36–K39 | 13 | 2 semaines |
| Sprint 7 — Espace restaurant | Le restaurateur retrouve son tableau de bord et peut personnaliser l'identité de son établissement. | K40–K43 | 18 | 2 semaines |
| **Total** | — | **K01–K43** | **149** | **14 semaines** |

Les sprints 2 à 7 restent à valider avec le Product Owner. Les Story Points expriment un effort relatif, pas des jours de travail.

## À faire

K01 à K30 découlent des critères d'acceptation P1. K31 à K43 découpent les stories P2 et P3 avec la même structure. Le périmètre vient des spécifications fonctionnelles. L'application est prévue pour l'ordinateur uniquement. Estimations Fibonacci initiales à recalibrer par l'équipe ; attribution provisoire à Jérémy Roussel, auteur du document.

### K01 — Initialiser l'application Vue 3

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 3
- **Priorité :** P1 — socle des interfaces P1.
- **Dépendances :** Aucune.
- **Maquette :** Sans objet — initialisation.

### User story

En tant qu'internaute qui ne connaît pas forcément Menu Maker, je veux comprendre l'utilité de l'application, afin de savoir si elle répond à mon besoin.

**User Story d'origine :** [Landing non connectée](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=e7d6d437213082a38b9a8172a484b341).

### Description

Initialiser le projet front-end avec Vue.js 3 et Vite afin de disposer d'une base fonctionnelle pour développer les interfaces de Qwenta. Ce ticket prépare le socle technique ; la réalisation de la landing page est traitée dans K08.

### Critères d'acceptation

- [ ] Étant donné le projet front-end initialisé, lorsque la commande `npm run dev` est lancée, alors le serveur de développement Vite démarre sans erreur.
- [ ] Étant donné le serveur de développement démarré, lorsque son URL est ouverte dans un navigateur, alors le composant racine `App.vue` s'affiche sans erreur JavaScript dans la console.
- [ ] Le fichier `package.json` déclare Vue.js 3 et Vite comme dépendances et contient le script de démarrage `dev`.

### Sous-tâches

- [ ] Initialiser le projet Vue.js 3 avec Vite et installer les dépendances.
- [ ] Vérifier le point d'entrée `src/main.js` et le composant racine `src/App.vue`.
- [ ] Créer les dossiers `components/`, `views/` et `assets/` dans `src/`.
- [ ] Lancer `npm run dev` et vérifier l'affichage dans un navigateur.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3, Vite, JavaScript, HTML et CSS.
- **Composant, endpoint API ou données :** `src/main.js` initialise l'application Vue et monte `src/App.vue`.
- **Contraintes :** aucune maquette ni fonctionnalité métier à développer dans ce ticket.
- **Document technique :** [Choix technologiques](specifications-techniques-modele.md#i-choix-technologiques).

### K02 — Initialiser l'API REST Express

- **Développeur :** Jérémy Roussel — Back-end
- **Story Points :** 3
- **Priorité :** P1 — socle des fonctionnalités serveur.
- **Dépendances :** Aucune.
- **Maquette :** Sans objet — API.

### User story

En tant qu'utilisateur de Menu Maker, je veux que l'application puisse communiquer avec un serveur, afin que mes demandes puissent être traitées.

**User Story d'origine :** [Page login](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=cf16d43721308212b1a381b49fc7d5d3).

### Description

Mettre en place un serveur avec Node.js et Express afin de fournir une API REST qui recevra les requêtes du front-end Vue.js et préparera les futurs échanges avec la base de données. Ce ticket couvre le démarrage du serveur et sa route de santé ; le parcours de connexion sera traité séparément.

### Critères d'acceptation

- [ ] Étant donné le projet back-end configuré, lorsque la commande `npm start` est lancée, alors le serveur Express démarre sans erreur.
- [ ] Étant donné une variable d'environnement `PORT` définie, lorsque le serveur démarre, alors il écoute sur ce port ; si elle est absente, le port local `3000` est utilisé.
- [ ] Étant donné le serveur démarré, lorsque `GET /api/health` est appelée, alors l'API renvoie le statut HTTP `200` et le JSON `{"status":"ok"}`.
- [ ] Étant donné le serveur arrêté, lorsque la commande de démarrage est relancée, alors le serveur redémarre et la route de santé répond à nouveau.

### Sous-tâches

- [ ] Initialiser le projet back-end Node.js et installer Express.
- [ ] Créer le point d'entrée de l'application et le démarrage du serveur.
- [ ] Configurer le script `npm start` et l'écoute sur `process.env.PORT` avec le port local `3000` par défaut.
- [ ] Créer la route `GET /api/health` avec une réponse JSON.
- [ ] Tester le démarrage, la réponse de la route et le redémarrage du serveur.

### Spécifications techniques

- **Outils ou librairies :** Node.js et Express.
- **Composant, endpoint API ou données :** application Express et endpoint `GET /api/health`.
- **Contraintes :** API REST sur HTTP ; réponses au format JSON ; port configurable par variable d'environnement, avec `3000` comme valeur locale par défaut.
- **Document technique :** [Liens avec le back-end](specifications-techniques-modele.md#ii-liens-avec-le-back-end).
- **Documentation de référence :** [Express — Installing](https://expressjs.com/en/starter/installing.html).

### K03 — Connecter l'API à PostgreSQL

- **Développeur :** Jérémy Roussel — Back-end
- **Story Points :** 2
- **Priorité :** P1 — nécessaire à la sauvegarde et à la récupération des comptes et des menus.
- **Dépendances :** K02 — Initialiser l'API REST Express.
- **Maquette :** Sans objet — base de données.

### User story

En tant que restaurateur, je veux que les données de mon compte et de mes menus puissent être enregistrées dans PostgreSQL, afin de les retrouver lors de mes prochaines utilisations.

**User Story d'origine :** [Menus précédents](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=a5b6d437213082b9b39d01a596d3a122).

### Description

Configurer la connexion entre le serveur Express et PostgreSQL afin que l'API puisse accéder aux données de l'application. Le serveur ne commencera à écouter les requêtes qu'après une connexion réussie ; la modélisation des données et les opérations sur les comptes et les menus seront traitées dans des tickets distincts.

### Critères d'acceptation

- [ ] Étant donné une variable d'environnement `DATABASE_URL` valide, lorsque le serveur démarre, alors il établit la connexion à PostgreSQL et inscrit un message de succès explicite dans les logs.
- [ ] L'URI de connexion et ses identifiants sont lus depuis l'environnement et ne sont ni inscrits dans le code source ni versionnés dans Git.
- [ ] Étant donné une URI invalide ou une base de données inaccessible, lorsque le serveur démarre, alors l'erreur est signalée clairement, le processus se termine avec un code d'échec et le serveur HTTP ne commence pas à écouter.
- [ ] Un fichier `.env.example` documente la variable attendue sans contenir d'identifiant réel, et le fichier `.env` local est ignoré par Git.

### Sous-tâches

- [ ] Installer le pilote `pg` pour Node.js et `dotenv`.
- [ ] Ajouter la configuration `DATABASE_URL` et un fichier `.env.example` avec une URL fictive, par exemple `postgresql://user:password@localhost:5432/menu_maker`.
- [ ] Vérifier que `.env` est exclu du contrôle de version dans le `.gitignore` du back-end.
- [ ] Configurer le pool de connexions PostgreSQL avec `DATABASE_URL` et établir la connexion avant de démarrer l'écoute HTTP du serveur Express.
- [ ] Signaler explicitement l'échec de connexion et empêcher le serveur de démarrer sans base de données.
- [ ] Tester le démarrage avec une URI valide puis une URI invalide ou une base indisponible.

### Spécifications techniques

- **Outils ou librairies :** Node.js, Express, `pg` (node-postgres) et `dotenv`.
- **Composant, endpoint API ou données :** pool de connexions PostgreSQL configuré avec `process.env.DATABASE_URL`.
- **Contraintes :** ne pas versionner `.env` ni exposer d'identifiants ; le serveur n'écoute qu'après une connexion réussie.
- **Document technique :** [Liens avec le back-end](specifications-techniques-modele.md#ii-liens-avec-le-back-end).
- **Documentation de référence :** [node-postgres — Connecting](https://node-postgres.com/features/connecting).

### K04 — Définir les données des comptes et des menus

- **Développeur :** Jérémy Roussel — Back-end
- **Story Points :** 5
- **Priorité :** P1 — définit les données nécessaires à la création et à la récupération des menus.
- **Dépendances :** K03 — Connecter l'API à PostgreSQL.
- **Maquette :** Sans objet — données.

### User story

En tant que restaurateur, je veux organiser les plats de mes menus en catégories et retrouver mes menus associés à mon compte, afin de construire et gérer mes menus.

**User Stories d'origine :** [Création de plat](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=0786d437213083f9ba3d011ee2802885) et [Menus précédents](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=a5b6d437213082b9b39d01a596d3a122).

### Description

Définir et mettre en place le schéma relationnel PostgreSQL pour les comptes, les jetons d'authentification, les menus, les catégories et les plats. Relier les tables avec des clés étrangères lorsque nécessaire, associer chaque menu à son propriétaire et documenter les règles de validation et d'intégrité. Les endpoints de création et de récupération seront réalisés dans des tickets distincts.

### Critères d'acceptation

- [ ] Les tables `users`, `auth_tokens`, `menus`, `categories` et `dishes` ainsi que leurs colonnes, types SQL et clés étrangères sont définis et documentés.
- [ ] Chaque ligne de `menus` possède un identifiant de propriétaire (`owner_id`) référençant `users.id` et une date de création ; un index permet de retrouver les menus d'un propriétaire.
- [ ] Un menu peut contenir plusieurs catégories, et chaque catégorie plusieurs plats, au moyen de relations par clés étrangères.
- [ ] Chaque plat contient les champs `name`, `price` et `description`, et peut avoir une référence à sa photo hébergée sur Cloudinary. La photo n'est pas obligatoire.
- [ ] Les champs obligatoires, types, contraintes et règles de validation sont documentés et appliqués aux tables.
- [ ] Les clés étrangères empêchent les catégories ou plats orphelins ; la suppression d'un menu entraîne celle de ses catégories et plats associés.
- [ ] Un exemple de menu valide satisfait les contraintes ; un enregistrement incomplet ou dont le prix est invalide est refusé.

### Sous-tâches

- [ ] Identifier les champs et types nécessaires aux comptes, jetons d'authentification, menus, catégories et plats à partir des User Stories.
- [ ] Définir les tables `users`, `auth_tokens`, `menus`, `categories` et `dishes`, leurs colonnes et leurs relations.
- [ ] Définir les clés étrangères entre utilisateurs et menus, menus et catégories, catégories et plats.
- [ ] Définir les champs obligatoires et les règles de validation, notamment pour le nom, le prix et la référence de photo.
- [ ] Configurer les contraintes SQL et l'index nécessaire pour retrouver les menus par propriétaire.
- [ ] Vérifier le schéma avec des enregistrements valides et des tentatives de données invalides ou orphelines.

### Spécifications techniques

- **Outils ou librairies :** PostgreSQL et `pg` (node-postgres) pour Node.js.
- **Composant, endpoint API ou données :** tables `users`, `auth_tokens`, `menus`, `categories` et `dishes` ; `menus.owner_id` référence `users.id`, `categories.menu_id` référence `menus.id` et `dishes.category_id` référence `categories.id`.
- **Contraintes :** utiliser des identifiants UUID, des clés étrangères et des contraintes adaptées ; supprimer en cascade les catégories d'un menu supprimé et les plats d'une catégorie supprimée ; stocker les références Cloudinary lorsqu'une photo existe, pas les fichiers image ; exécuter dans une transaction les écritures portant sur plusieurs tables.
- **Document technique :** [PostgreSQL — contraintes](https://www.postgresql.org/docs/current/ddl-constraints.html).

### K05 — Créer le formulaire de connexion par e-mail

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 3
- **Priorité :** P1 — la connexion et la création de compte sont requises.
- **Dépendances :** K01 — Initialiser l'application Vue 3.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).

### User story

En tant que restaurateur, je veux saisir mon adresse e-mail dans le formulaire de connexion, afin de lancer la connexion à mon compte ou la création de mon compte.

**User Stories d'origine :** [Page login](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=cf16d43721308212b1a381b49fc7d5d3) — se connecter ou créer automatiquement un compte par e-mail.

### Description

Développer avec Vue.js la modale de connexion permettant au restaurateur de saisir et vérifier le format de son adresse e-mail. Ce ticket couvre l'interface et sa validation côté client ; l'envoi du courriel d'authentification est traité dans K06 et le raccordement du formulaire à ce parcours dans K07.

### Critères d'acceptation

- [ ] Étant donné la page de connexion affichée, lorsque l'utilisateur ouvre le formulaire, alors la modale de connexion apparaît conformément à la maquette Figma.
- [ ] Étant donné la modale ouverte, lorsque l'utilisateur la parcourt au clavier, alors le focus reste dans la modale, peut être déplacé entre ses contrôles et retourne au déclencheur lorsqu'elle est fermée.
- [ ] Étant donné la modale ouverte, lorsque l'utilisateur saisit une adresse e-mail au format invalide, alors un message d'erreur compréhensible est affiché et le formulaire ne peut pas être validé.
- [ ] Étant donné une adresse e-mail au format valide, lorsque l'utilisateur la saisit, alors le champ l'accepte sans afficher d'erreur de format.
- [ ] Le champ e-mail possède un libellé visible associé, un type `email` et peut recevoir le focus au clavier.

### Sous-tâches

- [ ] Examiner la modale et ses états dans la maquette Figma.
- [ ] Créer un composant Vue dédié à la modale de connexion.
- [ ] Construire la structure et les contrôles de la modale conformément à la maquette.
- [ ] Ajouter le champ e-mail avec son libellé et la validation du format côté client.
- [ ] Gérer l'ouverture, la fermeture et le comportement du focus au clavier.
- [ ] Vérifier l'affichage et les états de validation dans le navigateur.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3, JavaScript, HTML et CSS.
- **Composant, endpoint API ou données :** composant Vue réutilisable de modale de connexion ; aucun appel API dans ce ticket.
- **Contraintes :** champ de type `email` avec libellé associé ; navigation au clavier et gestion cohérente du focus ; respecter la maquette Figma.
- **Document technique :** [Accessibilité](specifications-techniques-modele.md#iv-accessibilité).
- **Référence visuelle :** [Maquette Figma — connexion](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).

### K06 — Implémenter le parcours d'authentification par e-mail

- **Développeur :** Jérémy Roussel — Back-end
- **Story Points :** 5
- **Priorité :** P1 — permet de se connecter et de créer un compte.
- **Dépendances :** K02 — Initialiser l'API REST Express ; K03 — Connecter l'API à PostgreSQL ; K04 — Définir les données des comptes et des menus.
- **Maquette :** Sans objet — API.

### User story

En tant que restaurateur, je veux recevoir un lien par e-mail pour me connecter ou confirmer la création de mon compte, afin d'accéder à Menu Maker sans mot de passe.

**User Stories d'origine :** [Page login](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=cf16d43721308212b1a381b49fc7d5d3) — se connecter avec un compte existant ou créer automatiquement un compte avec son adresse e-mail.

### Description

Développer le parcours d'authentification par lien envoyé par e-mail. L'API reçoit une adresse et envoie un lien de connexion pour un compte existant ou un lien de confirmation pour une nouvelle adresse. À la validation d'un jeton temporaire, elle authentifie l'utilisateur ou crée son compte puis l'authentifie. Le service d'envoi d'e-mails doit pouvoir être remplacé par configuration ; l'interface et son raccordement sont traités dans K05 et K07.

### Critères d'acceptation

- [ ] Étant donné une adresse e-mail valide, lorsque `POST /api/auth/request` est appelée, alors l'adresse est normalisée et l'API envoie un lien de connexion si le compte existe, ou un lien de confirmation si le compte n'existe pas.
- [ ] La réponse de `POST /api/auth/request` ne révèle pas si l'adresse correspond à un compte ; l'échec du service d'envoi est signalé sans retourner une réponse de succès trompeuse.
- [ ] Chaque lien contient un jeton généré de manière sécurisée, à usage unique et valide pendant 15 minutes ; seule son empreinte est conservée en base.
- [ ] Étant donné un jeton de confirmation valide pour une nouvelle adresse, lorsque `POST /api/auth/verify` est appelée, alors le compte est créé dans PostgreSQL et une session authentifiée est établie.
- [ ] Étant donné un jeton de connexion valide pour un compte existant, lorsque `POST /api/auth/verify` est appelée, alors une session authentifiée est établie pour ce compte.
- [ ] Étant donné un jeton inconnu, expiré ou déjà utilisé, lorsque `POST /api/auth/verify` est appelée, alors l'authentification est refusée et aucune session n'est établie.
- [ ] Les identifiants du fournisseur d'e-mails et la durée de validité sont configurés par variables d'environnement ; changer de fournisseur ne nécessite pas de modifier la logique métier d'authentification.

### Sous-tâches

- [ ] Définir `POST /api/auth/request` pour recevoir et valider une adresse e-mail.
- [ ] Rechercher le compte existant et choisir le modèle de courriel de connexion ou de confirmation.
- [ ] Générer un jeton aléatoire sécurisé, enregistrer son empreinte et sa date d'expiration dans PostgreSQL.
- [ ] Définir `POST /api/auth/verify` pour vérifier l'empreinte, l'expiration et l'usage unique du jeton.
- [ ] Créer le compte dans PostgreSQL uniquement après validation d'un lien de confirmation valide.
- [ ] Établir la session de l'utilisateur après validation d'un lien de connexion ou de confirmation.
- [ ] Isoler l'envoi derrière un service configurable et charger ses identifiants depuis l'environnement.
- [ ] Gérer explicitement les erreurs d'envoi et les jetons invalides, expirés ou déjà utilisés.
- [ ] Tester les parcours compte existant, nouvelle inscription, jeton invalide, expiré, réutilisé et échec du fournisseur d'e-mails.

### Spécifications techniques

- **Outils ou librairies :** Node.js, Express et `pg` (node-postgres) pour Node.js.
- **Composant, endpoint API ou données :** `POST /api/auth/request` et `POST /api/auth/verify` ; comptes enregistrés dans PostgreSQL et jetons temporaires stockés sous forme d'empreinte.
- **Contraintes :** jetons à usage unique, durée de vie de 15 minutes, vérification côté serveur ; ne pas exposer les jetons ni les secrets du fournisseur dans les logs ou le dépôt.
- **E-mails :** service d'envoi abstrait derrière une configuration de fournisseur ; identifiants conservés dans les variables d'environnement.
- **Session :** établir la session authentifiée selon le mécanisme serveur sécurisé retenu par le projet.
- **Document technique :** [Authentification](specifications-techniques-modele.md#ii-liens-avec-le-back-end).

### K07 — Relier le formulaire au parcours de connexion

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 3
- **Priorité :** P1 — complète la User Story de connexion.
- **Dépendances :** K05 — Créer le formulaire de connexion par e-mail ; K06 — Implémenter le parcours d'authentification par e-mail.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).

### User story

En tant que restaurateur, je veux envoyer mon adresse e-mail depuis le formulaire de connexion, afin de recevoir le lien nécessaire pour accéder à mon compte ou le créer.

**User Stories d'origine :** [Page login](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=cf16d43721308212b1a381b49fc7d5d3) — se connecter avec un compte existant ou créer automatiquement un compte par e-mail.

### Description

Relier le formulaire Vue.js au endpoint `POST /api/auth/request` défini dans K06. Transmettre l'adresse saisie, présenter les états de chargement, de confirmation et d'erreur, et fournir un lien d'aide vers l'adresse de support configurée. Le message de confirmation reste générique et ne révèle pas si l'adresse est déjà associée à un compte.

### Critères d'acceptation

- [ ] Étant donné une adresse e-mail valide, lorsque le formulaire est soumis, alors le client envoie une requête `POST /api/auth/request` avec l'adresse au format JSON.
- [ ] Étant donné que la requête est en cours, lorsque l'utilisateur attend la réponse, alors un indicateur de chargement est visible et une nouvelle soumission est empêchée.
- [ ] Étant donné une réponse de succès de l'API, lorsque le traitement se termine, alors un message générique indique que la demande a été prise en compte et qu'un e-mail sera envoyé si elle peut être traitée, sans révéler l'existence d'un compte.
- [ ] Étant donné une erreur de l'API ou du réseau, lorsque la requête échoue, alors un message explicite est affiché et le formulaire peut être soumis à nouveau.
- [ ] Étant donné une adresse invalide, lorsque l'utilisateur soumet le formulaire, alors la validation de K05 empêche l'envoi de la requête.
- [ ] Le lien « Besoin d'aide » ouvre un nouveau message via `mailto:` vers l'adresse définie par la configuration publique `VITE_SUPPORT_EMAIL`.
- [ ] Aucun identifiant ni secret du fournisseur d'e-mails n'est inclus dans le code ou la configuration du client.

### Sous-tâches

- [ ] Connecter le formulaire au endpoint `POST /api/auth/request` et transmettre l'adresse au format JSON.
- [ ] Configurer l'URL de base de l'API depuis `VITE_API_BASE_URL`.
- [ ] Gérer les états de requête : chargement, succès, erreur réseau ou réponse d'erreur.
- [ ] Désactiver la soumission pendant le chargement et permettre une nouvelle tentative après un échec.
- [ ] Afficher un message de confirmation générique compatible avec la réponse de K06.
- [ ] Configurer le lien `mailto:` à partir de `VITE_SUPPORT_EMAIL`.
- [ ] Vérifier le parcours avec une réponse réussie, une erreur API, une erreur réseau et une saisie invalide.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3, JavaScript et client HTTP du projet.
- **Composant, endpoint API ou données :** formulaire de K05 ; `POST /api/auth/request` avec un corps JSON contenant `email`.
- **Configuration publique :** `VITE_API_BASE_URL` pour l'API et `VITE_SUPPORT_EMAIL` pour le lien d'aide ; ces valeurs sont visibles côté client et ne doivent contenir aucun secret.
- **Contraintes :** présenter un état de chargement et des retours accessibles ; le message de succès ne doit pas révéler si l'adresse possède un compte.
- **Document technique :** [Authentification](specifications-techniques-modele.md#ii-liens-avec-le-back-end).

### K08 — Construire la landing page publique

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 5
- **Priorité :** P1 — User Story prioritaire de la page d'accueil.
- **Dépendances :** K01 — Initialiser l'application Vue 3.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).

### User story

En tant qu'internaute qui ne connaît pas forcément Menu Maker, je veux comprendre l'utilité de l'application, afin de savoir si elle répond à mon besoin.

**User Story d'origine :** [Landing non connectée](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=e7d6d437213082a38b9a8172a484b341).

### Description

Développer la page d'accueil publique de Qwenta avec Vue.js. Présenter la bannière, la personnalisation du menu et les explications étape par étape conformément à la maquette Figma, afin qu'un visiteur comprenne l'utilité de Menu Maker. La page doit être consultable sans authentification.

### Critères d'acceptation

- [ ] Étant donné un visiteur non connecté, lorsque la page d'accueil est ouverte, alors la landing page est accessible sans redirection vers la connexion.
- [ ] La page contient une bannière, une section consacrée à la personnalisation du menu et une section présentant les explications étape par étape.
- [ ] Le contenu et l'ordre des trois sections correspondent à la maquette Figma.
- [ ] Étant donné un écran d'ordinateur, lorsque la page est consultée, alors les trois sections restent lisibles, conformément à la maquette desktop.

### Sous-tâches

- [ ] Examiner la maquette Figma et relever le contenu, l'ordre et les ressources visuelles des trois sections.
- [ ] Créer la vue Vue.js de la landing page publique.
- [ ] Développer la section bannière selon la maquette.
- [ ] Développer la section sur la personnalisation du menu.
- [ ] Développer la section des explications étape par étape.
- [ ] Mettre en forme les sections pour la maquette ordinateur.
- [ ] Vérifier l'accès sans authentification et l'affichage sur ordinateur.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3, JavaScript, HTML et CSS.
- **Composant, endpoint API ou données :** vue de landing page et composants dédiés à ses sections ; aucune API métier requise par ce ticket.
- **Contraintes :** page publique sans authentification ; ordinateur uniquement, pas de version mobile ; respecter le contenu et l'ordre de la maquette Figma.
- **Référence visuelle :** [Maquette Figma — landing page](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).

### K09 — Créer la modale de nouvelle catégorie

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 3
- **Priorité :** P1 — création de catégories requise pour composer un menu.
- **Dépendances :** K01 — Initialiser l'application Vue 3.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).

### User story

En tant que restaurateur inscrit, je veux renseigner une catégorie de plat (par exemple « Entrées » ou « Plats »), afin d'organiser les plats de mon menu.

**User Story d'origine :** [Catégorie de plat](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=ec16d4372130825e80650164a9d3d47f).

### Description

Créer une modale Vue.js qui permet au restaurateur de saisir et valider le nom d'une catégorie de plats. À la validation, le composant transmet le nom nettoyé au composant parent ; l'enregistrement en base et l'appel API sont traités séparément dans K10.

### Critères d'acceptation

- [ ] Étant donné l'interface de création de menu, lorsque le restaurateur sélectionne l'action d'ajout de catégorie, alors la modale dédiée s'ouvre.
- [ ] La modale présente un champ clairement libellé permettant de saisir le nom de la catégorie et des actions pour valider ou annuler.
- [ ] Étant donné un champ vide ou ne contenant que des espaces, lorsque le restaurateur tente de valider, alors la validation est refusée et un message lui indique de saisir un nom.
- [ ] Étant donné un nom de catégorie non vide, lorsque le restaurateur valide, alors la modale transmet au composant parent le nom sans espaces superflus et se ferme.
- [ ] Étant donné la modale ouverte, lorsque le restaurateur l'utilise au clavier, alors le champ et les actions restent accessibles et utilisables conformément à la maquette.
- [ ] L'annulation ou la fermeture de la modale ne transmet pas de catégorie au composant parent.

### Sous-tâches

- [ ] Examiner la modale et ses contrôles dans la maquette Figma.
- [ ] Créer un composant Vue réutilisable pour la modale de catégorie.
- [ ] Ajouter le champ de nom avec son libellé et la validation d'une saisie non vide.
- [ ] Implémenter les actions de validation, d'annulation et de fermeture.
- [ ] Transmettre le nom validé et nettoyé au composant parent sans appeler l'API.
- [ ] Vérifier l'utilisation de la modale au clavier sur la maquette ordinateur.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3, JavaScript, HTML et CSS.
- **Composant, endpoint API ou données :** composant réutilisable de modale ; transmettre au parent le nom de catégorie validé.
- **Contraintes :** maquette ordinateur ; ne pas enregistrer la catégorie ni appeler l'API dans ce ticket.
- **Référence visuelle :** [Maquette Figma — création de menu](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).

### K10 — Enregistrer une catégorie dans l'API

- **Développeur :** Jérémy Roussel — Back-end
- **Story Points :** 3
- **Priorité :** P1 — rend les catégories disponibles au restaurateur.
- **Dépendances :** K02, K03, K04.
- **Maquette :** Sans objet — API.

### User story

En tant que restaurateur inscrit, je veux créer, consulter et modifier les catégories d'un de mes menus, afin d'organiser les plats qui le composent.

**User Story d'origine :** [Catégorie de plat](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=ec16d4372130825e80650164a9d3d47f).

### Description

Développer les routes de l'API REST permettant de créer, récupérer et modifier une catégorie associée à un menu. Chaque opération doit vérifier les données reçues et l'autorisation du restaurateur sur le menu concerné.

### Critères d'acceptation

- [ ] Étant donné un restaurateur autorisé sur un menu, lorsqu'il envoie une catégorie valide, alors l'API l'enregistre dans PostgreSQL et renvoie la catégorie créée.
- [ ] Étant donné un restaurateur autorisé sur un menu, lorsqu'il demande les catégories de ce menu, alors l'API ne renvoie que les catégories qui lui sont associées.
- [ ] Étant donné une catégorie existante appartenant au menu, lorsqu'un restaurateur autorisé modifie ses données avec une requête valide, alors les changements sont enregistrés et renvoyés.
- [ ] Étant donné des données absentes, mal formées ou non conformes aux règles de validation, lorsque l'API reçoit la requête, alors elle la refuse avec un statut HTTP d'erreur client et une réponse JSON explicite.
- [ ] Étant donné un menu inexistant ou auquel le restaurateur n'a pas accès, lorsque celui-ci demande ou modifie ses catégories, alors l'API refuse l'opération sans divulguer ni modifier les données du menu.
- [ ] Une catégorie ne peut pas être consultée ou modifiée au moyen d'un identifiant de menu différent de celui auquel elle appartient.

### Sous-tâches

- [ ] Définir les routes REST de création, lecture et modification des catégories associées à un menu.
- [ ] Implémenter l'enregistrement d'une catégorie dans PostgreSQL conformément au modèle de données K04.
- [ ] Implémenter la récupération des catégories du menu demandé.
- [ ] Implémenter la modification d'une catégorie existante appartenant au menu.
- [ ] Valider les paramètres de route et le corps des requêtes selon les champs et règles définis dans K04.
- [ ] Vérifier, pour chaque opération, que l'utilisateur authentifié est propriétaire du menu et que la catégorie appartient à ce menu.
- [ ] Tester les cas valides, les données invalides, les ressources inexistantes et les accès non autorisés.

### Spécifications techniques

- **Outils ou librairies :** Node.js, Express et PostgreSQL selon la configuration et le modèle établis dans K02, K03 et K04.
- **Composant, endpoint API ou données :** routes REST pour créer une catégorie, lister celles d'un menu et modifier une catégorie par son identifiant ; associer chaque catégorie au menu correspondant.
- **Contraintes :** valider les données côté serveur ; appliquer le contrôle d'accès à chaque route ; ne permettre la modification que d'une catégorie appartenant au menu visé ; renvoyer des réponses JSON et des statuts HTTP cohérents.
- **Référence technique :** modèle des données défini dans K04 et documentation [Express — Routing](https://expressjs.com/en/guide/routing.html).

### K11 — Afficher, sélectionner et modifier une catégorie

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 3
- **Priorité :** P1 — sélectionner une catégorie existante et modifier cette catégorie sont requis.
- **Dépendances :** K09, K10.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).

### User story

En tant que restaurateur, je veux afficher et sélectionner une catégorie de mon menu, puis modifier la catégorie sélectionnée, afin d'organiser les plats de mon menu.

**User Story d'origine :** [Catégorie de plat](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=ec16d4372130825e80650164a9d3d47f).

### Description

Charger depuis l'API les catégories associées au menu courant, les présenter dans l'interface et permettre au restaurateur d'en sélectionner une. Le restaurateur peut modifier la catégorie sélectionnée ; après validation de la modification par l'API, l'interface affiche les données mises à jour.

### Critères d'acceptation

- [ ] Étant donné un menu courant, lorsque la vue des catégories est affichée, alors les catégories de ce menu sont récupérées depuis l'API K10.
- [ ] Étant donné que la récupération a réussi, alors les catégories reçues sont affichées dans l'interface.
- [ ] Étant donné une catégorie affichée, lorsque le restaurateur la sélectionne, alors elle devient la catégorie sélectionnée et son état est visuellement identifiable.
- [ ] Étant donné une catégorie sélectionnée, lorsque le restaurateur choisit de la modifier, alors l'interface permet de modifier ses données et de valider ou d'annuler la modification.
- [ ] Étant donné une modification valide, lorsque l'API confirme son enregistrement, alors l'interface affiche les données mises à jour et conserve la catégorie comme sélectionnée.
- [ ] Étant donné que l'API refuse une récupération ou une modification, alors l'interface indique l'échec et ne présente pas les données comme ayant été enregistrées.
- [ ] Étant donné un menu sans catégorie, alors l'interface présente un état vide compréhensible.

### Sous-tâches

- [ ] Récupérer auprès de l'API K10 les catégories associées au menu courant.
- [ ] Afficher les catégories récupérées et prévoir un état vide.
- [ ] Gérer dans l'état Vue la catégorie sélectionnée.
- [ ] Rendre la catégorie sélectionnée identifiable visuellement.
- [ ] Permettre de modifier la catégorie sélectionnée, puis de valider ou d'annuler la modification.
- [ ] Envoyer la modification à l'API K10 et actualiser la catégorie affichée après confirmation.
- [ ] Afficher les erreurs de récupération ou de modification sans perdre silencieusement les données saisies.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3, JavaScript, HTML et CSS.
- **Composant, endpoint API ou données :** composants de présentation et de sélection des catégories ; utiliser les routes de lecture et de modification définies dans K10 pour le menu courant.
- **Contraintes :** conserver l'identifiant de la catégorie sélectionnée ; n'afficher une modification comme enregistrée qu'après la confirmation de l'API ; gérer les états de chargement, vide et erreur.
- **Référence visuelle :** [Maquette Figma — Desktop](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).

### K12 — Créer la modale de saisie des plats

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 5
- **Priorité :** P1 — permet au restaurateur de commencer la saisie des plats de la catégorie choisie.
- **Dépendances :** K01, K11.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).

### User story

En tant que restaurateur, je veux ouvrir une modale dédiée depuis la catégorie sélectionnée, afin de commencer à saisir les plats de cette catégorie.

**User Story d'origine :** [Création de plat](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=0786d437213083f9ba3d011ee2802885).

### Description

Créer un composant Vue 3 de modale permettant d'accueillir le formulaire de saisie des plats de la catégorie sélectionnée. La modale doit rester dans la zone visible de l'écran, permettre le défilement indépendant de son contenu lorsqu'il dépasse la hauteur disponible et proposer une action dédiée pour la fermer.

### Critères d'acceptation

- [ ] Étant donné une catégorie sélectionnée, lorsque le restaurateur déclenche l'action de saisie des plats, alors la modale dédiée s'ouvre pour cette catégorie.
- [ ] La modale reste contenue dans la zone visible de l'écran, y compris lorsque la fenêtre est de faible hauteur.
- [ ] Étant donné que le contenu de la modale dépasse la hauteur disponible, alors son contenu peut défiler indépendamment de la page.
- [ ] Pendant le défilement, tous les champs et contrôles du formulaire restent accessibles et les valeurs déjà saisies sont conservées.
- [ ] Le défilement à l'intérieur de la modale ne ferme pas celle-ci.
- [ ] Une action dédiée permet de fermer la modale.
- [ ] La modale reste utilisable sur différentes tailles d'écran, conformément à la maquette Figma.

### Sous-tâches

- [ ] Examiner la modale de saisie des plats dans la maquette Figma.
- [ ] Créer le composant Vue 3 de la modale.
- [ ] Définir la structure de la modale et l'emplacement du formulaire de saisie.
- [ ] Limiter la hauteur de la modale à l'espace disponible et rendre son contenu défilant si nécessaire.
- [ ] Gérer l'ouverture depuis la catégorie sélectionnée et la fermeture par une action dédiée.
- [ ] Vérifier que les champs et les valeurs saisies restent accessibles pendant le défilement.
- [ ] Vérifier l'affichage sur différentes tailles d'écran.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3, JavaScript, HTML et CSS.
- **Composant, endpoint API ou données :** composant Vue de modale associé à la catégorie sélectionnée ; le formulaire et les champs détaillés sont définis dans K13.
- **Contraintes :** contenir la modale dans la zone visible ; faire défiler son contenu indépendamment si nécessaire ; conserver le formulaire monté et les données saisies lors du défilement ; ne pas fermer la modale lors d'un défilement intérieur.
- **Référence visuelle :** [Maquette Figma — Desktop](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).

### K13 — Ajouter les champs requis pour un plat

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 3
- **Priorité :** P1 — les informations du plat sont nécessaires pour sa création.
- **Dépendances :** K12.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).

### User story

En tant que restaurateur, je veux saisir le nom, le prix, la description et une photo pour un plat, afin de préparer sa création dans la catégorie sélectionnée.

**User Story d'origine :** [Création de plat](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=0786d437213083f9ba3d011ee2802885).

### Description

Ajouter au formulaire contenu dans la modale K12 les champs permettant de saisir et relire le nom, le prix et la description d'un plat, ainsi que de sélectionner une photo. Les valeurs sont gérées dans l'état réactif du formulaire ; la sélection du fichier reste distincte de sa référence de stockage, dont le téléversement est traité dans K16.

### Critères d'acceptation

- [ ] Le formulaire présente un champ clairement libellé pour saisir le nom du plat.
- [ ] Le formulaire présente un champ de prix adapté à une valeur numérique ; une valeur vide, non numérique ou négative est signalée comme invalide.
- [ ] Le formulaire présente un champ clairement libellé pour saisir la description du plat.
- [ ] Le formulaire permet de sélectionner un fichier image et indique quelle photo a été choisie.
- [ ] Le restaurateur peut relire les valeurs saisies et la photo sélectionnée avant de valider le formulaire.
- [ ] Les valeurs du nom, du prix, de la description et du fichier sélectionné restent disponibles dans l'état du formulaire lors des interactions avec les champs.
- [ ] Les saisies invalides sont signalées dans l'interface et ne sont pas présentées comme prêtes à être validées.
- [ ] La sélection d'une photo ne déclenche pas son téléversement ni la création du plat ; ces traitements sont couverts respectivement par K16 et K15.

### Sous-tâches

- [ ] Examiner les champs du formulaire de plat dans la maquette Figma.
- [ ] Créer les champs de saisie du nom et de la description.
- [ ] Ajouter un champ de prix numérique et contrôler les valeurs invalides.
- [ ] Ajouter un champ de sélection de photo et afficher le fichier choisi.
- [ ] Gérer les quatre valeurs de saisie dans l'état réactif du formulaire.
- [ ] Permettre au restaurateur de relire les informations et la photo avant validation.
- [ ] Vérifier les erreurs de saisie et le comportement dans la modale K12.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3, JavaScript, HTML et CSS.
- **Composant, endpoint API ou données :** champs du formulaire de plat dans la modale K12 ; valeurs réactives pour le nom, le prix, la description et le fichier photo sélectionné.
- **Contraintes :** valider les formats de base côté interface ; distinguer le fichier local choisi de sa référence de stockage ; ne pas téléverser la photo (K16) ni enregistrer le plat (K15) dans ce ticket.
- **Référence visuelle :** [Maquette Figma — Desktop](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).

### K14 — Ajouter plusieurs plats dans une catégorie

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 3
- **Priorité :** P1 — la story autorise autant de plats que souhaité.
- **Dépendances :** K12, K13.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).

### User story

En tant que restaurateur, je veux ajouter plusieurs plats à la même catégorie au cours du parcours de création, afin de préparer leur validation sans perdre les informations déjà saisies.

**User Story d'origine :** [Création de plat](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=0786d437213083f9ba3d011ee2802885).

### Description

Gérer dans l'interface une liste réactive de plats en cours de saisie pour la même catégorie. Chaque nouveau plat est ajouté à la liste sans remplacer les précédents ; à la validation, la liste complète est transmise au composant parent pour la suite du parcours.

### Critères d'acceptation

- [ ] Le restaurateur peut ajouter plusieurs plats à la catégorie sélectionnée au cours du même parcours.
- [ ] Chaque plat ajouté apparaît dans la liste des plats en cours de saisie.
- [ ] Les informations saisies pour un plat restent conservées lorsqu'un autre plat est ajouté.
- [ ] L'ajout d'un nouveau plat ne remplace ni n'écrase aucun plat déjà présent dans la liste.
- [ ] Chaque plat de la liste conserve un identifiant stable côté interface, distinct des autres plats.
- [ ] Lorsque le restaurateur valide la liste, tous les plats en cours sont transmis ensemble au composant parent.
- [ ] L'interface n'impose pas de limite fonctionnelle arbitraire au nombre de plats.

### Sous-tâches

- [ ] Créer une collection réactive pour les plats en cours de saisie.
- [ ] Ajouter un plat à la collection avec un identifiant stable côté interface.
- [ ] Afficher chaque plat ajouté dans la liste de la catégorie.
- [ ] Préserver les valeurs et la photo sélectionnée pour chaque plat lors de l'ajout des suivants.
- [ ] Transmettre la liste complète au composant parent lors de la validation du parcours.
- [ ] Vérifier qu'aucun plat n'est écrasé lorsque plusieurs plats sont ajoutés.
- [ ] Vérifier que l'interface n'impose pas de limite arbitraire.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3, JavaScript, HTML et CSS.
- **Composant, endpoint API ou données :** collection réactive de brouillons de plats, chaque élément disposant d'un identifiant stable côté interface et des valeurs définies dans K13.
- **Contraintes :** conserver séparément les données de chaque plat ; transmettre la liste entière au parent lors de la validation ; ne pas imposer de limite fonctionnelle non demandée ; l'enregistrement en base relève de K15.
- **Référence visuelle :** [Maquette Figma — Desktop](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).

### K15 — Enregistrer les plats et leurs catégories

- **Développeur :** Jérémy Roussel — Back-end
- **Story Points :** 5
- **Priorité :** P1 — les plats doivent être associés à leur catégorie et menu.
- **Dépendances :** K04, K10.
- **Maquette :** Sans objet — API.

### User story

En tant que restaurateur, je veux enregistrer un ou plusieurs plats et les retrouver dans leur catégorie, afin de construire et consulter mon menu.

**User Story d'origine :** [Création de plat](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=0786d437213083f9ba3d011ee2802885).

### Description

Développer les opérations de l'API REST qui valident, enregistrent et récupèrent un ou plusieurs plats dans PostgreSQL. Chaque plat doit conserver son nom, son prix, sa description et, lorsqu'elle existe, sa référence de photo, et être associé à la catégorie et au menu concernés. L'API doit vérifier que l'utilisateur authentifié est autorisé à accéder au menu et à la catégorie.

### Critères d'acceptation

- [ ] Étant donné un utilisateur autorisé sur le menu et la catégorie, lorsque l'API reçoit un ou plusieurs plats valides, alors elle les enregistre dans PostgreSQL et renvoie les plats créés.
- [ ] Chaque plat enregistré conserve son nom, son prix, sa description et, lorsqu'elle existe, sa référence de photo.
- [ ] Chaque plat enregistré est associé à la catégorie demandée et au menu correspondant.
- [ ] Étant donné une catégorie, lorsque l'utilisateur autorisé demande ses plats, alors l'API renvoie uniquement les plats associés à cette catégorie.
- [ ] Étant donné des données absentes ou invalides, lorsque l'API reçoit une demande de création, alors elle refuse les données concernées avec un statut HTTP d'erreur client et une réponse JSON explicite.
- [ ] Étant donné un menu inexistant, une catégorie inexistante ou un utilisateur sans autorisation sur le menu, alors l'API refuse l'opération et ne divulgue ni ne modifie les données d'un autre restaurateur.
- [ ] L'API refuse l'association d'une catégorie qui n'appartient pas au menu indiqué.

### Sous-tâches

- [ ] Définir les routes REST de création d'un ou plusieurs plats et de récupération des plats d'une catégorie.
- [ ] Valider les paramètres de route et les champs des plats conformément au modèle et aux règles définis dans K04.
- [ ] Vérifier que l'utilisateur authentifié est propriétaire du menu visé.
- [ ] Vérifier que la catégorie existe et appartient au menu concerné.
- [ ] Enregistrer les plats dans PostgreSQL en les associant à la bonne catégorie et au bon menu.
- [ ] Récupérer les plats associés à une catégorie donnée.
- [ ] Préserver la référence de photo lorsqu'elle est fournie sans téléverser le fichier dans ce ticket (voir K16).
- [ ] Tester la création d'un plat et de plusieurs plats, leur récupération, les données invalides et les accès non autorisés.

### Spécifications techniques

- **Outils ou librairies :** Node.js, Express et PostgreSQL selon la configuration et le modèle établis dans K02, K03 et K04.
- **Composant, endpoint API ou données :** routes REST sous le menu et la catégorie pour créer un ou plusieurs plats et les récupérer ; données structurées selon le schéma relationnel K04.
- **Contraintes :** authentifier l'utilisateur et contrôler la propriété du menu et l'appartenance de la catégorie avant chaque opération ; valider les données côté serveur ; renvoyer du JSON avec des statuts HTTP cohérents ; enregistrer uniquement une référence de photo éventuelle, sans téléverser le fichier.
- **Référence technique :** modèle PostgreSQL défini dans K04 et documentation [Express — Routing](https://expressjs.com/en/guide/routing.html).

### K16 — Téléverser la photo d'un plat

- **Développeur :** Jérémy Roussel — Full-stack
- **Story Points :** 5
- **Priorité :** P1 — chaque plat peut comporter une photo.
- **Dépendances :** K02, K03, K13, K15.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).

### User story

En tant que restaurateur, je veux sélectionner et téléverser une photo pour un plat, afin de l'afficher dans mon menu.

**User Story d'origine :** [Création de plat](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=0786d437213083f9ba3d011ee2802885).

### Description

Permettre au restaurateur de sélectionner une image, de transmettre le fichier à l'API Express et de le téléverser vers Cloudinary côté serveur. Après la réussite du téléversement, enregistrer l'identifiant et l'URL de l'image avec le plat dans PostgreSQL afin que l'interface puisse afficher la photo associée.

### Critères d'acceptation

- [ ] Le restaurateur peut sélectionner un fichier image depuis son appareil dans le formulaire du plat.
- [ ] Le client transmet le fichier sélectionné à l'API Express dans une requête de téléversement.
- [ ] Avant tout téléversement, le serveur vérifie le type réel du fichier et sa taille selon les limites configurées.
- [ ] L'API utilise les identifiants Cloudinary côté serveur ; aucun secret Cloudinary n'est envoyé au navigateur ni exposé dans la réponse.
- [ ] Étant donné un fichier valide et un plat accessible à l'utilisateur, lorsque le téléversement réussit, alors l'identifiant et l'URL de l'image sont enregistrés avec ce plat dans PostgreSQL.
- [ ] Après l'enregistrement réussi, l'interface peut afficher la photo associée au plat à partir de son URL.
- [ ] Étant donné un fichier invalide, trop volumineux ou un échec du téléversement, alors l'API renvoie une erreur explicite et aucune référence d'image invalide n'est enregistrée avec le plat.
- [ ] L'accès au téléversement et à la modification du plat est limité à un utilisateur autorisé sur le menu concerné.

### Sous-tâches

- [ ] Ajouter ou réutiliser le sélecteur de fichier image du formulaire défini dans K13.
- [ ] Transmettre le fichier à une route Express dédiée au plat, dans un format adapté au téléversement.
- [ ] Valider côté serveur le type réel et la taille du fichier à partir des limites configurées.
- [ ] Configurer le client Cloudinary côté serveur sans exposer ses identifiants au front-end.
- [ ] Téléverser le fichier valide vers Cloudinary.
- [ ] Enregistrer l'identifiant et l'URL renvoyés par Cloudinary sur le plat correspondant dans PostgreSQL.
- [ ] Vérifier que l'utilisateur est autorisé à modifier le plat, sa catégorie et son menu.
- [ ] Retourner une erreur explicite en cas de validation ou de téléversement échoué et ne pas enregistrer de référence invalide.
- [ ] Afficher la photo associée dans l'interface après confirmation de l'API.
- [ ] Tester les fichiers valides, les types refusés, les tailles dépassant la limite et les échecs de téléversement.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3, Node.js, Express, PostgreSQL et Cloudinary.
- **Composant, endpoint API ou données :** sélecteur de fichier du formulaire K13 ; route Express authentifiée pour téléverser l'image d'un plat ; enregistrer l'identifiant Cloudinary et l'URL sur le document du plat défini dans K04/K15.
- **Contraintes :** transmettre le fichier au serveur via une requête multipart ; vérifier côté serveur le contenu et la taille selon des limites configurées ; conserver les secrets Cloudinary dans les variables d'environnement du serveur ; ne mettre à jour le plat qu'après un téléversement réussi ; renvoyer du JSON et des erreurs explicites.
- **Référence technique :** [Cloudinary — Upload API](https://cloudinary.com/documentation/upload_images).

### K17 — Afficher l'aperçu du menu courant

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 5
- **Priorité :** P1 — le restaurateur doit visualiser le menu en cours de création.
- **Dépendances :** K13, K15.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).

### User story

En tant que restaurateur, je veux visualiser l'aperçu du menu courant, afin de vérifier son contenu et la présentation de ses catégories et de ses plats.

**User Story d'origine :** [Style de menu](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=9c86d4372130822487648197cc0e04cc).

### Description

Créer un composant Vue 3 qui affiche un aperçu du menu courant à partir des données présentes dans l'état du menu. Présenter les catégories et leurs plats respectifs, avec les informations et la photo disponible pour chaque plat.

### Critères d'acceptation

- [ ] Étant donné un menu contenant des catégories, lorsque l'aperçu est affiché, alors les catégories présentes dans l'état du menu y apparaissent.
- [ ] Les plats de chaque catégorie sont affichés sous la catégorie à laquelle ils sont associés.
- [ ] Chaque plat affiche son nom, son prix et sa description à partir de l'état courant du menu.
- [ ] Lorsqu'une référence de photo est associée à un plat, la photo correspondante apparaît dans l'aperçu.
- [ ] Lorsqu'aucune photo n'est associée à un plat, l'aperçu reste correctement affiché sans image pour ce plat.
- [ ] Lorsque les données du menu courant changent, l'aperçu reflète les valeurs actuellement présentes dans l'état du menu.
- [ ] L'aperçu reste correctement affiché avec plusieurs catégories et plusieurs plats dans chaque catégorie.

### Sous-tâches

- [ ] Créer le composant Vue 3 dédié à l'aperçu du menu.
- [ ] Lire les données du menu depuis son état courant, sans introduire une source de données distincte.
- [ ] Afficher les catégories présentes dans le menu.
- [ ] Afficher chaque plat sous sa catégorie avec son nom, son prix et sa description.
- [ ] Afficher la photo à partir de sa référence lorsqu'elle est disponible.
- [ ] Vérifier que les modifications de l'état du menu sont reflétées dans l'aperçu.
- [ ] Vérifier le rendu avec plusieurs catégories, plusieurs plats et des plats sans photo.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3, JavaScript, HTML et CSS.
- **Composant, endpoint API ou données :** composant d'aperçu alimenté par l'état réactif courant du menu, comprenant les catégories, les plats et les références de photos définis dans K04, K13 et K15.
- **Contraintes :** afficher les plats sous leur catégorie ; utiliser l'état courant comme source de vérité ; afficher la photo uniquement lorsqu'une référence est disponible ; aucun appel API de rechargement n'est requis par ce ticket.
- **Référence visuelle :** [Maquette Figma — Desktop](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).

### K18 — Ajouter le choix de typographie

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 2
- **Priorité :** P1 — le restaurateur doit pouvoir personnaliser la typographie du menu.
- **Dépendances :** K17.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).

### User story

En tant que restaurateur, je veux sélectionner une typographie parmi celles disponibles dans l'application, afin de personnaliser l'apparence du texte de mon menu.

**User Story d'origine :** [Style de menu](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=9c86d4372130822487648197cc0e04cc).

### Description

Présenter les typographies disponibles dans un contrôle de sélection. Conserver le choix courant dans l'état Vue 3 de l'application et l'appliquer immédiatement au texte de l'aperçu du menu sans modifier le contenu du menu.

### Critères d'acceptation

- [ ] Les typographies disponibles dans l'application sont présentées dans un contrôle de sélection.
- [ ] Le restaurateur peut sélectionner l'une des typographies proposées.
- [ ] Lorsque le restaurateur choisit une typographie, celle-ci est immédiatement appliquée au texte de l'aperçu du menu.
- [ ] Le choix de typographie courant est conservé dans l'état Vue 3 pendant l'utilisation de l'application.
- [ ] Le changement de typographie ne modifie ni les catégories ni les plats du menu.
- [ ] Le contrôle ne propose que les typographies effectivement disponibles dans l'application.

### Sous-tâches

- [ ] Identifier et afficher les typographies disponibles dans l'application.
- [ ] Créer le contrôle de sélection des typographies.
- [ ] Gérer la typographie sélectionnée dans l'état Vue 3.
- [ ] Appliquer immédiatement la sélection au texte de l'aperçu du menu.
- [ ] Vérifier que le changement de typographie ne modifie pas les données des catégories et des plats.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3, JavaScript, HTML et CSS.
- **Composant, endpoint API ou données :** contrôle de sélection relié à une propriété de typographie dans l'état réactif du menu ; l'aperçu K17 utilise cette valeur pour le rendu de son texte.
- **Contraintes :** limiter les choix aux typographies fournies par l'application ; conserver le choix pendant la session d'utilisation ; ne pas modifier le contenu métier du menu ni enregistrer ce réglage en base dans ce ticket.
- **Référence visuelle :** [Maquette Figma — Desktop](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).

### K19 — Ajouter le choix de couleur du texte

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 2
- **Priorité :** P1 — le restaurateur doit pouvoir personnaliser la couleur du texte du menu.
- **Dépendances :** K17.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).

### User story

En tant que restaurateur, je veux choisir une couleur pour le texte de mon menu, afin de personnaliser son apparence tout en conservant une lecture confortable.

**User Story d'origine :** [Style de menu](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=9c86d4372130822487648197cc0e04cc).

### Description

Présenter un contrôle permettant de choisir une couleur de texte parmi les options proposées. Conserver la couleur sélectionnée dans l'état Vue 3 et l'appliquer à l'aperçu du menu. Proposer uniquement des couleurs dont le contraste avec le fond de l'aperçu respecte les seuils d'accessibilité retenus.

### Critères d'acceptation

- [ ] Un contrôle permet de sélectionner une couleur de texte parmi les couleurs proposées.
- [ ] La couleur choisie est conservée dans l'état réactif Vue 3 pendant l'utilisation de l'application.
- [ ] La couleur sélectionnée est immédiatement appliquée au texte de l'aperçu et le changement est visible.
- [ ] Les couleurs proposées respectent un contraste WCAG 2.2 AA d'au moins 4,5:1 pour le texte courant et 3:1 pour le grand texte, par rapport au fond de l'aperçu.
- [ ] Le changement de couleur ne modifie pas les catégories, les plats ni leurs données.
- [ ] Le contrôle ne permet pas de choisir une couleur qui ferait échouer les seuils de contraste définis pour le texte concerné.

### Sous-tâches

- [ ] Définir les couleurs proposées et vérifier leur contraste avec le fond de l'aperçu.
- [ ] Ajouter le contrôle de sélection de couleur.
- [ ] Gérer la couleur sélectionnée dans l'état Vue 3.
- [ ] Appliquer immédiatement la couleur sélectionnée au texte de l'aperçu.
- [ ] Vérifier la lisibilité des couleurs proposées sur le fond de l'aperçu.
- [ ] Vérifier que le changement de couleur ne modifie pas les données des catégories et des plats.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3, JavaScript, HTML et CSS.
- **Composant, endpoint API ou données :** contrôle de sélection relié à une propriété de couleur du texte dans l'état réactif du menu ; l'aperçu K17 utilise cette valeur pour le rendu.
- **Contraintes :** limiter les choix aux couleurs qui respectent le contraste requis avec le fond de l'aperçu ; conserver le choix pendant la session d'utilisation ; ne pas modifier le contenu métier du menu ni enregistrer ce réglage en base dans ce ticket.
- **Référence accessibilité :** [WCAG 2.2 — 1.4.3 Contraste minimum](https://www.w3.org/TR/WCAG22/#contrast-minimum).

### K20 — Actualiser l'aperçu après un choix de style

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 3
- **Priorité :** P1 — l'aperçu doit refléter les réglages de style sélectionnés.
- **Dépendances :** K18, K19.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).

### User story

En tant que restaurateur, je veux voir les choix de typographie et de couleur appliqués ensemble à l'aperçu du menu, afin de vérifier le résultat de mes réglages de style.

**User Story d'origine :** [Style de menu](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=9c86d4372130822487648197cc0e04cc).

### Description

Relier les valeurs sélectionnées dans K18 et K19 au rendu du composant d'aperçu K17. L'aperçu applique simultanément la typographie et la couleur du texte sélectionnées, et se met à jour automatiquement lorsqu'un réglage change, sans réinitialiser l'autre ni modifier les données du menu.

### Critères d'acceptation

- [ ] La typographie sélectionnée dans K18 est appliquée au texte de l'aperçu.
- [ ] La couleur sélectionnée dans K19 est appliquée au texte de l'aperçu.
- [ ] Toute modification de la typographie ou de la couleur actualise automatiquement l'aperçu.
- [ ] Les deux réglages peuvent être appliqués simultanément au même aperçu.
- [ ] La modification de la typographie ne réinitialise pas la couleur sélectionnée, et la modification de la couleur ne réinitialise pas la typographie sélectionnée.
- [ ] Les catégories, les plats et leurs informations restent inchangés après une modification de style.

### Sous-tâches

- [ ] Relier la valeur de typographie de l'état Vue 3 au style du composant d'aperçu.
- [ ] Relier la valeur de couleur de texte de l'état Vue 3 au style du composant d'aperçu.
- [ ] Vérifier que l'aperçu se met à jour après la modification de chaque réglage.
- [ ] Vérifier que la typographie et la couleur s'appliquent ensemble sans se réinitialiser mutuellement.
- [ ] Vérifier que les catégories, les plats et leurs informations restent inchangés après les modifications de style.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3, JavaScript, HTML et CSS.
- **Composant, endpoint API ou données :** composant d'aperçu K17 lié aux propriétés réactives de typographie et de couleur définies dans K18 et K19.
- **Contraintes :** conserver les deux choix dans l'état réactif sans écrasement mutuel ; limiter les changements au style de rendu ; ne pas modifier le contenu métier du menu ni enregistrer les réglages en base dans ce ticket.
- **Référence visuelle :** [Maquette Figma — Desktop](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).

### K21 — Enregistrer et récupérer un menu

- **Développeur :** Jérémy Roussel — Back-end
- **Story Points :** 5
- **Priorité :** P1 — le restaurateur doit pouvoir sauvegarder ses menus et les retrouver.
- **Dépendances :** K04, K06.
- **Maquette :** Sans objet — API.

### User story

En tant que restaurateur connecté, je veux enregistrer un menu et récupérer mes menus, afin de les conserver et de les retrouver ultérieurement.

**User Story d'origine :** [Menus précédents](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=a5b6d437213082b9b39d01a596d3a122).

### Description

Créer les opérations de l'API REST Express permettant d'enregistrer un menu dans PostgreSQL et de récupérer les menus appartenant au restaurateur authentifié. L'API établit le propriétaire à partir de l'identité authentifiée et non d'une valeur fournie par le client.

### Critères d'acceptation

- [ ] Étant donné un restaurateur authentifié et des données de menu valides, lorsque l'API reçoit une demande de création, alors le menu est enregistré dans PostgreSQL et renvoyé en JSON.
- [ ] Chaque menu créé est associé au compte du restaurateur authentifié.
- [ ] Étant donné un restaurateur authentifié, lorsque celui-ci demande ses menus, alors l'API renvoie uniquement les menus dont il est propriétaire.
- [ ] Étant donné un restaurateur authentifié, lorsque celui-ci demande un menu par son identifiant, alors l'API renvoie ce menu uniquement s'il lui appartient.
- [ ] Une demande de récupération effectuée par un restaurateur ne renvoie jamais les menus d'un autre compte.
- [ ] Un menu inexistant ou appartenant à un autre compte n'est pas renvoyé ; l'API répond avec un statut HTTP 404 sans révéler l'existence d'un menu tiers.
- [ ] Étant donné une requête sans authentification valide, lorsque l'API reçoit une demande de création ou de récupération, alors elle la refuse avec un statut HTTP 401.
- [ ] Étant donné des données de menu invalides, lorsque l'API reçoit une demande de création, alors elle refuse la demande avec un statut HTTP d'erreur client et une réponse JSON explicite.
- [ ] Les données du menu renvoyé après création ou récupération correspondent aux données enregistrées dans PostgreSQL, conformément au modèle K04.
- [ ] Le propriétaire du menu est déterminé côté serveur ; une valeur de propriétaire envoyée par le client ne peut pas attribuer un menu au compte d'un autre utilisateur.

### Sous-tâches

- [ ] Définir les routes REST authentifiées pour créer un menu et récupérer les menus du compte connecté.
- [ ] Définir une route authentifiée pour récupérer un menu par son identifiant, en limitant la recherche au propriétaire connecté.
- [ ] Valider les données de création selon le modèle et les règles définis dans K04.
- [ ] Créer la ligne du menu dans PostgreSQL et définir son propriétaire depuis l'identité authentifiée.
- [ ] Récupérer dans PostgreSQL les menus appartenant uniquement au compte connecté.
- [ ] Récupérer un menu par identifiant avec une requête SQL qui filtre simultanément par identifiant et propriétaire.
- [ ] Refuser les demandes non authentifiées et empêcher l'accès aux menus d'un autre compte.
- [ ] Tester la création, la récupération de la liste et d'un menu par son propriétaire, l'isolation entre deux utilisateurs, les menus absents ou non autorisés et les données invalides.

### Spécifications techniques

- **Outils ou librairies :** Node.js, Express et PostgreSQL selon la configuration établie dans K02 et K03.
- **Composant, endpoint API ou données :** route `POST /api/menus` pour créer un menu, `GET /api/menus` pour récupérer la liste du compte authentifié et `GET /api/menus/:menuId` pour récupérer un menu précis ; données conformes au schéma relationnel défini dans K04.
- **Contraintes :** protéger les routes par l'authentification de K06 ; déterminer côté serveur le propriétaire depuis l'identité authentifiée ; filtrer la lecture individuelle par identifiant de menu et propriétaire dans la même requête ; ne jamais faire confiance à un identifiant propriétaire fourni par le client ; répondre 404 si le menu est absent ou n'appartient pas au compte ; valider les données et renvoyer du JSON avec des statuts HTTP cohérents.
- **Référence technique :** modèle de menu défini dans K04 et documentation [Express — Routing](https://expressjs.com/en/guide/routing.html).

### K22 — Relier l'éditeur à la sauvegarde des menus

- **Développeur :** Jérémy Roussel — Full-stack
- **Story Points :** 5
- **Priorité :** P1 — rend les menus persistants.
- **Dépendances :** K17 — Afficher l'aperçu du menu courant ; K20 — Actualiser l'aperçu après un choix de style ; K21 — Enregistrer et récupérer un menu.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Menus précédents](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=a5b6d437213082b9b39d01a596d3a122).

### User Story

En tant que restaurateur connecté, je veux sauvegarder le menu que je compose et pouvoir le recharger, afin de conserver son contenu et sa présentation.

### Description

Relier l'éditeur Vue.js à l'API Express de K21 afin de transmettre les catégories, les plats et leurs informations, ainsi que les réglages de présentation sélectionnés. L'API enregistre les données du menu dans les tables PostgreSQL liées, en l'associant au compte authentifié. L'éditeur peut récupérer les menus enregistrés par ce compte et réinjecter le menu choisi dans son état courant.

Cette tâche intègre les opérations déjà définies dans K21 ; elle ne redéfinit pas les routes de persistance ni ne couvre la mise à jour d'un menu existant, traitée en K25.

### Critères d'acceptation

- [ ] Étant donné un restaurateur connecté et un menu valide, lorsque celui-ci déclenche l'action de sauvegarde, alors l'éditeur envoie le contenu courant à l'API de K21.
- [ ] Les catégories, les plats et leurs informations (nom, prix, description et référence de photo éventuelle) sont transmis et enregistrés conformément au modèle de menu défini dans K04.
- [ ] Les réglages de présentation courant — typographie et couleur du texte — sont inclus dans le menu enregistré et conservés lors de sa récupération.
- [ ] Le menu est associé au compte authentifié ; le client ne peut pas choisir ou modifier son propriétaire en envoyant un identifiant dans les données du menu.
- [ ] Pendant la requête de sauvegarde, l'éditeur indique le chargement et empêche les soumissions multiples.
- [ ] Après une sauvegarde réussie, un message de confirmation informe le restaurateur et l'éditeur utilise les données confirmées par l'API.
- [ ] En cas d'échec de sauvegarde ou de récupération, un message explicite est affiché et les données déjà présentes dans l'éditeur ne sont pas effacées.
- [ ] Après rechargement, l'éditeur peut récupérer les menus du compte connecté via l'API de K21 et rétablir dans son état les catégories, plats et réglages du menu choisi.
- [ ] Une requête sans authentification valide est refusée par l'API conformément à K21, et l'interface présente l'échec sans afficher un succès trompeur.

### Sous-tâches

- [ ] Relier l'action de sauvegarde de l'éditeur à la route `POST /api/menus` définie dans K21.
- [ ] Construire le corps de la requête à partir de l'état courant du menu : catégories, plats, références de photos et réglages de typographie et de couleur.
- [ ] Inclure les informations d'authentification attendues par le client API de l'application ; ne pas envoyer de secret serveur ni imposer un propriétaire depuis le navigateur.
- [ ] Gérer les états de chargement, de réussite et d'erreur de la sauvegarde, en empêchant les soumissions concurrentes.
- [ ] Récupérer les menus du restaurateur via `GET /api/menus` et permettre à l'éditeur de réhydrater les données d'un menu choisi.
- [ ] Vérifier que les catégories, les plats, les références de photos et les deux réglages de style sont restaurés sans perte ni modification.
- [ ] Tester la sauvegarde, la récupération après rechargement, les erreurs réseau ou API et le refus d'une session non authentifiée.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3, client HTTP déjà utilisé par le projet, API REST Express et PostgreSQL via `pg`.
- **Composant, endpoint API ou données :** état réactif du menu utilisé par K17 et K20 ; `POST /api/menus` pour enregistrer et `GET /api/menus` pour récupérer les menus du compte connecté, selon K21.
- **Données transmises :** catégories et plats avec leurs métadonnées et références de photo (K15–K16), et réglages de typographie et couleur (K18–K20). Le fichier image lui-même n'est pas retransmis lors de la sauvegarde du menu.
- **Contraintes :** protéger les appels par l'authentification de K06 ; l'API établit le propriétaire à partir de l'identité authentifiée ; enregistrer dans une transaction les données du menu réparties sur plusieurs tables ; ne pas effacer l'état courant sur une réponse en erreur ; ne pas confondre création (K21/K22) et mise à jour d'un menu existant (K25).
- **Référence technique :** contrats API de K21 et modèle de menu de K04.

### K23 — Afficher les menus précédents et leur date

- **Développeur :** Jérémy Roussel — Full-stack
- **Story Points :** 3
- **Priorité :** P1 — critères explicites de la story.
- **Dépendances :** K21 — Enregistrer et récupérer un menu.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Menus précédents](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=a5b6d437213082b9b39d01a596d3a122).

### User Story

En tant que restaurateur connecté, je veux consulter la liste de mes menus précédents et leur date de création, afin de retrouver facilement un menu enregistré.

### Description

Récupérer auprès de l'API Express de K21 les menus appartenant au restaurateur connecté et les présenter dans une liste Vue.js. Chaque entrée affiche les informations permettant d'identifier le menu et sa date de création, formatée pour une lecture claire en français.

L'API K21 reste responsable de l'authentification et du filtrage par propriétaire. Cette tâche couvre l'affichage de la liste et de ses états (chargement, vide et erreur) ; l'ouverture d'un menu choisi dans l'éditeur relève de K24.

### Critères d'acceptation

- [ ] Étant donné un restaurateur connecté, lorsque la vue des menus précédents est chargée, alors l'application récupère sa liste depuis `GET /api/menus`.
- [ ] Chaque menu renvoyé par l'API apparaît une seule fois dans la liste.
- [ ] Chaque entrée présente la date de création enregistrée avec le menu (`createdAt` selon K04), formatée selon les conventions françaises à partir de la date fournie par l'API.
- [ ] La liste ne contient que les menus autorisés pour le restaurateur connecté ; l'interface ne filtre pas en remplacement du contrôle de propriété côté API.
- [ ] Pendant la récupération, un état de chargement est visible.
- [ ] Lorsque l'API renvoie une liste vide, un message indique qu'aucun menu précédent n'est encore enregistré.
- [ ] En cas d'échec de la requête, un message d'erreur explicite est affiché et aucun état de liste vide ou de réussite n'est présenté à tort.
- [ ] Une réponse non authentifiée ou refusée par l'API est traitée comme un échec d'accès et ne révèle aucun menu.

### Sous-tâches

- [ ] Appeler `GET /api/menus` avec le mécanisme d'authentification du client API de l'application.
- [ ] Stocker la réponse dans l'état réactif Vue.js et distinguer les états de chargement, de liste disponible, de liste vide et d'erreur.
- [ ] Afficher les menus récupérés dans la liste sans exposer de menus appartenant à un autre compte.
- [ ] Formater la date `createdAt` à l'affichage en français, sans remplacer la date persistée par la date locale courante.
- [ ] Présenter un message adapté pour une liste vide et un message explicite en cas d'erreur API ou réseau.
- [ ] Vérifier le rendu avec plusieurs menus, une liste vide, une erreur de récupération et une session non authentifiée.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3, client HTTP déjà utilisé par le projet et API REST Express de K21.
- **Composant, endpoint API ou données :** composant Vue de la liste des menus précédents ; `GET /api/menus` renvoie les menus du compte authentifié ; le champ `createdAt` provient du modèle défini dans K04.
- **Affichage :** formater la valeur de création fournie par l'API selon la locale française ; conserver l'instant d'origine et ne pas générer une date de substitution.
- **Contraintes :** l'API authentifiée assure le filtrage par propriétaire ; ne pas accepter d'identifiant utilisateur fourni par le client pour choisir les menus ; séparer les états de chargement, vide et erreur.
- **Référence technique :** contrats de lecture de K21 et modèle de menu de K04.

### K24 — Ouvrir un menu précédent dans l'éditeur

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 3
- **Priorité :** P1 — la modification des menus précédents est requise.
- **Dépendances :** K17 — Afficher l'aperçu du menu courant ; K23 — Afficher les menus précédents et leur date.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Menus précédents](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=a5b6d437213082b9b39d01a596d3a122).

### User Story

En tant que restaurateur, je veux ouvrir un menu précédent dans l'éditeur, afin de retrouver son contenu et poursuivre son édition.

### Description

Permettre au restaurateur de sélectionner un menu de sa liste de menus précédents et de le charger dans l'éditeur Vue.js. À la sélection, récupérer le document correspondant auprès de l'API authentifiée, puis remplacer de manière cohérente l'état courant de l'éditeur par les catégories, les plats, les références de photos et les réglages de présentation du menu choisi.

### Critères d'acceptation

- [ ] Chaque menu de la liste des menus précédents dispose d'une action permettant de le sélectionner et de l'ouvrir dans l'éditeur.
- [ ] La sélection déclenche une requête vers `GET /api/menus/:menuId` en utilisant l'identifiant du menu choisi.
- [ ] La requête de lecture utilise l'authentification courante ; l'API ne renvoie que le menu appartenant au restaurateur connecté.
- [ ] Pendant le chargement, l'interface indique l'opération en cours et évite les sélections concurrentes ou affiche clairement quel menu est en cours de chargement.
- [ ] Après une réponse valide, l'état de l'éditeur est remplacé avec les catégories, les plats et leurs informations, y compris les références de photos éventuelles.
- [ ] Les réglages de présentation enregistrés — typographie et couleur du texte — sont restaurés avec le contenu du menu.
- [ ] L'aperçu K17 reflète le menu sélectionné et ses réglages après la mise à jour de l'état.
- [ ] Le menu précédemment affiché n'est pas conservé comme s'il s'agissait du menu sélectionné ; l'identifiant courant de l'éditeur correspond au menu effectivement chargé.
- [ ] En cas d'échec de chargement, un message explicite est affiché et l'état courant n'est pas remplacé par des données partielles ; l'interface ne présente pas le menu précédent comme le menu demandé.
- [ ] Si le menu n'existe pas ou n'appartient pas au restaurateur, l'API refuse la lecture et l'interface affiche un retour adapté sans révéler de données non autorisées.

### Sous-tâches

- [ ] Ajouter à chaque entrée de la liste K23 une action pour demander l'ouverture du menu correspondant.
- [ ] Appeler `GET /api/menus/:menuId` avec l'identifiant sélectionné et l'authentification du client API.
- [ ] Gérer les états de chargement et d'erreur, ainsi que l'identité du menu actuellement chargé.
- [ ] À réception d'une réponse valide, remplacer l'état de l'éditeur en une seule mise à jour cohérente : contenu, références de photos et réglages de style.
- [ ] Vérifier que l'aperçu K17 affiche le menu et le style restaurés sans valeurs résiduelles du menu précédent.
- [ ] Tester le chargement de plusieurs menus, l'erreur réseau/API, un identifiant inconnu et un menu appartenant à un autre compte.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3, client HTTP déjà utilisé par le projet et API REST Express.
- **Composant, endpoint API ou données :** action depuis la liste K23 ; `GET /api/menus/:menuId` défini dans K21 ; réponse du modèle menu K04 comprenant les catégories, les plats, les références de photos, les réglages de typographie et de couleur.
- **État Vue.js :** remplacer ensemble le contenu, les réglages et l'identifiant du menu courant après validation de la réponse ; ne pas muter l'état à partir d'une réponse incomplète ou en erreur.
- **Contraintes :** l'API authentifie le restaurateur et vérifie la propriété du menu ; aucune donnée propriétaire n'est fournie par le client ; le chargement d'un menu existant ne déclenche pas sa sauvegarde ni sa mise à jour.
- **Référence technique :** contrats de lecture définis en K21, liste des menus de K23 et aperçu K17.

### K25 — Mettre à jour un menu existant

- **Développeur :** Jérémy Roussel — Back-end
- **Story Points :** 3
- **Priorité :** P1 — la story permet de modifier un menu précédent.
- **Dépendances :** K21 — Enregistrer et récupérer un menu ; K24 — Ouvrir un menu précédent dans l'éditeur.
- **Maquette :** Sans objet — API.
- **User story d'origine :** [Menus précédents](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=a5b6d437213082b9b39d01a596d3a122).

### User Story

En tant que restaurateur connecté, je veux enregistrer les modifications apportées à un menu précédent, afin de retrouver mes changements lors d'une prochaine consultation.

### Description

Développer une route API Express permettant de mettre à jour un menu existant. L'API identifie le menu par son identifiant, vérifie que le compte authentifié en est propriétaire, valide les champs modifiables, puis met à jour les lignes correspondantes dans les tables PostgreSQL sans créer un nouveau menu.

### Critères d'acceptation

- [ ] Étant donné un restaurateur authentifié propriétaire d'un menu et des données valides, lorsque l'API reçoit une demande de mise à jour, alors elle modifie les lignes concernées dans PostgreSQL et renvoie le menu mis à jour en JSON.
- [ ] La demande identifie le menu par son identifiant et ne crée jamais de document si aucun menu correspondant n'existe.
- [ ] Le serveur vérifie l'authentification et filtre la mise à jour par l'identifiant du menu et l'identité du propriétaire dans la même opération.
- [ ] Un restaurateur ne peut ni modifier ni déduire l'existence d'un menu appartenant à un autre compte ; un menu absent ou non accessible reçoit une réponse HTTP 404.
- [ ] Une demande sans authentification valide est refusée avec un statut HTTP 401.
- [ ] Les données invalides ou les champs non modifiables fournis par le client sont refusés avec une réponse JSON explicite et un statut HTTP 400 ; le propriétaire, l'identifiant et la date de création ne sont pas modifiables par le client.
- [ ] Les catégories, les plats, leurs métadonnées et références de photos, ainsi que les réglages de typographie et de couleur transmis selon le modèle K04 sont conservés dans le menu après mise à jour.
- [ ] Après relecture via l'API, le menu contient les dernières valeurs enregistrées et aucune nouvelle entrée n'a été créée.

### Sous-tâches

- [ ] Définir la route authentifiée `PATCH /api/menus/:menuId` pour mettre à jour un menu existant.
- [ ] Valider le format de l'identifiant et les champs modifiables selon le modèle K04.
- [ ] Vérifier l'authentification et charger/modifier le menu avec un filtre combinant son identifiant et le propriétaire authentifié.
- [ ] Mettre à jour uniquement les champs autorisés dans les tables concernées, sans accepter de modification du propriétaire ou de la date de création et sans créer de menu si l'identifiant n'existe pas.
- [ ] Renvoyer le document mis à jour en JSON et des statuts explicites pour les cas non authentifié, invalide ou inaccessible.
- [ ] Tester la mise à jour par le propriétaire, la relecture des changements, l'absence de création à la place d'un menu manquant, l'isolation entre propriétaires et les données invalides.

### Spécifications techniques

- **Outils ou librairies :** Node.js, Express et PostgreSQL selon la configuration définie en K02 et K03.
- **Composant, endpoint API ou données :** `PATCH /api/menus/:menuId` ; champs modifiables conformes au modèle de menu K04, y compris catégories, plats, références de photos et réglages de style.
- **Contraintes :** protéger la route avec l'authentification de K06 ; prendre le propriétaire depuis l'identité authentifiée et non depuis le corps de la requête ; appliquer les filtres par propriétaire et identifiant dans les requêtes SQL ; exécuter dans une transaction les mises à jour touchant plusieurs tables ; ne pas créer de menu si l'identifiant n'existe pas ; préserver les champs système et renvoyer du JSON avec des statuts HTTP cohérents.
- **Référence technique :** contrats de lecture de K21 et modèle de menu défini dans K04.

### K26 — Supprimer un menu précédent

- **Développeur :** Jérémy Roussel — Full-stack
- **Story Points :** 3
- **Priorité :** P1 — la suppression est un critère d'acceptation.
- **Dépendances :** K21 — Enregistrer et récupérer un menu ; K23 — Afficher les menus précédents et leur date.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Menus précédents](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=a5b6d437213082b9b39d01a596d3a122).

### User Story

En tant que restaurateur connecté, je veux supprimer un menu précédent qui ne m'est plus utile, afin qu'il ne figure plus dans ma liste et ne puisse plus être chargé.

### Description

Permettre au restaurateur de demander la suppression d'un menu depuis la liste K23. Après confirmation explicite, l'interface appelle une route API Express qui authentifie le restaurateur et supprime la ligne du menu PostgreSQL uniquement si le menu appartient à ce compte. La suppression en cascade enlève également ses catégories et ses plats associés. La liste Vue.js est actualisée après confirmation de réussite de l'API ; en cas d'échec, le menu reste affiché et un message explicite est présenté.

### Critères d'acceptation

- [ ] Chaque menu de la liste des menus précédents présente une action de suppression distincte.
- [ ] Avant d'envoyer la demande de suppression, l'interface demande une confirmation explicite ; l'annulation ne déclenche aucun appel API.
- [ ] La confirmation déclenche une requête authentifiée `DELETE /api/menus/:menuId` vers l'API Express.
- [ ] L'API vérifie que le menu identifié appartient au restaurateur authentifié et supprime sa ligne sans affecter les menus d'autres comptes ; les catégories et plats associés sont supprimés conformément aux clés étrangères définies en K04.
- [ ] Une requête non authentifiée est refusée avec un statut HTTP 401 ; un menu inexistant ou non accessible reçoit un statut HTTP 404 sans révéler l'existence d'un menu tiers.
- [ ] Une demande autorisée supprime le menu et renvoie un succès HTTP 204 sans corps de réponse.
- [ ] La liste ne retire le menu qu'après confirmation de réussite par l'API ; après ce succès, le menu supprimé n'apparaît plus.
- [ ] Après suppression, la lecture de la liste ne renvoie plus le menu et une tentative de lecture individuelle ou de chargement dans l'éditeur ne peut plus récupérer ce document.
- [ ] En cas d'échec de l'API ou du réseau, le menu reste dans la liste et un message explicite informe le restaurateur que la suppression n'a pas abouti.
- [ ] La suppression ne déclenche pas la mise à jour ou la création d'un autre menu.

### Sous-tâches

- [ ] Ajouter à chaque entrée de la liste K23 une action de suppression et une confirmation explicite avant l'appel réseau.
- [ ] Créer la route REST authentifiée `DELETE /api/menus/:menuId`.
- [ ] Vérifier l'authentification puis supprimer la ligne du menu en filtrant simultanément par identifiant et propriétaire authentifié.
- [ ] Distinguer une suppression effective d'un menu inexistant ou non accessible, sans révéler les données d'un autre compte.
- [ ] Retirer le menu de l'état réactif de la liste uniquement après réception du succès de l'API.
- [ ] Gérer l'état de chargement de la suppression, empêcher les déclenchements multiples et afficher un retour de succès ou d'erreur adapté.
- [ ] Tester l'annulation de confirmation, la suppression par le propriétaire, l'isolation entre propriétaires, les menus absents, le refus d'une session non authentifiée et l'actualisation de la liste.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3, client HTTP déjà utilisé par le projet, API REST Express et PostgreSQL.
- **Composant, endpoint API ou données :** action de suppression dans la liste K23 ; `DELETE /api/menus/:menuId` ; identifiant du menu défini par le schéma relationnel K04.
- **Contraintes :** protéger la route par l'authentification de K06 ; déterminer le propriétaire depuis l'identité authentifiée, jamais depuis le corps de la requête ; effectuer la suppression avec un filtre combinant identifiant et propriétaire ; renvoyer 404 si aucun document autorisé ne correspond ; n'actualiser la liste qu'après un succès HTTP 204.
- **Référence technique :** modèle de menu K04, authentification K06 et opérations de lecture de K21.

### K27 — Créer un nouveau menu depuis la liste

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 2
- **Priorité :** P1 — action explicitement demandée dans la vue des menus précédents.
- **Dépendances :** K23 — Afficher les menus précédents et leur date.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Menus précédents](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=a5b6d437213082b9b39d01a596d3a122).

### User Story

En tant que restaurateur, je veux démarrer un nouveau menu depuis la liste de mes menus précédents, afin de commencer une création indépendante de mes menus enregistrés.

### Description

Ajouter une action dans la vue des menus précédents qui navigue vers l'éditeur Vue.js avec l'état initial prévu pour un nouveau menu. L'éditeur ne reprend ni le contenu ni l'identifiant d'un menu déjà ouvert ; ses réglages de typographie et de couleur utilisent les valeurs par défaut de l'application. Cette initialisation ne modifie aucun menu enregistré.

### Critères d'acceptation

- [ ] Une action clairement identifiable permet de démarrer la création d'un menu depuis la vue des menus précédents, y compris lorsque la liste est vide.
- [ ] Lorsque le restaurateur déclenche cette action, Vue Router ouvre la vue de création de menu.
- [ ] L'éditeur s'initialise sans catégorie ni plat, avec les collections prévues pour un nouveau menu vides.
- [ ] L'état initial n'inclut pas l'identifiant d'un menu existant et ne réutilise aucune catégorie, aucun plat ou aucune référence de photo d'un menu précédemment affiché.
- [ ] La typographie et la couleur du texte prennent les valeurs par défaut définies par l'application.
- [ ] Les menus précédemment enregistrés restent inchangés et demeurent disponibles dans la liste.
- [ ] L'éditeur vierge permet de commencer la saisie d'un nouveau menu sans action de sauvegarde déclenchée automatiquement.

### Sous-tâches

- [ ] Ajouter à la vue K23 une action de création visible et accessible.
- [ ] Relier l'action à la route Vue Router de création/édition d'un nouveau menu.
- [ ] Initialiser l'état réactif avec les valeurs d'un nouveau menu : identifiant absent, catégories et plats vides, réglages par défaut de l'application.
- [ ] Éviter la réutilisation ou la mutation de l'état d'un menu existant lors de cette initialisation.
- [ ] Vérifier que la navigation ouvre un éditeur vierge, que la saisie peut commencer et que les menus existants restent inchangés.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3 et Vue Router selon la configuration de l'application.
- **Composant, endpoint API ou données :** action depuis la liste des menus K23 ; route Vue Router vers la vue d'édition en mode création ; état réactif distinct pour le nouveau menu.
- **État initial :** aucun identifiant de menu existant, catégories et plats vides, références de photos absentes, typographie et couleur initialisées selon les valeurs par défaut déjà définies dans l'application.
- **Contraintes :** ne pas charger de menu par identifiant lors de cette navigation ; ne pas muter les documents ou l'état des menus précédents ; ne pas envoyer de requête de création avant la validation explicite de l'utilisateur.
- **Référence technique :** liste des menus précédents définie en K23 et états de style définis en K18–K20.

### K28 — Générer un PDF à partir du menu

- **Développeur :** Jérémy Roussel — Full-stack
- **Story Points :** 5
- **Priorité :** P1 — le téléchargement PDF est demandé en un clic.
- **Dépendances :** K17 — Afficher l'aperçu du menu courant ; K20 — Actualiser l'aperçu après un choix de style.
- **Maquette :** Sans objet — export.
- **User story d'origine :** [Exportation PDF](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=b1b6d4372130824f812481218c5649e5).

### User Story

En tant que restaurateur, je veux générer un PDF fidèle au menu affiché, afin de disposer d'un document lisible à partager ou à imprimer.

### Description

Prototyper la génération côté client d'un fichier PDF à partir de l'aperçu courant du menu. Le document reprend le contenu et le style visibles : catégories, plats, informations, images, typographie et couleur du texte. Évaluer le rendu, la pagination, la fidélité visuelle et la qualité du fichier avant de confirmer l'approche technique.

`html-to-image` pour capturer le rendu et jsPDF pour composer le PDF sont des pistes à tester, pas des choix définitifs. Cette tâche fournit un résultat PDF exploitable par K29 ; l'action de téléchargement en un clic relève de K29.

### Critères d'acceptation

- [ ] Le prototype génère un fichier PDF à partir de l'aperçu du menu courant, sans capturer les contrôles de l'éditeur ni les éléments d'interface hors menu.
- [ ] Le PDF restitue toutes les catégories et tous les plats affichés dans l'aperçu, avec leur nom, prix, description et image éventuelle.
- [ ] La typographie et la couleur sélectionnées dans K18–K20 sont représentées dans le document.
- [ ] Les polices et images sont chargées avant la capture ; si une ressource requise échoue, l'erreur est signalée et aucun PDF incomplet n'est présenté comme réussi.
- [ ] Le document conserve des proportions, une résolution et une mise en page permettant une lecture confortable ; le contenu ne présente pas de déformation, de chevauchement ni de coupure gênante.
- [ ] Lorsque le contenu dépasse une page, la pagination répartit le menu sans perdre ni couper les informations d'une catégorie ou d'un plat.
- [ ] Le PDF généré s'ouvre avec un lecteur PDF courant et contient un document non vide.
- [ ] Le prototype est testé avec un menu court et un menu long, avec et sans images, et avec les réglages de style disponibles.
- [ ] Les résultats et limites du prototype sont documentés afin de confirmer ou de réévaluer les bibliothèques et les paramètres de page avant de figer la solution.

### Sous-tâches

- [ ] Identifier et isoler la zone de l'aperçu K17 à convertir, en excluant les contrôles de l'éditeur.
- [ ] Prototyper la capture HTML/CSS du menu et attendre le chargement effectif des polices et des images.
- [ ] Intégrer la capture dans un PDF et tester une stratégie de pagination adaptée aux menus longs.
- [ ] Vérifier les dimensions, l'échelle, la résolution, les marges, les coupures de page et la fidélité des styles.
- [ ] Tester le PDF dans un lecteur courant et sur des menus de tailles et de contenus variés.
- [ ] Traiter explicitement les erreurs de capture ou de composition sans produire de résultat PDF incomplet présenté comme réussi.
- [ ] Documenter les résultats et confirmer ou réévaluer `html-to-image`, jsPDF et les paramètres de page.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3 ; `html-to-image` et jsPDF sont des candidats à évaluer pendant le prototype.
- **Composant, endpoint API ou données :** élément DOM de l'aperçu courant K17, avec les styles réactifs de K20 ; la génération s'effectue côté client et ne requiert pas de route API.
- **Résultat attendu :** produire un objet fichier PDF exploitable par K29 ; la génération ne déclenche pas elle-même le téléchargement.
- **Contraintes :** capturer uniquement le contenu du menu ; prendre en compte le chargement des polices et des images ; vérifier la pagination et la qualité sans supposer qu'une capture unique convient aux menus longs ; conserver les valeurs de style du menu courant.
- **Référence technique :** états de l'aperçu K17 et réglages de style K18–K20 ; exigences de téléchargement définies en K29.

### K29 — Déclencher le téléchargement PDF en un clic

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 2
- **Priorité :** P1 — critère explicite de la story PDF.
- **Dépendances :** K28 — Générer un PDF à partir du menu.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Exportation PDF](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=b1b6d4372130824f812481218c5649e5).

### User Story

En tant que restaurateur, je veux télécharger en un clic un PDF du menu affiché, afin de le conserver ou de le partager.

### Description

Ajouter dans l'éditeur une action accessible permettant d'appeler le générateur PDF de K28 et de proposer immédiatement au navigateur le fichier obtenu. Le téléchargement doit correspondre au contenu et aux réglages de présentation courants, utiliser un nom de fichier explicite et présenter un retour si la génération ou le déclenchement du téléchargement échoue.

### Critères d'acceptation

- [ ] Une action clairement libellée et accessible permet de télécharger le menu courant en PDF depuis l'éditeur.
- [ ] Un clic appelle le générateur de K28 une seule fois et le navigateur reçoit le fichier PDF généré sans étape supplémentaire demandée au restaurateur.
- [ ] Le PDF téléchargé correspond au contenu et aux réglages de présentation courants au moment où l'action est déclenchée.
- [ ] Le fichier porte un nom explicite et sûr pour le système de fichiers, par exemple `menu-qwenta-AAAA-MM-JJ.pdf`.
- [ ] Pendant la génération, l'interface indique le chargement et empêche les déclenchements multiples.
- [ ] Une fois le téléchargement déclenché, l'état de chargement prend fin sans annoncer une réussite si la génération a échoué.
- [ ] Si la génération ou l'initialisation du téléchargement échoue, un message explicite informe le restaurateur et aucun fichier vide ou incomplet n'est proposé comme résultat réussi.
- [ ] Le déclenchement n'altère ni l'état du menu dans l'éditeur ni les menus précédemment enregistrés.

### Sous-tâches

- [ ] Ajouter à l'éditeur un bouton de téléchargement PDF avec un libellé et un nom accessibles.
- [ ] Connecter le bouton au générateur de K28 et récupérer son résultat PDF.
- [ ] Attendre la fin de la génération avant d'initialiser le téléchargement côté navigateur.
- [ ] Définir un nom de fichier explicite et stable, avec une date au format `AAAA-MM-JJ`.
- [ ] Gérer les états de chargement, l'anti-double-déclenchement et les erreurs de génération ou d'initialisation du téléchargement.
- [ ] Vérifier que le PDF téléchargé correspond au menu courant et s'ouvre dans un lecteur PDF.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3 et module d'export PDF défini en K28.
- **Composant, endpoint API ou données :** action de téléchargement dans l'éditeur ; résultat PDF généré à partir de l'aperçu K17 et de ses réglages K20.
- **Téléchargement :** déclencher le téléchargement côté client depuis le résultat de K28, par exemple via un Blob et une URL objet, puis libérer les ressources temporaires après usage.
- **Nom de fichier :** `menu-qwenta-AAAA-MM-JJ.pdf`, avec date ISO et sans contenu fourni par l'utilisateur dans le chemin ou le nom.
- **Contraintes :** générer le document avant de déclencher le téléchargement ; ne pas créer un fichier de substitution en cas d'erreur ; ne pas annoncer que l'enregistrement sur le disque est achevé, car le navigateur contrôle cette étape.
- **Référence technique :** génération du document et gestion des erreurs définies en K28.

### K30 — Ajouter le lien vers la commande d'impression

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 2
- **Priorité :** P1 — la story demande un lien d'impression visible depuis l'accueil.
- **Dépendances :** K01, K08.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Commander l'impression d'un menu](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=0ad6d43721308360a87601e617b4fa8f).

### User Story

En tant que restaurateur, je veux accéder au service de commande d'impression de Qwenta depuis la page d'accueil, afin de commander l'impression de mon menu.

### Description

Ajouter sur la page d'accueil un encart permettant au restaurateur d'accéder au service de commande d'impression de Qwenta. Au clic, le back-office s'ouvre dans un nouvel onglet. L'adresse de destination est lue depuis la configuration de l'application et devra être renseignée lorsque Qwenta aura communiqué son URL officielle.

### Critères d'acceptation

- [ ] L'encart de commande d'impression est visible sur la page d'accueil et son libellé indique clairement sa destination.
- [ ] Le clic ouvre le service configuré dans un nouvel onglet, sans remplacer la page de l'application.
- [ ] L'adresse utilisée provient de la configuration de l'application et n'est pas inscrite directement dans le composant Vue.
- [ ] Le lien externe utilise `rel="noopener noreferrer"` avec `target="_blank"`.
- [ ] La variable de configuration et la procédure pour la renseigner sont documentées pour les environnements concernés.
- [ ] L'adresse officielle communiquée par Qwenta est utilisée avant de considérer le lien prêt à être livré ; aucune URL fictive n'est utilisée.

### Sous-tâches

- [ ] Ajouter à la page d'accueil un encart ou lien de commande d'impression avec un libellé accessible.
- [ ] Lire l'URL du service depuis la configuration exposée au client.
- [ ] Configurer l'ouverture du lien externe dans un nouvel onglet avec les attributs de sécurité requis.
- [ ] Documenter le nom de la variable de configuration et la manière de la renseigner.
- [ ] Remplacer la valeur non renseignée par l'URL officielle fournie par Qwenta et vérifier le lien.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3 et Vite.
- **Composant, endpoint API ou données :** encart ou lien externe intégré à la page d'accueil ; aucune API applicative n'est nécessaire pour cette redirection.
- **Configuration :** utiliser une variable publique Vite, par exemple `VITE_QWENTA_PRINT_URL`, documentée pour le développement et le déploiement. La valeur définitive dépend de l'URL officielle communiquée par Qwenta.
- **Sécurité :** utiliser `target="_blank"` et `rel="noopener noreferrer"` pour le lien externe.
- **Contraintes :** ne pas coder en dur une URL provisoire dans le composant ni présumer de la destination du service ; une variable Vite est exposée au navigateur et ne doit contenir aucun secret.

### K31 — Afficher les mentions légales

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 3
- **Priorité :** P2 — Informations légales.
- **Dépendances :** K01 — Initialiser l'application Vue 3.
- **Maquette :** Sans objet — contenu fourni par Qwenta.
- **User story d'origine :** Informations légales (P2).

### User story

En tant que visiteur, je veux consulter les mentions légales et voir « Tous droits réservés » sur les pages, afin de connaître l'éditeur du service.

### Description

Ajouter la mention « Tous droits réservés » dans le pied de page commun, et une modale qui affiche les mentions légales. Le texte n'est pas écrit dans le composant Vue : il est lu depuis un contenu du site.

### Critères d'acceptation

- [ ] Étant donné une page de l'application, lorsque elle s'affiche, alors « Tous droits réservés » est visible sans action supplémentaire.
- [ ] Étant donné le lien des mentions légales, lorsque le visiteur l'active, alors une modale affiche le texte fourni, sans quitter la page.
- [ ] Le texte juridique peut être remplacé sans modifier la logique du composant.
- [ ] Tant que Qwenta n'a pas fourni le texte définitif, la modale ne présente pas un texte inventé comme officiel.
- [ ] La modale se ferme au clavier et le focus revient à l'élément qui l'a ouverte.

### Sous-tâches

- [ ] Ajouter la mention fixe dans le pied de page du layout.
- [ ] Créer la modale et le lien qui l'ouvre.
- [ ] Charger le texte depuis un contenu séparé du composant.
- [ ] Prévoir l'emplacement du texte définitif envoyé par Qwenta.
- [ ] Vérifier l'ouverture, la fermeture et le retour du focus au clavier.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3, HTML et CSS.
- **Composant, endpoint API ou données :** pied de page commun et modale ; aucun endpoint. Le texte est un contenu statique versionné, pas une donnée PostgreSQL.
- **Contraintes :** la modale est utilisable au clavier ; ne pas inventer le texte juridique définitif.
- **Document technique :** spécifications fonctionnelles, mentions légales.

### K32 — Ajouter le lien vers les tarifs Qwenta

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 2
- **Priorité :** P2 — Tarifs.
- **Dépendances :** K01, K08.
- **Maquette :** Page d'accueil, même principe que le lien d'impression.
- **User story d'origine :** Tarifs (P2).

### User story

En tant que restaurateur, je veux ouvrir la page des tarifs de Qwenta, afin de consulter les prix du service.

### Description

Ajouter un lien vers la page des tarifs, ouvert dans un nouvel onglet. L'adresse vient de la configuration, comme pour la commande d'impression (K30). Menu Maker n'affiche pas lui-même les prix.

### Critères d'acceptation

- [ ] Le lien est visible et son libellé indique qu'il mène aux tarifs Qwenta.
- [ ] Le clic ouvre la destination dans un nouvel onglet, sans remplacer l'application.
- [ ] L'adresse est lue depuis la configuration et n'est pas écrite dans le composant.
- [ ] Le lien utilise `target="_blank"` et `rel="noopener noreferrer"`.
- [ ] Aucune URL fictive n'est présentée comme la page officielle tant que Qwenta ne l'a pas communiquée.

### Sous-tâches

- [ ] Ajouter le lien sur la page prévue par la maquette.
- [ ] Lire l'URL depuis une variable publique Vite, par exemple `VITE_QWENTA_PRICING_URL`.
- [ ] Documenter la variable.
- [ ] Vérifier l'ouverture dans un nouvel onglet une fois l'URL officielle connue.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3 et Vite.
- **Composant, endpoint API ou données :** lien externe ; aucune API applicative. Les tarifs restent sur le site de Qwenta.
- **Sécurité :** `target="_blank"` et `rel="noopener noreferrer"` ; la variable Vite ne contient aucun secret.
- **Document technique :** spécifications fonctionnelles, page des tarifs.

### K33 — Rediriger vers Deliveroo

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 2
- **Priorité :** P2 — Exportation Deliveroo.
- **Dépendances :** K17 — Afficher l'aperçu du menu courant.
- **Maquette :** Parcours de diffusion du menu.
- **User story d'origine :** Exportation Deliveroo (P2).

### User story

En tant que restaurateur, je veux accéder à Deliveroo depuis mon menu, afin de le diffuser sur cette plateforme.

### Description

Ajouter une action qui ouvre Deliveroo dans un nouvel onglet. C'est une redirection : aucune donnée du menu n'est envoyée.

### Critères d'acceptation

- [ ] Étant donné un menu en cours, lorsque le restaurateur choisit Deliveroo, alors le service configuré s'ouvre dans un nouvel onglet.
- [ ] Aucune donnée du menu n'est envoyée à Deliveroo par cette tâche.
- [ ] L'adresse provient de la configuration et utilise `rel="noopener noreferrer"`.
- [ ] Aucune intégration à la Menu API Deliveroo n'est mise en place.

### Sous-tâches

- [ ] Ajouter l'action Deliveroo sur le parcours de diffusion.
- [ ] Lire l'URL depuis la configuration publique.
- [ ] Vérifier qu'aucun appel réseau ne transmet le contenu du menu.
- [ ] Vérifier que le clic ouvre Deliveroo sans envoyer le contenu du menu.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3.
- **Composant, endpoint API ou données :** action de redirection ; pas d'endpoint Menu Maker, pas d'appel à la Menu API Deliveroo.
- **Contraintes :** ne pas coder en dur une URL provisoire comme destination officielle.
- **Document technique :** [Deliveroo — Menu API](https://api-docs.deliveroo.com/docs/menu-api-overview), consultée pour écarter l'intégration tant qu'elle n'est pas demandée.

### K34 — Générer les images carrées du menu

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 5
- **Priorité :** P2 — Partage sur Instagram.
- **Dépendances :** K17, K20.
- **Maquette :** Aperçu du menu.
- **User story d'origine :** Partage sur Instagram (P2).

### User story

En tant que restaurateur, je veux obtenir des images carrées de mon menu, afin de les publier sur Instagram.

### Description

Produire des visuels carrés à partir de l'aperçu du menu. Capturer le rendu HTML avec `html-to-image`, puis recadrer au format carré. Le restaurateur peut télécharger les fichiers. Le téléchargement local suffit pour le partage.

### Critères d'acceptation

- [ ] Étant donné un menu affiché dans l'aperçu, lorsque la génération est demandée, alors au moins une image carrée est produite à partir du contenu du menu, sans les contrôles de l'éditeur.
- [ ] L'image reprend les plats visibles, la typographie et la couleur sélectionnées.
- [ ] Le restaurateur peut télécharger le fichier généré.
- [ ] Si la capture échoue, un message l'indique et aucun fichier incomplet n'est présenté comme réussi.
- [ ] Chaque image produite est carrée et téléchargeable.

### Sous-tâches

- [ ] Isoler la zone d'aperçu à capturer.
- [ ] Prototyper la capture avec `html-to-image` et un recadrage carré.
- [ ] Proposer le téléchargement du fichier.
- [ ] Signaler l'échec de capture sans fichier trompeur.
- [ ] Vérifier que les fichiers téléchargés sont carrés.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3, `html-to-image`. Cloudinary seulement si la conservation des fichiers est demandée.
- **Composant, endpoint API ou données :** action sur l'écran d'aperçu ; pas d'API Instagram.
- **Contraintes :** ne pas capturer les boutons de l'éditeur ; piste à évaluer, comme pour le PDF.
- **Document technique :** [html-to-image](https://github.com/bubkoo/html-to-image). Les spécifications fonctionnelles demandent le partage sur Instagram.

### K35 — Rediriger vers Instagram après les images

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 2
- **Priorité :** P2 — Partage sur Instagram.
- **Dépendances :** K34.
- **Maquette :** Parcours de partage.
- **User story d'origine :** Partage sur Instagram (P2).

### User story

En tant que restaurateur, je veux être redirigé vers Instagram après avoir préparé mes images, afin de publier mon menu moi-même.

### Description

Après la génération des images, proposer un lien vers Instagram. Le restaurateur publie lui-même. Aucune API Meta.

### Critères d'acceptation

- [ ] Étant donné les images générées, lorsque le restaurateur continue, alors Instagram s'ouvre dans un nouvel onglet.
- [ ] L'application n'envoie pas les images à l'API Instagram.
- [ ] Le lien utilise `rel="noopener noreferrer"`.
- [ ] Le parcours indique que le restaurateur publie lui-même.

### Sous-tâches

- [ ] Ajouter l'action « Continuer sur Instagram » après K34.
- [ ] Ouvrir la destination configurée dans un nouvel onglet.
- [ ] Vérifier qu'aucun jeton Meta n'est présent dans le client.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3.
- **Composant, endpoint API ou données :** lien externe ; pas d'API Meta.
- **Contraintes :** ne pas stocker de secret Instagram dans le front.
- **Document technique :** [Content Publishing — Instagram Platform](https://developers.facebook.com/docs/instagram-platform/content-publishing/), consultée pour écarter la publication directe.

### K36 — Ajouter l'action de déconnexion

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 2
- **Priorité :** P2 — Déconnexion.
- **Dépendances :** K07, K37.
- **Maquette :** Interface connectée.
- **User story d'origine :** Déconnexion (P2).

### User story

En tant que restaurateur connecté, je veux me déconnecter, afin de quitter mon compte sur cet appareil.

### Description

Ajouter une action visible dans l'interface authentifiée. Elle appelle la route de déconnexion puis ramène le restaurateur sur la page publique. Elle ne se contente pas de masquer les écrans privés.

### Critères d'acceptation

- [ ] Étant donné un restaurateur connecté, lorsque il active « Se déconnecter », alors l'application appelle `POST /api/auth/logout`.
- [ ] Après une réponse réussie, les écrans privés ne sont plus accessibles sans une nouvelle connexion.
- [ ] En cas d'échec réseau, la session n'est pas présentée comme fermée.

### Sous-tâches

- [ ] Placer l'action dans l'interface connectée.
- [ ] Appeler la route K37.
- [ ] Rediriger vers la page publique seulement après succès.
- [ ] Vérifier qu'un rafraîchissement ne réaffiche pas le dashboard.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3.
- **Composant, endpoint API ou données :** action d'interface ; `POST /api/auth/logout`.
- **Contraintes :** ne pas considérer la déconnexion réussie si la requête échoue.
- **Document technique :** section authentification des spécifications techniques.

### K37 — Invalider la session côté serveur

- **Développeur :** Jérémy Roussel — Back-end
- **Story Points :** 3
- **Priorité :** P2 — Déconnexion.
- **Dépendances :** K06 — Implémenter le parcours d'authentification par e-mail.
- **Maquette :** Sans objet — API.
- **User story d'origine :** Déconnexion (P2).

### User story

En tant que restaurateur connecté, je veux que le serveur oublie ma session, afin qu'un autre utilisateur de l'appareil ne retrouve pas mon compte.

### Description

Exposer `POST /api/auth/logout`. La route met fin à la session créée lors de la connexion. Le mécanisme suit celui retenu dans K06 : si la session est un cookie, le cookie est effacé avec les mêmes attributs de sécurité. Les routes privées refusent ensuite les requêtes de cette session.

### Critères d'acceptation

- [ ] Étant donné une session valide, lorsque `POST /api/auth/logout` est appelé, alors la session ne permet plus d'accéder aux routes privées.
- [ ] Une seconde déconnexion ne provoque pas d'erreur serveur.
- [ ] Le jeton ou l'identifiant de session n'est pas écrit dans les logs.
- [ ] Le client ne peut pas déclarer lui-même qu'une session est close sans passer par cette route.

### Sous-tâches

- [ ] Ajouter la route sur le routeur Express.
- [ ] Invalider la session selon le mécanisme choisi en K06.
- [ ] Vérifier le refus d'une route privée après déconnexion.
- [ ] Vérifier qu'aucun secret n'est journalisé.

### Spécifications techniques

- **Outils ou librairies :** Node.js, Express.
- **Composant, endpoint API ou données :** `POST /api/auth/logout`.
- **Contraintes :** la fermeture est décidée par le serveur ; même politique de cookie que la connexion si ce mécanisme est retenu.
- **Document technique :** [Express — Production Best Practices: Security](https://expressjs.com/en/advanced/best-practice-security/).

### K38 — Enregistrer les adresses e-mail du compte

- **Développeur :** Jérémy Roussel — Back-end
- **Story Points :** 5
- **Priorité :** P2 — Infos utilisateur.
- **Dépendances :** K04, K06.
- **Maquette :** Sans objet — données.
- **User story d'origine :** Infos utilisateur (P2).

### User story

En tant que restaurateur, je veux ajouter une adresse e-mail et changer mon adresse principale, afin de garder l'accès à mon compte.

### Description

Étendre le modèle du compte avec les adresses du restaurateur. L'adresse principale reste unique. Une adresse ajoutée ou une nouvelle adresse principale n'est confirmée qu'après un lien à usage unique, le même principe que K06.

### Critères d'acceptation

- [ ] Une table ou des colonnes distinguent l'adresse principale des adresses secondaires et leur état vérifié.
- [ ] Deux comptes ne peuvent pas avoir la même adresse normalisée.
- [ ] Étant donné une demande de changement d'adresse principale, lorsque le lien n'a pas été confirmé, alors l'ancienne adresse principale reste active.
- [ ] Seule l'empreinte du lien est stockée, comme pour K06.
- [ ] Une adresse non confirmée ne remplace pas l'adresse principale.

### Sous-tâches

- [ ] Définir le stockage des adresses liées à `users`.
- [ ] Ajouter les routes d'ajout et de confirmation.
- [ ] Réutiliser le jeton à usage unique de K06.
- [ ] Refuser une adresse déjà utilisée par un autre compte.
- [ ] Tester qu'un lien expiré ne change pas l'adresse principale.

### Spécifications techniques

- **Outils ou librairies :** PostgreSQL, Express, `pg`.
- **Composant, endpoint API ou données :** adresses liées à `users` ; routes authentifiées sous le compte courant. Le serveur déduit le propriétaire de la session.
- **Contraintes :** ne pas remplacer l'adresse principale avant confirmation ; ne pas journaliser le jeton.
- **Document technique :** spécifications techniques, section authentification.

### K39 — Afficher la page des informations du compte

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 3
- **Priorité :** P2 — Infos utilisateur.
- **Dépendances :** K38.
- **Maquette :** Espace compte.
- **User story d'origine :** Infos utilisateur (P2).

### User story

En tant que restaurateur, je veux voir et modifier les adresses e-mail de mon compte, afin de savoir laquelle sert à me connecter.

### Description

Page authentifiée qui liste l'adresse principale et les adresses secondaires, et qui envoie les demandes prévues par K38. Elle affiche l'état « en attente de confirmation » sans prétendre que le changement est déjà fait.

### Critères d'acceptation

- [ ] Étant donné un restaurateur connecté, lorsque il ouvre la page, alors il voit son adresse principale.
- [ ] Il peut saisir une nouvelle adresse et envoyer la demande.
- [ ] Une adresse en attente n'est pas affichée comme principale.
- [ ] Les erreurs de l'API sont affichées sans effacer la saisie.

### Sous-tâches

- [ ] Créer la vue compte.
- [ ] Afficher les adresses renvoyées par K38.
- [ ] Envoyer le formulaire d'ajout ou de changement.
- [ ] Distinguer visuellement l'adresse confirmée et l'adresse en attente.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3.
- **Composant, endpoint API ou données :** vue compte ; routes de K38.
- **Contraintes :** page accessible seulement avec une session valide.
- **Document technique :** section authentification des spécifications techniques.

### K40 — Construire la page dashboard

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 5
- **Priorité :** P2 — Dashboard.
- **Dépendances :** K07, K23, K41.
- **Maquette :** Dashboard après connexion.
- **User story d'origine :** Dashboard (P2).

### User story

En tant que restaurateur connecté, je veux retrouver sur un seul écran les actions de création, de diffusion et d'impression, ainsi que les trois derniers articles du blog Qwenta.

### Description

Page d'accueil de l'espace connecté. Elle regroupe les accès déjà prévus par les autres cartes : créer ou reprendre un menu, partager, commander une impression. Elle réserve un emplacement aux trois articles fournis par K41. Si les articles ne sont pas disponibles, le reste du dashboard reste utilisable.

### Critères d'acceptation

- [ ] Étant donné un restaurateur connecté, lorsque il arrive après la connexion, alors le dashboard s'affiche.
- [ ] Les actions de création, de diffusion et d'impression sont présentes et mènent aux parcours correspondants.
- [ ] L'emplacement des articles affiche au plus trois entrées, avec titre, image et lien lorsque K41 les fournit.
- [ ] Si les articles échouent, un message le dit et les autres actions restent disponibles.
- [ ] Un visiteur non connecté n'accède pas à cette page.

### Sous-tâches

- [ ] Créer la vue dashboard et sa garde de session.
- [ ] Relier les actions aux parcours existants.
- [ ] Afficher les trois articles renvoyés par K41.
- [ ] Prévoir l'état vide et l'état d'erreur du bloc articles.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3.
- **Composant, endpoint API ou données :** vue dashboard ; données d'articles via K41 ; menus via K23.
- **Contraintes :** ne pas bloquer la page entière sur l'échec du blog.
- **Document technique :** spécifications techniques, dashboard et articles du blog.

### K41 — Fournir les trois derniers articles du blog

- **Développeur :** Jérémy Roussel — Back-end
- **Story Points :** 3
- **Priorité :** P2 — Dashboard.
- **Dépendances :** K02 — Initialiser l'API REST Express.
- **Maquette :** Bloc articles du dashboard.
- **User story d'origine :** Dashboard (P2).

### User story

En tant que restaurateur, je veux voir les trois derniers articles du blog Qwenta, afin d'ouvrir ceux qui m'intéressent.

### Description

Route authentifiée qui renvoie au plus trois articles : titre, image de couverture, lien. Elle lit le flux du blog Qwenta depuis la configuration serveur. Le front ne connaît pas cette adresse.

### Critères d'acceptation

- [ ] La route renvoie au plus trois articles, du plus récent au plus ancien, avec titre, image et lien lorsqu'ils existent.
- [ ] L'URL de la source est une variable serveur, absente du bundle Vue.
- [ ] Si la source ne répond pas, la route renvoie une erreur explicite sans inventer d'articles.
- [ ] Le front n'appelle pas le blog directement.

### Sous-tâches

- [ ] Ajouter la route Express.
- [ ] Lire la source configurée et ne garder que les trois premiers éléments utiles.
- [ ] Normaliser titre, image et lien.
- [ ] Documenter la variable qui contient l'adresse du flux.

### Spécifications techniques

- **Outils ou librairies :** Node.js, Express.
- **Composant, endpoint API ou données :** route de lecture seule, par exemple `GET /api/blog/latest`.
- **Contraintes :** délai de lecture limité ; ne pas faire échouer le serveur si le flux est indisponible.
- **Document technique :** spécifications techniques, dashboard et articles du blog.

### K42 — Enregistrer le logo et les couleurs de l'établissement

- **Développeur :** Jérémy Roussel — Back-end
- **Story Points :** 5
- **Priorité :** P3 — Branding restaurateur.
- **Dépendances :** K04, K16.
- **Maquette :** Sans objet — données du compte.
- **User story d'origine :** Branding restaurateur (P3).

### User story

En tant que restaurateur, je veux enregistrer le logo et les couleurs de base de mon établissement, afin de les retrouver sur mes menus.

### Description

Associer au compte un logo et des couleurs de base. Le logo suit le même flux que la photo de plat : Express vérifie le fichier, Cloudinary le stocke, PostgreSQL ne garde que l'identifiant et l'URL. Les couleurs sont enregistrées avec le compte, pas avec chaque menu. Le restaurateur les choisit, comme la couleur du texte.

### Critères d'acceptation

- [ ] Le compte peut référencer un logo Cloudinary sans stocker le fichier dans PostgreSQL.
- [ ] Les couleurs de base sont enregistrées sur le compte et renvoyées avec lui.
- [ ] Un téléversement refusé n'écrit aucune référence.
- [ ] Un restaurateur ne peut pas modifier le logo d'un autre compte.
- [ ] Un fichier image accepté pour une photo de plat est accepté pour le logo.

### Sous-tâches

- [ ] Ajouter les colonnes de branding liées au compte.
- [ ] Ajouter la route de lecture et de mise à jour.
- [ ] Réutiliser la vérification de fichier de K16 pour le logo.
- [ ] Filtrer chaque écriture par le propriétaire de la session.

### Spécifications techniques

- **Outils ou librairies :** PostgreSQL, Express, Cloudinary.
- **Composant, endpoint API ou données :** données de branding sur le compte ; téléversement multipart du logo.
- **Contraintes :** secrets Cloudinary uniquement côté serveur ; référence enregistrée seulement après succès.
- **Document technique :** [Cloudinary — Upload](https://cloudinary.com/documentation/upload_images). Les spécifications fonctionnelles demandent l'enregistrement du logo.

### K43 — Proposer le formulaire de branding

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 5
- **Priorité :** P3 — Branding restaurateur.
- **Dépendances :** K42, K17.
- **Maquette :** Personnalisation de l'établissement.
- **User story d'origine :** Branding restaurateur (P3).

### User story

En tant que restaurateur, je veux choisir le logo et les couleurs de base de mon établissement, afin de les voir sur l'aperçu de mon menu.

### Description

Formulaire authentifié : envoi du logo, choix des couleurs de base, enregistrement via K42, puis application sur l'aperçu. Le restaurateur peut remplacer ou retirer le logo.

### Critères d'acceptation

- [ ] Le restaurateur peut sélectionner un logo et des couleurs, puis enregistrer.
- [ ] Après enregistrement, l'aperçu du menu montre le logo et les couleurs renvoyés par l'API.
- [ ] Un fichier refusé affiche l'erreur de l'API et conserve le logo précédent.
- [ ] Le formulaire n'est pas accessible sans session.

### Sous-tâches

- [ ] Créer le formulaire logo et couleurs.
- [ ] Envoyer le fichier et les couleurs à K42.
- [ ] Appliquer le résultat à l'aperçu K17.
- [ ] Afficher l'erreur sans perdre le branding déjà enregistré.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3.
- **Composant, endpoint API ou données :** formulaire de branding ; routes de K42.
- **Contraintes :** ne pas envoyer le fichier à Cloudinary depuis le navigateur ; passer par Express.
- **Document technique :** section images des spécifications techniques.

## En cours

## À tester

## Terminé

## Modèle de carte à copier

### Titre : [Tâche technique formulée avec un verbe d'action]

- **Développeur :** [Nom et rôle : Front-end ou Back-end]
- **Story Points :** [Estimation selon l'échelle de Fibonacci retenue par l'équipe]
- **Priorité :** [Niveau de priorité et raison]
- **Dépendances :** [Tâche préalable ou « Aucune »]
- **Maquette :** [Lien direct vers la section Figma]

### User story

En tant que [type d'utilisateur], je veux [action], afin de [bénéfice].

**User Story d'origine :** [Lien ou référence vers la User Story source]

### Critères d'acceptation

- [ ] Étant donné [contexte], lorsque [action], alors [résultat vérifiable].
- [ ] [Autre résultat précis et vérifiable]

### Sous-tâches

- [ ] [Première action concrète à réaliser]
- [ ] [Deuxième action concrète à réaliser]

### Spécifications techniques

- **Outils ou librairies :** [À préciser]
- **Composant, endpoint API ou données :** [À préciser]
- **Contraintes :** [Responsive, accessibilité ou autres, si concerné]
- **Document technique :** [Lien vers la section correspondante]

## Repère

- **Critères d'acceptation** : ce qu'on vérifie à la fin.
- **Sous-tâches** : ce qu'on fait pour y arriver.
- **Spécifications techniques** : comment on prévoit de le faire.
- **Story Points** : estimer la complexité avec l'échelle de Fibonacci retenue par l'équipe.
