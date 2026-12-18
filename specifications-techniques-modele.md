# Spécifications techniques

<div align="center">

**Menu Maker by Qwenta**

</div>

| Version | Statut | Auteur | Date | Approbation |
|---|---|---|---|---|
| 0.4 | Brouillon — proposition technique à valider | Jérémy Roussel | 2026-12-07 | Souphiane |
| 0.5 | P2 et P3 ajoutés après la soutenance | Jérémy Roussel | 2026-12-18 | Souphiane |

## Sommaire

1. [Objectif du projet](#objectif-du-projet)
2. [Principe de fonctionnement](#principe-de-fonctionnement)
3. [Choix technologiques](#i-choix-technologiques)
4. [Liens avec le back-end](#ii-liens-avec-le-back-end)
5. [Domaine et hébergement](#iii-préconisations-concernant-le-domaine-et-lhebergement)
6. [Accessibilité](#iv-accessibilité)
7. [Sécurité](#v-recommandations-en-termes-de-sécurité)
8. [Maintenance](#vi-maintenance-du-site-et-futures-mises-à-jour)
9. [User stories P2 et P3](#vii-user-stories-p2-et-p3)

## Objectif du projet

Menu Maker est une application destinée aux restaurateurs. L'objectif initial est de leur permettre de créer facilement un menu personnalisé et professionnel, sans avoir besoin de savoir utiliser des logiciels de design ou de maîtriser la mise en page.

L'utilisateur est guidé tout au long de la création de son menu. À chaque choix qu'il effectue, il bénéficie d'un rendu instantané qui lui permet de visualiser le résultat.

L'application doit permettre au restaurateur de :

- Créer un compte, se connecter par e-mail et se déconnecter.
- Créer, modifier et sélectionner des catégories, puis ajouter autant de plats que nécessaire ; chaque plat comprend un nom, un prix, une description et une photo.
- Personnaliser le menu en choisissant une typographie et une couleur de texte.
- Visualiser instantanément le rendu de ses choix.
- Retrouver ses menus précédents, leur date de création, les modifier ou les supprimer, et créer un nouveau menu depuis cette vue.
- Télécharger son menu au format PDF en un seul clic.
- Gérer les adresses e-mail associées à son compte et modifier l'adresse principale.
- En P3, ajouter, modifier ou supprimer le logo et les couleurs de base de l'établissement.
- Accéder au tableau de bord, aux actions de création, diffusion et impression, ainsi qu'aux trois derniers articles du blog Qwenta.
- Commander l'impression de son menu via un lien vers le back-office Qwenta, ouvert dans un nouvel onglet.
- Partager son menu sur Instagram avec des images carrées, puis être redirigé vers Instagram.
- Être redirigé vers l'application Deliveroo pour diffuser son menu ; la nature de la connexion reste à préciser.
- Consulter les mentions légales dans une modale, afficher « Tous droits réservés » sur toutes les pages et accéder à la page des tarifs de Qwenta dans un nouvel onglet.

Le logiciel prend en charge la mise en page et la présentation visuelle du menu. Le restaurateur n'a donc pas besoin de compétences particulières en design : il renseigne simplement les informations demandées et l'application prépare un produit professionnel, prêt à être exporté, imprimé ou diffusé sur différents supports.

## Principe de fonctionnement

Menu Maker doit faire le lien entre une interface simple d'utilisation, un serveur qui conserve les comptes et les menus, et des services externes.

Le restaurateur se connecte par e-mail, crée des catégories et des plats, personnalise le rendu, puis retrouve ses menus pour les modifier ou les supprimer. Il peut télécharger un PDF en un clic, ouvrir le back-office de Qwenta pour commander une impression, partager le menu sur Instagram et le diffuser sur Deliveroo. L'application est utilisée sur ordinateur.

## I. Choix technologiques

| Besoin | Contraintes | Solution proposée | Description de la solution | Justification |
|---|---|---|---|---|
| Structurer l'application | Séparer l'interface, les appels réseau et la logique serveur. | Architecture Vue.js 3 et Express en couches simples | Côté client, organiser les vues, composants réutilisables, services HTTP et composables d'état réactif. Côté serveur, séparer les routes, les contrôleurs, la logique métier et l'accès aux tables PostgreSQL via une couche de données. | Cette séparation facilite la réutilisation, les tests et la maintenance sans introduire de dépendances d'architecture non nécessaires au prototype. |
| Créer et personnaliser un menu, puis visualiser le rendu | L'interface doit guider le restaurateur et afficher le résultat de ses choix. | Vue.js 3, HTML, CSS et Vite | Construire l'interface de création et de personnalisation du menu avec Vue.js 3 ; utiliser Vite comme serveur de développement et outil de build. | La réactivité de Vue met à jour l'aperçu lorsque les données changent. La documentation Vue recommande Vite pour les nouveaux projets et précise que Vue CLI est en maintenance. Vite fournit un retour rapide pendant le développement grâce au rechargement à chaud. Voir les [fondamentaux de la réactivité](https://fr.vuejs.org/guide/essentials/reactivity-fundamentals.html), les [composants](https://fr.vuejs.org/guide/essentials/component-basics.html), les [composables](https://fr.vuejs.org/guide/reusability/composables.html), les [recommandations d'outillage Vue](https://vuejs.org/guide/scaling-up/tooling.html) et [Pourquoi Vite](https://vite.dev/guide/why). |
| Enregistrer, retrouver et modifier les menus | Les menus doivent être associés au restaurateur et permettre l'affichage de leur date, leur modification et leur suppression. | API REST Node.js / Express et PostgreSQL | Le front-end échange avec une API Express ; celle-ci contrôle les accès et assure le CRUD des menus dans PostgreSQL. | Le [tutoriel PostgreSQL](https://www.postgresql.org/docs/current/tutorial.html) présente les relations, les contraintes et les requêtes SQL. Le pilote [node-postgres](https://node-postgres.com/) permet à Node.js de communiquer avec PostgreSQL. |
| Modéliser les comptes et les menus | Les données doivent être validées et cloisonnées par propriétaire. | Tables relationnelles PostgreSQL | Le compte, les menus, les catégories et les plats sont stockés dans des tables liées par des clés étrangères. Le modèle proposé est détaillé en section II. | Les relations et contraintes d'intégrité référentielle garantissent la cohérence entre restaurateurs, menus, catégories et plats ; le schéma sera confirmé lors de K04. |
| Stocker et préparer les images des menus | Chaque plat peut avoir une photo ; le logo du restaurant est prévu dans la story P3. Les limites de fichiers restent à confirmer. | Cloudinary ; PostgreSQL conserve les références | Les images sont hébergées sur Cloudinary. PostgreSQL conserve leur identifiant et leur URL dans les données du plat ou du menu concerné. Les transformations Cloudinary pourront servir au redimensionnement et au recadrage carré. | Cloudinary fournit une API d'[import d'images](https://cloudinary.com/documentation/upload_images) et des [transformations à la demande](https://cloudinary.com/documentation/image_transformations), adaptées aux variantes d'affichage. |
| Télécharger le menu au format PDF | L'US exige un téléchargement en un clic ; les contraintes d'impression ne sont pas précisées. | Prototype client : html-to-image et jsPDF, à confirmer | K28 génère un objet PDF depuis l'aperçu ; K29 déclenche séparément le téléchargement côté navigateur. Tester polices, images, pagination, résolution et coupures avant de retenir cette approche. | [jsPDF](https://github.com/parallax/jsPDF) permet de générer des PDF côté client et [html-to-image](https://github.com/bubkoo/html-to-image) convertit un élément HTML en image. Cette approche peut rasteriser le texte et produire des fichiers volumineux ; la qualité d'impression doit donc être validée par un prototype. |
| Commander l'impression d'un menu | La story précise un lien ouvert dans un nouvel onglet vers le back-office de Qwenta. | Lien externe configuré vers le back-office | Ouvrir la page de commande du back-office ; l'URL exacte reste à fournir. Aucun échange API n'est demandé par la story actuelle. | Ce parcours suit les critères d'acceptation de l'US « Commander l'impression d'un menu ». |
| Accéder aux services externes | Les spécifications fonctionnelles demandent l'impression, les tarifs, Instagram et Deliveroo. | Liens configurés, sans API tierce | Le back-office Qwenta, la page des tarifs, Instagram et Deliveroo s'ouvrent par une adresse configurée. Instagram ajoute la génération d'images carrées. | Une redirection ne devient pas une intégration API. |
| Préparer le partage du menu sur Instagram | Les spécifications fonctionnelles demandent le partage sur Instagram. La story demande des images carrées, puis une redirection. | Images carrées, puis redirection | Capturer l'aperçu en images carrées avec `html-to-image`, proposer le téléchargement, puis ouvrir Instagram. | Le partage est fait par le restaurateur. Aucune publication via l'API Meta. |
| Diffuser le menu sur Deliveroo | Les spécifications fonctionnelles demandent de diffuser le menu sur Deliveroo. | Redirection vers Deliveroo | Ouvrir Deliveroo depuis le menu. Aucune donnée du menu n'est envoyée. | La diffusion demandée est un accès à Deliveroo, pas une Menu API. |
| Afficher les articles récents du blog Qwenta | Le dashboard présente les trois derniers articles, avec titre, image de couverture et lien. | Lecture serveur d'un flux configuré | Une route Express lit le flux du blog Qwenta et renvoie au plus trois articles. Le front affiche le résultat. | L'écran reste le même si l'adresse du flux change. |

### Partage du menu sur Instagram

**Parcours retenu :** des images carrées sont générées depuis l'aperçu, le restaurateur peut les télécharger, puis l'application ouvre Instagram.

**Piste technique :** mise en page HTML/CSS de l'aperçu, conversion avec `html-to-image`, recadrage carré, puis lien vers Instagram. Cloudinary n'est utilisé que si une image doit être conservée.

## II. Liens avec le back-end

La stack proposée utilise JavaScript, Vue.js 3 et Vite côté client, puis Node.js, Express et PostgreSQL côté serveur. Les choix détaillés ci-dessous traduisent les tickets K01 à K43. Les points indiqués comme à confirmer ne constituent pas encore un contrat d'implémentation validé.

### Organisation de l'application

| Partie | Organisation proposée | Responsabilité |
|---|---|---|
| Client Vue | `src/views/` pour les pages (accueil, connexion, éditeur, menus précédents) ; `src/components/` pour les éléments d'interface réutilisables ; `src/services/` pour les appels HTTP ; `src/composables/` pour la logique réactive partagée. | Les vues composent l'interface ; les composants affichent et émettent des actions ; les services centralisent les requêtes à l'API ; l'état réactif contient le menu courant, son style et les états de chargement/erreur. |
| Serveur Express | Routes et middlewares pour le routage, contrôleurs pour les entrées/sorties HTTP, services pour les règles métier et accès aux tables via une couche de données. | Valider chaque requête, authentifier l'utilisateur, appliquer les règles de propriété, orchestrer PostgreSQL et Cloudinary et renvoyer des réponses JSON. |
| Configuration | Variables d'environnement distinctes pour le serveur et variables publiques Vite pour les seules valeurs nécessaires au navigateur. | Ne jamais exposer au client les identifiants PostgreSQL, Cloudinary ou du fournisseur d'e-mails. |

Cette organisation est une proposition légère, pas une obligation d'adopter une bibliothèque de gestion d'état ou une architecture complexe. L'état du menu peut rester géré par les mécanismes réactifs Vue et des composables tant que le besoin ne justifie pas un outil supplémentaire.

### Modèle relationnel PostgreSQL proposé

Le modèle ci-dessous est à valider et à mettre en œuvre dans K04. Les restaurateurs, menus, catégories et plats sont répartis dans des tables relationnelles reliées par des clés étrangères. L'API peut toujours retourner un menu complet avec ses catégories et ses plats pour l'édition et l'aperçu.

Le recours à PostgreSQL est proposé car les données de Qwenta sont relationnelles : les restaurateurs possèdent des menus, qui regroupent des catégories et des plats. Des tables liées par des clés étrangères, complétées par les contraintes SQL adaptées, permettent de structurer ces relations et de garantir leur cohérence.

| Entité / emplacement | Champs principaux proposés | Relations et règles |
|---|---|---|
| Restaurateur — table `users` | `id` (UUID), `email`, `created_at`, `email_verified_at` | `email` est normalisé et unique. Le compte est créé après validation d'un lien de confirmation. Les jetons temporaires ne sont pas conservés en clair dans cette table. |
| Jeton temporaire — table `auth_tokens` | `id` (UUID), `email`, `token_hash`, `purpose`, `expires_at`, `used_at` | Conserver uniquement l'empreinte du jeton ; vérifier côté serveur son expiration et son usage unique. Durée de validité prévue : 15 minutes (K06). |
| Menu — table `menus` | `id` (UUID), `owner_id`, `created_at`, `updated_at`, `typography`, `text_color` | `owner_id` est une clé étrangère vers `users.id` ; les lectures et écritures sont filtrées par ce propriétaire. Index recommandés sur `owner_id` et `created_at`. |
| Catégorie — table `categories` | `id` (UUID), `menu_id`, `name`, `position` | `menu_id` est une clé étrangère vers `menus.id` avec suppression en cascade. Le nom est obligatoire après suppression des espaces superflus ; `position` permet de conserver l'ordre d'affichage. |
| Plat — table `dishes` | `id` (UUID), `category_id`, `name`, `price`, `description`, `cloudinary_public_id`, `image_url`, `position` | `category_id` est une clé étrangère vers `categories.id` avec suppression en cascade. Le nom et le champ description sont requis ; le prix est de type `NUMERIC` et non négatif. La règle autorisant ou non une description vide reste à confirmer. Les références d'image sont optionnelles ; aucun fichier binaire n'est stocké dans la base. |

Les règles définitives (champs obligatoires, limites de longueur, précision monétaire, format de couleur et liste de polices) sont à fixer en K04. La validation doit être appliquée côté API et renforcée par les contraintes, types et index PostgreSQL. Les tables `users`, `auth_tokens`, `menus`, `categories` et `dishes` restent séparées et reliées par des clés étrangères lorsque pertinent.

### API REST et contrats fonctionnels

Les routes de menus ci-dessous sont définies par les tickets. Les chemins de catégories, de plats et de téléversement sont des exemples REST à finaliser avec K10, K15 et K16. Le contrat commun est JSON, sauf le fichier image envoyé en multipart.

| Méthode et route | Fonction | Authentification et règles principales |
|---|---|---|
| `POST /api/auth/request` | Demander un lien de connexion ou de confirmation par e-mail. | Réponse générique ne révélant pas si un compte existe ; limitation et gestion des erreurs d'envoi à prévoir. |
| `POST /api/auth/verify` | Valider le jeton à usage unique et ouvrir une session ou créer puis authentifier le compte. | Refuser un jeton invalide, expiré ou déjà utilisé. |
| `POST /api/auth/logout` | Fermer la session courante. | Route à confirmer avec le mécanisme de session retenu. |
| `POST /api/menus`, `GET /api/menus` | Créer un menu ou lister ceux du compte connecté. | `owner_id` est attribué côté serveur ; la liste est filtrée par propriétaire. |
| `GET /api/menus/:menuId` | Lire un menu précis. | Filtrer en une même requête par identifiant et propriétaire ; répondre 404 si absent ou non accessible. |
| `PATCH /api/menus/:menuId` | Mettre à jour un menu existant. | Contrôle propriétaire, validation des champs modifiables et aucun upsert. |
| `DELETE /api/menus/:menuId` | Supprimer un menu existant. | Contrôle propriétaire ; répondre 204 après suppression, 404 si absent ou inaccessible. |
| `POST`, `GET`, `PATCH` sous `/api/menus/:menuId/categories` | Créer, lister et modifier les catégories du menu. | Chemins précis à fixer ; vérifier l'accès au menu et l'appartenance de la catégorie. |
| `POST`, `GET` sous `/api/menus/:menuId/categories/:categoryId/dishes` | Créer un ou plusieurs plats et lister ceux de la catégorie. | Chemins précis à fixer ; contrôler le propriétaire, le menu et l'appartenance de la catégorie. |
| `POST` sur une route dédiée au plat, par exemple `/api/menus/:menuId/categories/:categoryId/dishes/:dishId/image` | Recevoir le fichier image avant enregistrement de sa référence. | Multipart ; valider type réel et taille ; secrets Cloudinary uniquement côté serveur ; persister la référence après succès du téléversement. |

Chaque réponse d'erreur doit avoir un statut HTTP cohérent et un corps JSON explicite sans détail interne sensible. Les cas principaux sont : données invalides (`400`), absence d'authentification (`401`), ressource absente ou non autorisée (`404` pour les menus), fichier trop volumineux ou type refusé (`413`/`415`, à confirmer selon le middleware) et erreur serveur ou fournisseur (`5xx`). L'interface distingue toujours chargement, réussite, liste vide et erreur ; elle ne présente pas comme enregistrée une opération refusée ou interrompue.

### Authentification et contrôle d'accès

1. Le client envoie l'adresse à `POST /api/auth/request`. Le serveur normalise l'adresse, prépare un lien de connexion pour un compte existant ou un lien de confirmation pour une nouvelle adresse, puis envoie l'e-mail.
2. Le lien contient un jeton aléatoire, à usage unique et valide 15 minutes. Seule son empreinte est conservée ; le jeton brut ne doit pas être écrit dans les logs.
3. Le client transmet le jeton à `POST /api/auth/verify`. Après validation, le serveur crée le compte si nécessaire et établit une session authentifiée. Le mécanisme exact de session reste à choisir ; un cookie `HttpOnly`, `Secure` en production et `SameSite` adapté est à privilégier si cette option est retenue.
4. Chaque route privée vérifie l'identité authentifiée côté serveur. Le serveur dérive `owner_id` de cette identité et vérifie aussi l'appartenance du menu, de la catégorie et du plat visés ; le client ne peut pas déclarer son propriétaire.

Le parcours d'ajout ou de modification d'adresses e-mail du compte relève de la story P2 « Infos utilisateur » et n'est pas détaillé par les routes P1 ci-dessus.

### Téléversement des images

Le formulaire Vue sélectionne un fichier local, puis le client l'envoie à Express dans une requête multipart. Express vérifie côté serveur le type réel et la taille selon des limites configurées, ainsi que l'autorisation sur le menu et le plat. Le serveur utilise ensuite les identifiants Cloudinary, téléverse l'image et n'enregistre dans PostgreSQL que l'identifiant public et l'URL retournés après réussite. Le navigateur n'obtient aucun secret Cloudinary. En cas d'échec de validation ou de téléversement, l'API retourne une erreur explicite et ne persiste aucune référence invalide.

## III. Préconisations concernant le domaine et l'hébergement

- **Nom de domaine :** sous-domaine de Qwenta, en cours de validation dans les spécifications fonctionnelles.
- **Hébergement du front-end, de l'API et de PostgreSQL :** à choisir selon le budget, les besoins de déploiement et les offres disponibles.
- **Adresses e-mail :** choisir un service d'envoi pour les e-mails d'authentification et de contact prévus par les stories.
- **Configuration des services externes :** garder les URL hors des composants Vue. Prévoir des variables publiques Vite, par exemple `VITE_QWENTA_PRINT_URL`, `VITE_QWENTA_PRICING_URL`, `VITE_INSTAGRAM_URL` et `VITE_DELIVEROO_URL`, puis les documenter dans un fichier d'exemple sans identifiants ni secrets. Ces variables sont intégrées au client et visibles dans le navigateur : elles ne doivent contenir aucun secret.
- **Nature des parcours :** la commande d'impression, les tarifs, Instagram et Deliveroo sont des liens ou des redirections. Instagram demande en plus des images carrées du menu. Deliveroo ouvre la diffusion du menu. Aucune API Instagram ou Deliveroo n'est prévue.

## IV. Accessibilité

- **Objectif d'accessibilité :** navigation au clavier et lecture par un lecteur d'écran, comme le demandent les spécifications fonctionnelles. Prévoir des libellés de formulaire, des contrastes suffisants et des alternatives textuelles.
- **Compatibilité navigateur :** dernières versions de Chrome, Safari et Firefox.
- **Types d'appareils :** ordinateur uniquement. Aucune version mobile n'est à développer ni à prévoir.

## V. Recommandations en termes de sécurité

- **Transport :** utiliser HTTPS en production.
- **Authentification :** utiliser des jetons de lien aléatoires, temporaires et à usage unique ; ne conserver que leur empreinte et ne jamais les journaliser. Les réponses à la demande de lien ne doivent pas révéler si un compte existe. Protéger la session selon le mécanisme serveur retenu ; si elle repose sur un cookie, définir ses attributs de sécurité et la protection CSRF adaptée.
- **Autorisation :** effectuer les contrôles côté serveur sur toutes les routes privées. Déduire le propriétaire de l'identité authentifiée, filtrer les lectures et mutations par propriétaire, et vérifier que catégories et plats appartiennent bien au menu visé. Renvoyer 404 pour un menu absent ou non accessible afin de ne pas révéler l'existence d'un menu tiers.
- **Validation :** valider côté serveur les paramètres, types, champs et valeurs reçus, même si le navigateur les a déjà vérifiés. Utiliser `id` comme identifiant SQL et `owner_id` comme clé étrangère ; ne pas accepter les mises à jour de `id`, `owner_id` ou `created_at` fournies par le client.
- **Secrets et configuration :** conserver les identifiants PostgreSQL, Cloudinary et du fournisseur d'e-mails uniquement dans la configuration serveur ; ne pas les écrire dans le dépôt, le bundle client ou les logs. Les URL publiques Vite ne sont pas des secrets.
- **Images :** appliquer les limites configurées de taille et de types réels acceptés ; effectuer les téléversements via un flux contrôlé par le serveur et vérifier les droits avant toute modification. N'enregistrer la référence Cloudinary qu'après un téléversement réussi.
- **Liens externes :** pour les liens ouverts dans un nouvel onglet, utiliser `target="_blank"` avec `rel="noopener noreferrer"` et charger uniquement les destinations HTTPS configurées et confirmées.
- **Références :** recommandations de sécurité de [Express](https://expressjs.com/en/advanced/best-practice-security/), notamment l'usage de TLS en production.

## VI. Maintenance du site et futures mises à jour

- **Mises à jour :** suivre les correctifs de sécurité des dépendances et maintenir des versions prises en charge.
- **Sauvegardes et restauration :** définir une politique de sauvegarde PostgreSQL et tester périodiquement la restauration.
- **Suivi :** documenter les déploiements, surveiller les erreurs de l'API et préciser les responsabilités et délais de correction avec Qwenta.
- **Erreurs visibles :** distinguer les erreurs de validation, d'authentification, d'autorisation, de réseau, de base de données, de téléversement Cloudinary et de génération PDF. L'interface affiche un message compréhensible, conserve les données locales utiles lors d'un échec et permet une nouvelle tentative lorsque c'est pertinent ; elle ne doit pas présenter une opération échouée comme réussie.
- **Logs :** journaliser côté serveur le contexte technique nécessaire au diagnostic, sans adresse e-mail complète si elle n'est pas nécessaire, jeton d'authentification, contenu sensible, fichier téléversé ou secret de configuration.
- **Vérifications essentielles :** tester les formulaires et validations ; les parcours d'inscription, connexion, jeton expiré/réutilisé et déconnexion ; les refus d'accès entre deux comptes ; la création, lecture, mise à jour et suppression des menus ; la validation et l'échec d'upload ; les états de chargement, vide et erreur côté client.
- **Vérifications du PDF et des liens :** tester un menu court et long, avec et sans images, les polices et couleurs sélectionnées, les coupures de page et l'ouverture du fichier dans un lecteur PDF. Vérifier séparément que les liens d'impression, de tarifs, d'Instagram et de Deliveroo ouvrent leur destination sans remplacer la page courante.
- **Niveaux de test :** utiliser des tests unitaires pour les validations et règles métier, des tests d'intégration pour les routes et l'accès à une base PostgreSQL de test et à Cloudinary mocké ou de test, puis des vérifications de bout en bout des parcours prioritaires dans le navigateur. Les choix d'outillage de test restent à confirmer lors de l'initialisation du projet.

## VII. User stories P2 et P3

Les tickets K01 à K30 couvrent les critères P1. Les stories ci-dessous font partie du périmètre des spécifications fonctionnelles. Le découpage en tâches est dans le Kanban, cartes K31 à K43.

La méthode est la même que pour le P1 : lire le besoin, choisir la solution la plus petite qui y répond, la justifier, puis la découper en carte front et, seulement s'il y a un travail serveur, en carte back.

### Informations légales — P2 — K31

Le visiteur consulte les mentions légales dans une modale et voit « Tous droits réservés » sur les pages. Le texte est un contenu du site, séparé du composant, et il n'est pas stocké en base.

### Tarifs — P2 — K32

Le restaurateur ouvre la page des tarifs de Qwenta dans un nouvel onglet. L'adresse vient d'une variable publique Vite, comme le lien d'impression de K30. Menu Maker n'affiche pas les prix lui-même.

### Exportation Deliveroo — P2 — K33

L'action ouvre Deliveroo dans un nouvel onglet. Aucune donnée du menu n'est envoyée. Les spécifications fonctionnelles demandent la diffusion, pas une transmission automatique vers un compte Deliveroo.

### Partage sur Instagram — P2 — K34 et K35

L'aperçu est capturé en images carrées avec `html-to-image`. Le restaurateur télécharge les fichiers, puis un lien ouvre Instagram. Il publie lui-même. Aucune API Meta. Cloudinary n'intervient que si une image doit être conservée.

### Déconnexion — P2 — K36 et K37

Un bouton de l'interface connectée appelle `POST /api/auth/logout`. Le serveur met fin à la session créée en K06, puis les routes privées refusent cette session. Effacer seulement l'écran ne suffit pas : c'est le serveur qui a ouvert la session, c'est lui qui la ferme. Le détail du cookie suit le mécanisme choisi pour la connexion.

### Infos utilisateur — P2 — K38 et K39

Le compte peut porter une adresse principale et des adresses secondaires. Une nouvelle adresse est confirmée avec un lien à usage unique, le même principe que K06. L'ancienne adresse principale reste active tant que le lien n'est pas confirmé. Il n'y a pas de mot de passe. La page compte distingue l'adresse confirmée et l'adresse en attente.

### Dashboard — P2 — K40 et K41

Après la connexion, une page regroupe les actions déjà prévues : créer ou reprendre un menu, diffuser, commander une impression. Un bloc montre au plus trois articles, avec le titre, l'image et le lien. Une route Express lit le flux du blog Qwenta et renvoie les trois derniers. Si le flux échoue, le dashboard reste utilisable.

### Branding restaurateur — P3 — K42 et K43

Le logo et les couleurs de base appartiennent au compte, pas à un menu. Le logo suit le flux déjà prévu pour la photo d'un plat : Express vérifie le fichier, Cloudinary le stocke, PostgreSQL ne garde que l'identifiant et l'URL. Le restaurateur choisit les couleurs, comme la couleur du texte du menu. L'aperçu les affiche après enregistrement.
