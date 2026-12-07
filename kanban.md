# Kanban

Découper chaque User Story en tâches techniques décrivant le « comment » du point de vue développeur. Le tableau doit contenir 30 tickets au total, répartis dans les quatre colonnes ci-dessous. Une section visuelle ne correspond donc pas automatiquement à une carte.

## À faire

Les 30 tickets ci-dessous découlent des critères d'acceptation P1 consultés. Ils ne supposent pas de nouvelle fonctionnalité. Estimations Fibonacci initiales à recalibrer par l'équipe ; attribution provisoire à Jérémy Roussel, auteur du document.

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

### K03 — Connecter l'API à MongoDB

- **Développeur :** Jérémy Roussel — Back-end
- **Story Points :** 2
- **Priorité :** P1 — nécessaire à la sauvegarde et à la récupération des comptes et des menus.
- **Dépendances :** K02 — Initialiser l'API REST Express.
- **Maquette :** Sans objet — base de données.

### User story

En tant que restaurateur, je veux que les données de mon compte et de mes menus puissent être enregistrées dans MongoDB, afin de les retrouver lors de mes prochaines utilisations.

**User Story d'origine :** [Menus précédents](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=a5b6d437213082b9b39d01a596d3a122).

### Description

Configurer la connexion entre le serveur Express et MongoDB afin que l'API puisse accéder aux données de l'application. Le serveur ne commencera à écouter les requêtes qu'après une connexion réussie ; la modélisation des données et les opérations sur les comptes et les menus seront traitées dans des tickets distincts.

### Critères d'acceptation

- [ ] Étant donné une variable d'environnement `MONGODB_URI` valide, lorsque le serveur démarre, alors il établit la connexion à MongoDB et inscrit un message de succès explicite dans les logs.
- [ ] L'URI de connexion et ses identifiants sont lus depuis l'environnement et ne sont ni inscrits dans le code source ni versionnés dans Git.
- [ ] Étant donné une URI invalide ou une base de données inaccessible, lorsque le serveur démarre, alors l'erreur est signalée clairement, le processus se termine avec un code d'échec et le serveur HTTP ne commence pas à écouter.
- [ ] Un fichier `.env.example` documente la variable attendue sans contenir d'identifiant réel, et le fichier `.env` local est ignoré par Git.

### Sous-tâches

- [ ] Installer le pilote officiel MongoDB pour Node.js (`mongodb`) et `dotenv`.
- [ ] Ajouter la configuration `MONGODB_URI` et un fichier `.env.example` avec une valeur fictive.
- [ ] Vérifier que `.env` est exclu du contrôle de version dans le `.gitignore` du back-end.
- [ ] Établir la connexion MongoDB avant de démarrer l'écoute HTTP du serveur Express.
- [ ] Signaler explicitement l'échec de connexion et empêcher le serveur de démarrer sans base de données.
- [ ] Tester le démarrage avec une URI valide puis une URI invalide ou une base indisponible.

### Spécifications techniques

