# Spécifications techniques

<div align="center">

**Menu Maker by Qwenta**

</div>

| Version | Statut | Auteur | Date | Approbation |
|---|---|---|---|---|
| 0.3 | Brouillon — proposition technique à valider | Jérémy Roussel | 2026-12-07 | Souphiane |

## Sommaire

1. [Objectif du projet](#objectif-du-projet)
2. [Principe de fonctionnement](#principe-de-fonctionnement)
3. [Choix technologiques](#i-choix-technologiques)
4. [Liens avec le back-end](#ii-liens-avec-le-back-end)
5. [Domaine et hébergement](#iii-préconisations-concernant-le-domaine-et-lhebergement)
6. [Accessibilité](#iv-accessibilité)
7. [Sécurité](#v-recommandations-en-termes-de-sécurité)
8. [Maintenance](#vi-maintenance-du-site-et-futures-mises-à-jour)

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

Le restaurateur se connecte par e-mail, crée des catégories et des plats, personnalise le rendu, puis retrouve ses menus pour les modifier ou les supprimer. Il peut télécharger un PDF en un clic, ouvrir le back-office de Qwenta pour commander une impression, ou accéder aux parcours de partage Instagram et Deliveroo. Les liens externes et intégrations à confirmer sont consignés dans les [questions pour le PO](questions-po.md).

## I. Choix technologiques

| Besoin | Contraintes | Solution proposée | Description de la solution | Justification |
|---|---|---|---|---|
| Créer et personnaliser un menu, puis visualiser le rendu | L'interface doit guider le restaurateur et afficher le résultat de ses choix. | Vue.js 3, HTML, CSS et Vite | Construire l'interface de création et de personnalisation du menu avec Vue.js 3 ; utiliser Vite comme serveur de développement et outil de build. | La réactivité de Vue met à jour l'aperçu lorsque les données changent. La documentation Vue recommande Vite pour les nouveaux projets et précise que Vue CLI est en maintenance. Vite fournit un retour rapide pendant le développement grâce au rechargement à chaud. Voir les [fondamentaux de la réactivité](https://fr.vuejs.org/guide/essentials/reactivity-fundamentals.html), les [composants](https://fr.vuejs.org/guide/essentials/component-basics.html), les [composables](https://fr.vuejs.org/guide/reusability/composables.html), les [recommandations d'outillage Vue](https://vuejs.org/guide/scaling-up/tooling.html) et [Pourquoi Vite](https://vite.dev/guide/why). |
| Enregistrer, retrouver et modifier les menus | Les menus doivent être associés au restaurateur et permettre l'affichage de leur date, leur modification et leur suppression. | API REST Node.js / Express et MongoDB | Le front-end échange avec une API Express ; celle-ci contrôle les accès et assure le CRUD des menus dans MongoDB. | Le [cours OpenClassrooms](https://openclassrooms.com/fr/courses/6390246-passez-au-full-stack-avec-node-js-express-et-mongodb/6521356-tirez-le-maximum-de-ce-cours) couvre une API REST avec Express, le CRUD, MongoDB et l'authentification. Le [modèle documentaire MongoDB](https://www.mongodb.com/docs/manual/data-modeling/) permet de représenter les menus et leurs éléments dans des documents, avec validation de schéma. |
| Stocker et préparer les images des menus | Chaque plat peut avoir une photo ; le logo du restaurant est prévu dans la story P3. Les limites de fichiers restent à confirmer. | Cloudinary ; MongoDB conserve les références | Les images sont hébergées sur Cloudinary. MongoDB conserve leur identifiant et leur URL avec les données du menu. Les transformations Cloudinary pourront servir au redimensionnement et au recadrage carré. | Cloudinary fournit une API d'[import d'images](https://cloudinary.com/documentation/upload_images) et des [transformations à la demande](https://cloudinary.com/documentation/image_transformations), adaptées aux variantes d'affichage. |
| Télécharger le menu au format PDF | L'US exige un téléchargement en un clic ; les contraintes d'impression ne sont pas précisées. | Piste à prototyper : html-to-image et jsPDF | Générer un rendu du menu puis l'intégrer à un PDF côté client. Vérifier le format de page, les polices, les coupures et la résolution avant de confirmer ce choix. | [jsPDF](https://github.com/parallax/jsPDF) permet de générer des PDF côté client et [html-to-image](https://github.com/bubkoo/html-to-image) convertit un élément HTML en image. Cette approche peut rasteriser le texte ; la qualité d'impression doit donc être validée par un prototype. |
| Commander l'impression d'un menu | La story précise un lien ouvert dans un nouvel onglet vers le back-office de Qwenta. | Lien externe vers le back-office | Ouvrir la page de commande du back-office ; l'URL exacte reste à fournir. Aucun échange API n'est demandé par la story actuelle. | Ce parcours suit les critères d'acceptation de l'US « Commander l'impression d'un menu ». |
| Préparer le partage du menu sur Instagram | L'US demande de générer des images carrées puis de rediriger le restaurateur vers Instagram ; le mode de partage et le nombre d'images restent à préciser. | Génération d'images ; parcours de partage à confirmer | La conversion HTML/CSS vers image est une piste à évaluer avec `html-to-image`. Cloudinary pourra héberger et optimiser les fichiers. | L'US confirme la forme carrée et la redirection, mais sa remarque demande de préciser la connexion avec Instagram. Voir les [questions pour le PO](questions-po.md). |
| Diffuser le menu sur Deliveroo | L'US prévoit une redirection vers l'application Deliveroo ; sa remarque demande de préciser la connexion. | Redirection vers l'application Deliveroo | Ouvrir l'application ; confirmer si le menu doit aussi être transmis à un compte Deliveroo. Ne pas présumer d'une intégration API. | Le parcours de redirection est indiqué dans l'US. La nature du transfert reste à confirmer avec le PO. |
| Afficher les articles récents du blog Qwenta | Le dashboard doit présenter les trois derniers articles avec leur titre, leur image de couverture et leur lien ; la source des données n'est pas précisée. | Source d'articles Qwenta à confirmer | Déterminer si les articles seront fournis par une API, un flux ou un autre mécanisme avant de définir l'intégration. | La story Dashboard précise les informations à afficher, mais pas comment les récupérer. Voir les [questions pour le PO](questions-po.md). |

### Partage du menu sur Instagram

**Éléments indiqués dans l'US :** des images carrées du menu sont générées et le restaurateur est redirigé vers son compte Instagram.

**En attente d'échange avec le PO :** la story comporte la remarque « Quelle connexion avec Instagram ? ». Le mode de transfert et le nombre d'images à générer restent à préciser. Voir les [questions pour le PO](questions-po.md).

**Piste technique à prototyper :** réaliser une mise en page HTML/CSS pour les images carrées, puis convertir le rendu avec `html-to-image`. Cloudinary pourra héberger et optimiser les fichiers. Tester les coupures, la lisibilité, les polices, les images et les dimensions avant de confirmer le parcours. La redirection et le mode de partage restent à clarifier avec le PO.

## II. Liens avec le back-end

- **Langage :** JavaScript côté front-end et back-end.
- **Interface :** Vue.js 3, avec HTML et CSS.
- **Outil front-end :** Vite pour le serveur de développement et le build de production.
- **Environnement back-end :** Node.js avec Express.
- **API :** API REST Express pour les échanges entre l'interface et le serveur ; les routes et données seront précisées à partir des User Stories.
- **Base de données :** MongoDB, cohérent avec le cours OpenClassrooms retenu et son modèle documentaire. Ce choix correspond à la structure hiérarchique d'un menu : un menu regroupe des catégories, qui contiennent elles-mêmes des plats. Comme ces données sont généralement consultées et modifiées ensemble, le modèle documentaire permet de les représenter dans un même document et de récupérer le menu sans multiplier les jointures. Cela ne signifie pas que SQL serait incapable de représenter ces données ; MongoDB est retenu ici pour l'adéquation de son modèle aux usages prévus. Les documents, leurs relations et les règles de validation devront tout de même être définis. Voir les sources « NoSQL vs SQL » et « Data Modeling in MongoDB » dans [sources.md](./sources.md).
- **Images :** Cloudinary pour les fichiers et leurs transformations ; MongoDB conserve les identifiants et URLs associés. Les identifiants secrets Cloudinary restent côté serveur.
- **Authentification :** l'US prévoit une connexion et une création de compte par e-mail, avec envoi d'un e-mail pour s'authentifier ou confirmer une première connexion. L'US « Infos utilisateur » prévoit aussi plusieurs adresses associées et la modification de l'adresse principale (P2).

## III. Préconisations concernant le domaine et l'hébergement

- **Nom de domaine :** à définir avec le PO.
- **Hébergement du front-end, de l'API et de MongoDB :** à choisir selon le budget, les besoins de déploiement et les offres disponibles.
- **Adresses e-mail :** choisir un service d'envoi pour les e-mails d'authentification, de confirmation et de contact prévus par les US. L'URL du back-office de Qwenta et celle de sa page tarifs sont à confirmer.

## IV. Accessibilité

- **Objectif d'accessibilité :** viser les recommandations WCAG 2.2 niveau AA, à confirmer avec le PO ; prévoir navigation au clavier, libellés de formulaire, contrastes suffisants et alternatives textuelles.
- **Compatibilité navigateur :** tester les versions récentes de Chrome, Firefox, Safari et Edge.
- **Types d'appareils :** interface responsive à tester sur ordinateur, tablette et mobile.

## V. Recommandations en termes de sécurité

- **Transport :** utiliser HTTPS en production.
- **Comptes et menus :** suivre le parcours d'authentification par e-mail défini dans l'US ; protéger les routes et vérifier côté API que l'utilisateur connecté peut accéder au menu demandé.
- **Secrets :** conserver les clés et identifiants de services dans la configuration serveur, jamais dans le code front-end ou le dépôt.
- **Images :** appliquer des limites de taille et de formats acceptés ; effectuer les téléversements via un flux contrôlé par le serveur et vérifier les droits avant toute modification ou suppression.
- **Références :** recommandations de sécurité de [Express](https://expressjs.com/en/advanced/best-practice-security/), notamment l'usage de TLS en production.

## VI. Maintenance du site et futures mises à jour

- **Mises à jour :** suivre les correctifs de sécurité des dépendances et maintenir des versions prises en charge.
- **Sauvegardes et restauration :** définir une politique de sauvegarde MongoDB et tester périodiquement la restauration.
- **Suivi :** documenter les déploiements, surveiller les erreurs de l'API et préciser les responsabilités et délais de correction avec Qwenta.
