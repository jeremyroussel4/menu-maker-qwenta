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
- **User story d'origine :** [Landing non connectée](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=e7d6d437213082a38b9a8172a484b341).
- **Description :** Créer le client Vue 3 et vérifier qu'il démarre.
- **Critères d'acceptation :** l'application se lance et affiche une page de base sans erreur.
- **Sous-tâches :** initialiser le projet ; ajouter le point d'entrée de l'application.
- **Spécifications techniques :** Vue 3, HTML et CSS ; suivre les choix décrits dans [les spécifications techniques](specifications-techniques-modele.md).

### K02 — Initialiser l'API REST Express

- **Développeur :** Jérémy Roussel — Back-end
- **Story Points :** 3
- **Priorité :** P1 — socle des fonctionnalités serveur.
- **Dépendances :** Aucune.
- **Maquette :** Sans objet — API.
- **User story d'origine :** [Page login](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=cf16d43721308212b1a381b49fc7d5d3).
- **Description :** Créer le serveur Express qui recevra les requêtes du client.
- **Critères d'acceptation :** le serveur démarre et répond à une requête de santé.
- **Sous-tâches :** créer le point d'entrée serveur ; exposer une route de santé.
- **Spécifications techniques :** Node.js et Express ; API REST, selon [les spécifications techniques](specifications-techniques-modele.md).

### K03 — Connecter l'API à MongoDB

- **Développeur :** Jérémy Roussel — Back-end
- **Story Points :** 2
- **Priorité :** P1 — nécessaire à la sauvegarde des comptes et menus.
- **Dépendances :** K02.
- **Maquette :** Sans objet — base de données.
- **User story d'origine :** [Menus précédents](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=a5b6d437213082b9b39d01a596d3a122).
- **Description :** Configurer la connexion de l'API à MongoDB.
- **Critères d'acceptation :** l'API peut établir une connexion et signale explicitement un échec de connexion.
- **Sous-tâches :** lire la configuration depuis l'environnement ; vérifier la connexion au démarrage.
- **Spécifications techniques :** MongoDB ; ne pas versionner les identifiants de connexion ; voir [les spécifications techniques](specifications-techniques-modele.md).

### K04 — Définir les données des comptes et des menus

- **Développeur :** Jérémy Roussel — Back-end
- **Story Points :** 5
- **Priorité :** P1 — structure les données à créer et retrouver.
- **Dépendances :** K03.
- **Maquette :** Sans objet — données.
- **User story d'origine :** [Création de plat](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=0786d437213083f9ba3d011ee2802885) et [Menus précédents](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=a5b6d437213082b9b39d01a596d3a122).
- **Description :** Définir les documents nécessaires aux comptes, menus, catégories et plats.
- **Critères d'acceptation :** un menu peut représenter ses catégories, ses plats, la date de création et son propriétaire.
- **Sous-tâches :** définir les champs requis ; documenter les relations et validations.
- **Spécifications techniques :** collections MongoDB et validation des données ; champs de plat : nom, prix, description et référence de photo.

### K05 — Créer le formulaire de connexion par e-mail

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 3
- **Priorité :** P1 — la connexion et la création de compte sont requises.
- **Dépendances :** K01.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Page login](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=cf16d43721308212b1a381b49fc7d5d3).
- **Description :** Construire la modale où le restaurateur saisit son adresse e-mail.
- **Critères d'acceptation :** la modale s'ouvre et permet de saisir une adresse e-mail.
- **Sous-tâches :** créer la modale ; ajouter le champ et sa validation.
- **Spécifications techniques :** Vue 3 ; composant de connexion accessible au clavier ; voir [les spécifications techniques](specifications-techniques-modele.md).

### K06 — Implémenter le parcours d'authentification par e-mail

- **Développeur :** Jérémy Roussel — Back-end
- **Story Points :** 5
- **Priorité :** P1 — permet de se connecter et de créer un compte.
- **Dépendances :** K02, K03, K04.
- **Maquette :** Sans objet — API.
- **User story d'origine :** [Page login](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=cf16d43721308212b1a381b49fc7d5d3).
- **Description :** Gérer l'envoi et la validation du lien d'authentification, ainsi que la création du compte lors de la première connexion.
- **Critères d'acceptation :** une adresse existante reçoit un lien de connexion ; une nouvelle adresse reçoit un lien de confirmation avant l'accès.
- **Sous-tâches :** créer et vérifier un jeton temporaire ; isoler l'envoi d'e-mails derrière un service configurable.
- **Spécifications techniques :** endpoints Express et stockage du compte dans MongoDB ; le fournisseur d'e-mails reste configurable, selon [les spécifications techniques](specifications-techniques-modele.md).