- **Outils ou librairies :** Node.js, Express, pilote officiel `mongodb` et `dotenv`.
- **Composant, endpoint API ou données :** configuration de connexion MongoDB lue via `process.env.MONGODB_URI`.
- **Contraintes :** ne pas versionner `.env` ni exposer d'identifiants ; le serveur n'écoute qu'après une connexion réussie.
- **Document technique :** [Liens avec le back-end](specifications-techniques-modele.md#ii-liens-avec-le-back-end).
- **Documentation de référence :** [MongoDB Node.js Driver — Connect to MongoDB](https://www.mongodb.com/docs/drivers/node/current/connect/).

### K04 — Définir les données des comptes et des menus

- **Développeur :** Jérémy Roussel — Back-end
- **Story Points :** 5
- **Priorité :** P1 — définit les données nécessaires à la création et à la récupération des menus.
- **Dépendances :** K03 — Connecter l'API à MongoDB.
- **Maquette :** Sans objet — données.

### User story

En tant que restaurateur, je veux organiser les plats de mes menus en catégories et retrouver mes menus associés à mon compte, afin de construire et gérer mes menus.

**User Stories d'origine :** [Création de plat](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=0786d437213083f9ba3d011ee2802885) et [Menus précédents](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=a5b6d437213082b9b39d01a596d3a122).

### Description

Définir et mettre en place le modèle MongoDB nécessaire aux comptes, menus, catégories et plats. Associer chaque menu à son propriétaire, représenter ses catégories et ses plats, puis documenter et appliquer les règles de validation. Les endpoints de création et de récupération seront réalisés dans des tickets distincts.

### Critères d'acceptation

- [ ] Les collections `users` et `menus` ainsi que leurs champs et types BSON sont définis et documentés.
- [ ] Chaque document de menu possède un identifiant de propriétaire (`ownerId`) et une date de création ; un index permet de retrouver les menus d'un propriétaire.
- [ ] Un menu peut contenir plusieurs catégories, et chaque catégorie plusieurs plats, selon le choix de modélisation documenté.
- [ ] Chaque plat contient les champs `name`, `price`, `description` et une référence à sa photo hébergée sur Cloudinary.
- [ ] Les champs obligatoires, types et règles de validation sont documentés et appliqués aux collections.
- [ ] Un exemple de menu valide passe la validation ; un document incomplet ou dont le prix est invalide est refusé.

### Sous-tâches

- [ ] Identifier les champs et types nécessaires aux comptes, menus, catégories et plats à partir des User Stories.
- [ ] Définir les collections `users` et `menus` et leurs relations.
- [ ] Choisir et justifier l'intégration ou la référence des catégories et des plats dans le modèle MongoDB.
- [ ] Définir les champs obligatoires et les règles de validation, notamment pour le nom, le prix et la référence de photo.
- [ ] Configurer les validateurs MongoDB et l'index nécessaire pour retrouver les menus par propriétaire.
- [ ] Vérifier le modèle avec un document de menu valide et des données invalides.

### Spécifications techniques

- **Outils ou librairies :** MongoDB et le pilote officiel `mongodb` pour Node.js.
- **Composant, endpoint API ou données :** collections `users` et `menus` ; `menus.ownerId` référence le propriétaire du menu.
- **Contraintes :** stocker une référence Cloudinary pour la photo, pas le fichier image ; documenter le choix entre documents imbriqués et références pour les catégories et les plats.
- **Document technique :** [MongoDB — modélisation des données](https://www.mongodb.com/docs/manual/data-modeling/).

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
- **Dépendances :** K02 — Initialiser l'API REST Express ; K03 — Connecter l'API à MongoDB ; K04 — Définir les données des comptes et des menus.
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
- [ ] Étant donné un jeton de confirmation valide pour une nouvelle adresse, lorsque `POST /api/auth/verify` est appelée, alors le compte est créé dans MongoDB et une session authentifiée est établie.
- [ ] Étant donné un jeton de connexion valide pour un compte existant, lorsque `POST /api/auth/verify` est appelée, alors une session authentifiée est établie pour ce compte.
- [ ] Étant donné un jeton inconnu, expiré ou déjà utilisé, lorsque `POST /api/auth/verify` est appelée, alors l'authentification est refusée et aucune session n'est établie.
- [ ] Les identifiants du fournisseur d'e-mails et la durée de validité sont configurés par variables d'environnement ; changer de fournisseur ne nécessite pas de modifier la logique métier d'authentification.

### Sous-tâches

- [ ] Définir `POST /api/auth/request` pour recevoir et valider une adresse e-mail.
- [ ] Rechercher le compte existant et choisir le modèle de courriel de connexion ou de confirmation.
- [ ] Générer un jeton aléatoire sécurisé, enregistrer son empreinte et sa date d'expiration dans MongoDB.
- [ ] Définir `POST /api/auth/verify` pour vérifier l'empreinte, l'expiration et l'usage unique du jeton.
- [ ] Créer le compte dans MongoDB uniquement après validation d'un lien de confirmation valide.
- [ ] Établir la session de l'utilisateur après validation d'un lien de connexion ou de confirmation.
- [ ] Isoler l'envoi derrière un service configurable et charger ses identifiants depuis l'environnement.
- [ ] Gérer explicitement les erreurs d'envoi et les jetons invalides, expirés ou déjà utilisés.
- [ ] Tester les parcours compte existant, nouvelle inscription, jeton invalide, expiré, réutilisé et échec du fournisseur d'e-mails.

### Spécifications techniques

- **Outils ou librairies :** Node.js, Express et pilote officiel MongoDB pour Node.js.
- **Composant, endpoint API ou données :** `POST /api/auth/request` et `POST /api/auth/verify` ; comptes enregistrés dans MongoDB et jetons temporaires stockés sous forme d'empreinte.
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
- [ ] Étant donné un écran d'ordinateur ou mobile, lorsque la page est consultée, alors les trois sections restent lisibles et leur mise en page s'adapte à la largeur de l'écran.
- [ ] À une largeur de viewport de 320 px ou plus, aucun débordement horizontal ne gêne la consultation.

### Sous-tâches

- [ ] Examiner la maquette Figma et relever le contenu, l'ordre et les ressources visuelles des trois sections.
- [ ] Créer la vue Vue.js de la landing page publique.
- [ ] Développer la section bannière selon la maquette.
- [ ] Développer la section sur la personnalisation du menu.
- [ ] Développer la section des explications étape par étape.
- [ ] Mettre en forme les sections avec CSS responsive.
- [ ] Vérifier l'accès sans authentification et l'affichage aux formats ordinateur et mobile, notamment à 320 px.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3, JavaScript, HTML et CSS.
- **Composant, endpoint API ou données :** vue de landing page et composants dédiés à ses sections ; aucune API métier requise par ce ticket.
- **Contraintes :** page publique sans authentification ; mise en page responsive ; respecter le contenu et l'ordre de la maquette Figma.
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
- [ ] Étant donné la modale ouverte, lorsque le restaurateur l'utilise sur un écran mobile ou au clavier, alors le champ et les actions restent accessibles et utilisables conformément à la maquette.
- [ ] L'annulation ou la fermeture de la modale ne transmet pas de catégorie au composant parent.

### Sous-tâches

- [ ] Examiner la modale et ses contrôles dans la maquette Figma.
- [ ] Créer un composant Vue réutilisable pour la modale de catégorie.
- [ ] Ajouter le champ de nom avec son libellé et la validation d'une saisie non vide.
- [ ] Implémenter les actions de validation, d'annulation et de fermeture.
- [ ] Transmettre le nom validé et nettoyé au composant parent sans appeler l'API.
- [ ] Adapter la modale aux petits écrans et vérifier l'utilisation au clavier.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3, JavaScript, HTML et CSS.
- **Composant, endpoint API ou données :** composant réutilisable de modale ; transmettre au parent le nom de catégorie validé.
- **Contraintes :** mise en page utilisable sur mobile et desktop ; ne pas enregistrer la catégorie ni appeler l'API dans ce ticket.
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

- [ ] Étant donné un restaurateur autorisé sur un menu, lorsqu'il envoie une catégorie valide, alors l'API l'enregistre dans MongoDB et renvoie la catégorie créée.
- [ ] Étant donné un restaurateur autorisé sur un menu, lorsqu'il demande les catégories de ce menu, alors l'API ne renvoie que les catégories qui lui sont associées.
- [ ] Étant donné une catégorie existante appartenant au menu, lorsqu'un restaurateur autorisé modifie ses données avec une requête valide, alors les changements sont enregistrés et renvoyés.
- [ ] Étant donné des données absentes, mal formées ou non conformes aux règles de validation, lorsque l'API reçoit la requête, alors elle la refuse avec un statut HTTP d'erreur client et une réponse JSON explicite.
- [ ] Étant donné un menu inexistant ou auquel le restaurateur n'a pas accès, lorsque celui-ci demande ou modifie ses catégories, alors l'API refuse l'opération sans divulguer ni modifier les données du menu.
- [ ] Une catégorie ne peut pas être consultée ou modifiée au moyen d'un identifiant de menu différent de celui auquel elle appartient.

### Sous-tâches

- [ ] Définir les routes REST de création, lecture et modification des catégories associées à un menu.
- [ ] Implémenter l'enregistrement d'une catégorie dans MongoDB conformément au modèle de données K04.
- [ ] Implémenter la récupération des catégories du menu demandé.
- [ ] Implémenter la modification d'une catégorie existante appartenant au menu.
- [ ] Valider les paramètres de route et le corps des requêtes selon les champs et règles définis dans K04.
- [ ] Vérifier, pour chaque opération, que l'utilisateur authentifié est propriétaire du menu et que la catégorie appartient à ce menu.
- [ ] Tester les cas valides, les données invalides, les ressources inexistantes et les accès non autorisés.

### Spécifications techniques

- **Outils ou librairies :** Node.js, Express et MongoDB selon la configuration et le modèle établis dans K02, K03 et K04.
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

Développer les opérations de l'API REST qui valident, enregistrent et récupèrent un ou plusieurs plats dans MongoDB. Chaque plat doit conserver son nom, son prix, sa description et, lorsqu'elle existe, sa référence de photo, et être associé à la catégorie et au menu concernés. L'API doit vérifier que l'utilisateur authentifié est autorisé à accéder au menu et à la catégorie.

### Critères d'acceptation

- [ ] Étant donné un utilisateur autorisé sur le menu et la catégorie, lorsque l'API reçoit un ou plusieurs plats valides, alors elle les enregistre dans MongoDB et renvoie les plats créés.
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
- [ ] Enregistrer les plats dans MongoDB en les associant à la bonne catégorie et au bon menu.
- [ ] Récupérer les plats associés à une catégorie donnée.
- [ ] Préserver la référence de photo lorsqu'elle est fournie sans téléverser le fichier dans ce ticket (voir K16).
- [ ] Tester la création d'un plat et de plusieurs plats, leur récupération, les données invalides et les accès non autorisés.

### Spécifications techniques

- **Outils ou librairies :** Node.js, Express et MongoDB selon la configuration et le modèle établis dans K02, K03 et K04.
- **Composant, endpoint API ou données :** routes REST sous le menu et la catégorie pour créer un ou plusieurs plats et les récupérer ; documents structurés selon K04.
- **Contraintes :** authentifier l'utilisateur et contrôler la propriété du menu et l'appartenance de la catégorie avant chaque opération ; valider les données côté serveur ; renvoyer du JSON avec des statuts HTTP cohérents ; enregistrer uniquement une référence de photo éventuelle, sans téléverser le fichier.
- **Référence technique :** modèle MongoDB défini dans K04 et documentation [Express — Routing](https://expressjs.com/en/guide/routing.html).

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

Permettre au restaurateur de sélectionner une image, de transmettre le fichier à l'API Express et de le téléverser vers Cloudinary côté serveur. Après la réussite du téléversement, enregistrer l'identifiant et l'URL de l'image avec le plat dans MongoDB afin que l'interface puisse afficher la photo associée.

### Critères d'acceptation

- [ ] Le restaurateur peut sélectionner un fichier image depuis son appareil dans le formulaire du plat.
- [ ] Le client transmet le fichier sélectionné à l'API Express dans une requête de téléversement.
- [ ] Avant tout téléversement, le serveur vérifie le type réel du fichier et sa taille selon les limites configurées.
- [ ] L'API utilise les identifiants Cloudinary côté serveur ; aucun secret Cloudinary n'est envoyé au navigateur ni exposé dans la réponse.
- [ ] Étant donné un fichier valide et un plat accessible à l'utilisateur, lorsque le téléversement réussit, alors l'identifiant et l'URL de l'image sont enregistrés avec ce plat dans MongoDB.
- [ ] Après l'enregistrement réussi, l'interface peut afficher la photo associée au plat à partir de son URL.
- [ ] Étant donné un fichier invalide, trop volumineux ou un échec du téléversement, alors l'API renvoie une erreur explicite et aucune référence d'image invalide n'est enregistrée avec le plat.
- [ ] L'accès au téléversement et à la modification du plat est limité à un utilisateur autorisé sur le menu concerné.

### Sous-tâches

- [ ] Ajouter ou réutiliser le sélecteur de fichier image du formulaire défini dans K13.
- [ ] Transmettre le fichier à une route Express dédiée au plat, dans un format adapté au téléversement.
- [ ] Valider côté serveur le type réel et la taille du fichier à partir des limites configurées.
- [ ] Configurer le client Cloudinary côté serveur sans exposer ses identifiants au front-end.
- [ ] Téléverser le fichier valide vers Cloudinary.
- [ ] Enregistrer l'identifiant et l'URL renvoyés par Cloudinary sur le plat correspondant dans MongoDB.
- [ ] Vérifier que l'utilisateur est autorisé à modifier le plat, sa catégorie et son menu.
- [ ] Retourner une erreur explicite en cas de validation ou de téléversement échoué et ne pas enregistrer de référence invalide.
- [ ] Afficher la photo associée dans l'interface après confirmation de l'API.
- [ ] Tester les fichiers valides, les types refusés, les tailles dépassant la limite et les échecs de téléversement.

### Spécifications techniques

- **Outils ou librairies :** Vue.js 3, Node.js, Express, MongoDB et Cloudinary.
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
- **Priorité :** P1 — le menu visualisé doit refléter ses réglages.
- **Dépendances :** K18, K19.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Style de menu](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=9c86d4372130822487648197cc0e04cc).
- **Description :** Relier les contrôles de style à l'aperçu du menu.
- **Critères d'acceptation :** typographie et couleur choisies apparaissent dans le menu visualisé.
- **Sous-tâches :** relier les valeurs au modèle du menu ; vérifier les changements des deux réglages.
- **Spécifications techniques :** état réactif Vue 3 ; voir [les spécifications techniques](specifications-techniques-modele.md).

### K21 — Enregistrer et récupérer un menu

- **Développeur :** Jérémy Roussel — Back-end
- **Story Points :** 5
- **Priorité :** P1 — nécessaire aux menus précédents.
- **Dépendances :** K04, K06.
- **Maquette :** Sans objet — API.
- **User story d'origine :** [Menus précédents](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=a5b6d437213082b9b39d01a596d3a122).
- **Description :** Créer les opérations serveur de création et de lecture des menus d'un restaurateur.
- **Critères d'acceptation :** un menu enregistré peut être récupéré par son propriétaire.
- **Sous-tâches :** créer les routes ; associer les menus au compte connecté.
- **Spécifications techniques :** API REST Express et MongoDB ; vérifier le propriétaire côté serveur.

### K22 — Relier l'éditeur à la sauvegarde des menus

- **Développeur :** Jérémy Roussel — Full-stack
- **Story Points :** 5
- **Priorité :** P1 — rend les menus persistants.
- **Dépendances :** K17, K20, K21.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Menus précédents](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=a5b6d437213082b9b39d01a596d3a122).
- **Description :** Envoyer le menu et ses réglages à l'API pour les conserver.
- **Critères d'acceptation :** le menu créé est sauvegardé et peut être rechargé.
- **Sous-tâches :** connecter l'action de sauvegarde ; afficher les états de réussite et d'erreur.
- **Spécifications techniques :** client Vue 3, API Express et document MongoDB.

### K23 — Afficher les menus précédents et leur date

- **Développeur :** Jérémy Roussel — Full-stack
- **Story Points :** 3
- **Priorité :** P1 — critères explicites de la story.
- **Dépendances :** K21.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Menus précédents](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=a5b6d437213082b9b39d01a596d3a122).
- **Description :** Charger et présenter les menus créés par le restaurateur.
- **Critères d'acceptation :** chaque menu précédent apparaît avec sa date de création.
- **Sous-tâches :** récupérer les menus ; afficher la liste et les dates.
- **Spécifications techniques :** endpoint de lecture Express et vue Vue 3.

### K24 — Ouvrir un menu précédent dans l'éditeur

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 3
- **Priorité :** P1 — la modification des menus précédents est requise.
- **Dépendances :** K17, K23.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Menus précédents](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=a5b6d437213082b9b39d01a596d3a122).
- **Description :** Charger le menu choisi avec son contenu et ses réglages.
- **Critères d'acceptation :** l'éditeur affiche les données du menu sélectionné.
- **Sous-tâches :** déclencher la lecture ; hydrater l'état de l'éditeur.
- **Spécifications techniques :** endpoint de lecture et état Vue 3.

### K25 — Mettre à jour un menu existant

- **Développeur :** Jérémy Roussel — Back-end
- **Story Points :** 3
- **Priorité :** P1 — la story permet de modifier un menu précédent.
- **Dépendances :** K21, K24.
- **Maquette :** Sans objet — API.
- **User story d'origine :** [Menus précédents](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=a5b6d437213082b9b39d01a596d3a122).
- **Description :** Enregistrer les modifications apportées à un menu existant.
- **Critères d'acceptation :** après sauvegarde, le menu rechargé contient les dernières modifications.
- **Sous-tâches :** créer la route de mise à jour ; vérifier le propriétaire du menu.
- **Spécifications techniques :** endpoint REST Express et mise à jour du document MongoDB.

### K26 — Supprimer un menu précédent

- **Développeur :** Jérémy Roussel — Full-stack
- **Story Points :** 3
- **Priorité :** P1 — la suppression est un critère d'acceptation.
- **Dépendances :** K21, K23.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Menus précédents](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=a5b6d437213082b9b39d01a596d3a122).
- **Description :** Permettre de supprimer un menu depuis la liste et traiter la demande côté API.
- **Critères d'acceptation :** le menu supprimé ne figure plus dans la liste et ne peut plus être chargé.
- **Sous-tâches :** ajouter l'action de suppression ; vérifier l'accès et le résultat serveur.
- **Spécifications techniques :** route REST Express, contrôle du propriétaire et mise à jour de la liste Vue 3.