### K07 — Relier le formulaire au parcours de connexion

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 3
- **Priorité :** P1 — complète la User Story de connexion.
- **Dépendances :** K05, K06.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Page login](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=cf16d43721308212b1a381b49fc7d5d3).
- **Description :** Envoyer l'adresse saisie à l'API et afficher le résultat de la demande.
- **Critères d'acceptation :** la demande déclenche l'envoi de l'e-mail ; les états de succès et d'erreur sont visibles ; le lien « Besoin d'aide » ouvre un nouveau message vers l'adresse de support configurée.
- **Sous-tâches :** connecter le formulaire à l'endpoint ; afficher les retours du serveur ; configurer l'adresse de support hors du code.
- **Spécifications techniques :** client Vue 3 et API Express ; ne jamais exposer de secret d'e-mail dans le client.

### K08 — Construire la landing page publique

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 5
- **Priorité :** P1 — User Story prioritaire de la page d'accueil.
- **Dépendances :** K01.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Landing non connectée](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=e7d6d437213082a38b9a8172a484b341).
- **Description :** Présenter la bannière, la personnalisation du menu et les explications étape par étape.
- **Critères d'acceptation :** les trois sections demandées sont visibles sans connexion.
- **Sous-tâches :** créer les sections ; vérifier l'affichage sur mobile et ordinateur.
- **Spécifications techniques :** composants Vue 3 et CSS responsive ; respecter la maquette disponible.

### K09 — Créer la modale de nouvelle catégorie

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 3
- **Priorité :** P1 — création de catégories requise pour composer un menu.
- **Dépendances :** K01.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Catégorie de plat](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=ec16d4372130825e80650164a9d3d47f).
- **Description :** Permettre au restaurateur de saisir puis valider une catégorie.
- **Critères d'acceptation :** la création s'ouvre dans une modale dédiée et la catégorie peut être validée.
- **Sous-tâches :** créer la modale ; implémenter la saisie et la validation.
- **Spécifications techniques :** composant Vue 3 ; le formulaire doit rester utilisable sur petit écran.

### K10 — Enregistrer une catégorie dans l'API

- **Développeur :** Jérémy Roussel — Back-end
- **Story Points :** 3
- **Priorité :** P1 — rend les catégories disponibles au restaurateur.
- **Dépendances :** K02, K03, K04.
- **Maquette :** Sans objet — API.
- **User story d'origine :** [Catégorie de plat](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=ec16d4372130825e80650164a9d3d47f).
- **Description :** Ajouter les endpoints qui créent, récupèrent et modifient une catégorie associée au menu.
- **Critères d'acceptation :** une catégorie validée est enregistrée, récupérée pour son menu et modifiable.
- **Sous-tâches :** définir les routes de lecture, création et modification ; valider les données et le propriétaire du menu.
- **Spécifications techniques :** routes REST Express et documents MongoDB ; refuser les données invalides.

### K11 — Afficher, sélectionner et modifier une catégorie

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 3
- **Priorité :** P1 — sélectionner une catégorie existante et modifier cette catégorie sont requis.
- **Dépendances :** K09, K10.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Catégorie de plat](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=ec16d4372130825e80650164a9d3d47f).
- **Description :** Présenter les catégories enregistrées, permettre d'en sélectionner une et de modifier la catégorie sélectionnée.
- **Critères d'acceptation :** le restaurateur peut sélectionner une catégorie existante, la modifier et retrouver la modification enregistrée.
- **Sous-tâches :** charger les catégories ; afficher la catégorie choisie ; permettre sa modification.
- **Spécifications techniques :** état Vue 3 synchronisé avec l'API des catégories.

### K12 — Créer la modale de saisie des plats

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 5
- **Priorité :** P1 — permet d'ajouter un ou plusieurs plats à une catégorie.
- **Dépendances :** K01, K11.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Création de plat](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=0786d437213083f9ba3d011ee2802885).
- **Description :** Ouvrir une modale pour saisir les plats de la catégorie choisie.
- **Critères d'acceptation :** tous les champs restent accessibles en faisant défiler la modale.
- **Sous-tâches :** créer la modale ; gérer son défilement et sa fermeture.
- **Spécifications techniques :** composant Vue 3 ; conserver les données saisies lors du défilement.

### K13 — Ajouter les champs requis pour un plat

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 3
- **Priorité :** P1 — les champs sont précisés dans les critères d'acceptation.
- **Dépendances :** K12.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Création de plat](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=0786d437213083f9ba3d011ee2802885).
- **Description :** Saisir le nom, le prix, la description et une photo pour chaque plat.
- **Critères d'acceptation :** les quatre informations d'un plat peuvent être saisies et relues avant validation.
- **Sous-tâches :** construire les champs ; valider les formats de base.
- **Spécifications techniques :** composant de formulaire Vue 3 ; l'association de la photo reste distincte de ses métadonnées.