### K27 — Créer un nouveau menu depuis la liste

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 2
- **Priorité :** P1 — action explicitement demandée dans la vue des menus précédents.
- **Dépendances :** K23.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Menus précédents](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=a5b6d437213082b9b39d01a596d3a122).
- **Description :** Ajouter l'action qui démarre la création d'un nouveau menu depuis cette vue.
- **Critères d'acceptation :** l'action ouvre un éditeur vierge sans modifier les menus existants.
- **Sous-tâches :** ajouter le bouton ; initialiser l'état d'un nouveau menu.
- **Spécifications techniques :** navigation Vue 3 et état initial de menu.

### K28 — Générer un PDF à partir du menu

- **Développeur :** Jérémy Roussel — Full-stack
- **Story Points :** 5
- **Priorité :** P1 — le téléchargement PDF est demandé en un clic.
- **Dépendances :** K17, K20.
- **Maquette :** Sans objet — export.
- **User story d'origine :** [Exportation PDF](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=b1b6d4372130824f812481218c5649e5).
- **Description :** Prototyper la génération d'un PDF reprenant le menu affiché.
- **Critères d'acceptation :** le fichier produit contient le menu courant et s'ouvre comme PDF.
- **Sous-tâches :** convertir le rendu ; vérifier les polices, la mise en page et la qualité.
- **Spécifications techniques :** piste actuelle `html-to-image` et jsPDF ; choix à confirmer après essai, voir [les spécifications techniques](specifications-techniques-modele.md).