### K14 — Ajouter plusieurs plats dans une catégorie

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 3
- **Priorité :** P1 — la story autorise autant de plats que souhaité.
- **Dépendances :** K12, K13.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Création de plat](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=0786d437213083f9ba3d011ee2802885).
- **Description :** Permettre la saisie de plusieurs plats pendant le parcours de création d'une catégorie.
- **Critères d'acceptation :** aucun plafond arbitraire n'est imposé par l'interface ; tous les plats ajoutés peuvent être validés sans écraser les précédents.
- **Sous-tâches :** gérer la liste de brouillons ; afficher chaque plat avant validation.
- **Spécifications techniques :** collection réactive Vue 3 ; ne pas imposer de limite fonctionnelle non demandée.

### K15 — Enregistrer les plats et leurs catégories

- **Développeur :** Jérémy Roussel — Back-end
- **Story Points :** 5
- **Priorité :** P1 — les plats doivent être associés à leur catégorie et menu.
- **Dépendances :** K04, K10.
- **Maquette :** Sans objet — API.
- **User story d'origine :** [Création de plat](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=0786d437213083f9ba3d011ee2802885).
- **Description :** Créer les opérations API nécessaires à l'enregistrement et à la récupération des plats.
- **Critères d'acceptation :** chaque plat conserve ses champs et reste rattaché à la bonne catégorie.
- **Sous-tâches :** créer les routes ; valider et persister les données.
- **Spécifications techniques :** routes REST Express et documents MongoDB ; vérifier l'accès au menu.

### K16 — Téléverser la photo d'un plat

- **Développeur :** Jérémy Roussel — Full-stack
- **Story Points :** 5
- **Priorité :** P1 — chaque plat peut comporter une photo.
- **Dépendances :** K02, K03, K13, K15.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Création de plat](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=0786d437213083f9ba3d011ee2802885).
- **Description :** Importer une image et associer sa référence au plat.
- **Critères d'acceptation :** la photo sélectionnée est associée au plat et peut être affichée avec celui-ci.
- **Sous-tâches :** implémenter l'import ; enregistrer la référence de l'image.
- **Spécifications techniques :** Cloudinary selon le choix technique actuel ; clés côté serveur et limites configurables.

### K17 — Afficher l'aperçu du menu courant

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 5
- **Priorité :** P1 — l'US de style demande de visualiser le menu créé.
- **Dépendances :** K13, K15.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Style de menu](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=9c86d4372130822487648197cc0e04cc).
- **Description :** Construire la vue qui présente le menu et son contenu actuel.
- **Critères d'acceptation :** les catégories et plats saisis sont visibles dans l'aperçu.
- **Sous-tâches :** créer le composant d'aperçu ; afficher les champs et photos des plats.
- **Spécifications techniques :** composant Vue 3 alimenté par l'état du menu.

### K18 — Ajouter le choix de typographie

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 2
- **Priorité :** P1 — choix demandé par l'US « Style de menu ».
- **Dépendances :** K17.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Style de menu](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=9c86d4372130822487648197cc0e04cc).
- **Description :** Permettre de choisir une typographie parmi les options de l'application.
- **Critères d'acceptation :** le restaurateur peut sélectionner une typographie pour son menu.
- **Sous-tâches :** afficher les options ; mémoriser le choix courant.
- **Spécifications techniques :** propriété de style dans l'état Vue 3 ; liste d'options limitée aux polices disponibles.

### K19 — Ajouter le choix de couleur du texte

- **Développeur :** Jérémy Roussel — Front-end
- **Story Points :** 2
- **Priorité :** P1 — choix demandé par l'US « Style de menu ».
- **Dépendances :** K17.
- **Maquette :** [Maquette Figma](https://www.figma.com/file/Q6NEUPqwz1U3HFaCaVoF7N/Desktop?node-id=0%3A1).
- **User story d'origine :** [Style de menu](https://splashy-second-23b.notion.site/5766d43721308206b3918162f16ce392?v=2936d4372130828f9b1188d50979d4fd&p=9c86d4372130822487648197cc0e04cc).
- **Description :** Permettre de choisir la couleur du texte du menu.
- **Critères d'acceptation :** une couleur sélectionnée est appliquée au rendu du menu.
- **Sous-tâches :** ajouter le contrôle de couleur ; appliquer le choix à l'aperçu.
- **Spécifications techniques :** propriété de style dans l'état Vue 3 ; contrôler le contraste du rendu.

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