### K29 — Déclencher le téléchargement PDF en un clic

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 2
- **Priorité :** P1 — critère explicite de la story PDF.
- **Dépendances :** K28.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Exportation PDF](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=b1b6d4372130824f812481218c5649e5).
- **Description :** Ajouter l'action qui génère puis télécharge le PDF du menu courant.
- **Critères d'acceptation :** un clic déclenche le téléchargement du PDF correspondant au menu affiché.
- **Sous-tâches :** connecter le bouton au générateur ; vérifier le nom et le contenu du fichier.
- **Spécifications techniques :** client Vue 3 et module d'export PDF du ticket K28.

### K30 — Ajouter le lien vers la commande d'impression

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 2
- **Priorité :** P1 — la story demande un lien d'impression visible depuis l'accueil.
- **Dépendances :** K01, K08.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Commander l'impression d'un menu](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=0ad6d43721308360a87601e617b4fa8f).
- **Description :** Ajouter l'encart d'impression qui ouvre le back-office de Qwenta dans un nouvel onglet.
- **Critères d'acceptation :** l'encart est visible sur l'accueil et ouvre la destination configurée dans un nouvel onglet.
- **Sous-tâches :** ajouter l'encart ; lire l'URL depuis la configuration ; documenter la variable à configurer avec l'URL fournie par Qwenta.
- **Spécifications techniques :** lien externe Vue 3 avec `target="_blank"` et `rel="noopener noreferrer"` ; l'URL de destination reste une valeur de configuration, pas une décision fonctionnelle.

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
