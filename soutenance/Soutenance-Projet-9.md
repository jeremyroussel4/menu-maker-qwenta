# Soutenance — Projet 9 : Menu Maker by Qwenta

> **Texte oral — support pour une présentation d'environ 15 minutes**
>
> Les indications **[À L'ÉCRAN]** sont des repères pour vous : elles ne sont pas à lire. Ouvrez les documents et outils indiqués, montrez-les brièvement, puis revenez à votre fil oral. Les détails visibles dans les documents ne sont volontairement pas tous répétés ici.
>
> **Point de vigilance :** le travail présenté est une préparation du développement. L'application n'a pas été développée et les sprints sont prévisionnels.

## 1. Introduction — environ 1 min

Bonjour,

Je vais vous présenter le travail que j'ai réalisé pour le projet 9 d'OpenClassrooms : Menu Maker by Qwenta.

Pendant l'absence du Product Owner, j'ai temporairement pris en charge une partie de la préparation du projet. J'ai travaillé sur la formalisation des besoins, les spécifications, le découpage des tâches, l'organisation prévisionnelle du développement et la veille technologique.

Je précise que je n'ai pas développé l'application. Mon travail consistait à préparer une base suffisamment claire pour que l'équipe puisse ensuite discuter des choix, les valider et commencer le développement.

Je vais vous présenter le besoin, le parcours imaginé, la méthodologie et l'organisation du travail, puis les choix techniques et la veille.

## 2. Le besoin et la maquette — environ 2 min

Menu Maker est une application Web destinée aux restaurateurs. L'idée est de leur permettre de créer et de personnaliser leurs menus sans devoir utiliser un logiciel de mise en page compliqué.

Le restaurateur doit pouvoir créer un menu, ajouter des catégories et des plats, renseigner les informations, ajouter des photos et personnaliser la présentation. Il doit aussi pouvoir visualiser le résultat, enregistrer ses menus, les retrouver et les modifier. Le projet prévoit enfin des possibilités de téléchargement, d'impression et de diffusion.

**[À L'ÉCRAN — ouvrir la maquette]**

Je vais vous montrer le parcours imaginé dans la maquette. On part de la page d'accueil, puis le restaurateur s'identifie et accède à son espace personnel. Il peut retrouver ses menus ou en créer un nouveau, ajouter des catégories et des plats, puis personnaliser leur présentation.

Le point important est la prévisualisation : l'utilisateur doit pouvoir voir le résultat de ses modifications. La maquette permet donc de rendre le besoin concret et de visualiser les principales étapes du parcours.

Je précise qu'il s'agit bien d'une maquette et du parcours prévu, pas d'une application déjà opérationnelle.

## 3. La méthodologie — environ 3 min

Pour organiser le projet, je me suis appuyé sur une approche Agile, avec le cadre Scrum et un tableau Kanban pour visualiser le travail.

J'ai choisi cette approche parce qu'elle permet d'avancer progressivement, de favoriser les échanges dans l'équipe et de s'adapter aux retours ou à l'évolution des besoins. Plutôt que de tout figer dès le départ, on découpe le travail et on peut réexaminer les priorités au fur et à mesure.

Il faut distinguer les trois notions. Agile correspond à l'approche générale. Scrum est un cadre de travail qui organise le développement en sprints, avec des responsabilités et des événements précis. Kanban permet de visualiser les tâches et leur avancement. Dans ma préparation, le tableau Kanban complète donc l'organisation proposée avec Scrum.

Dans Scrum, le Product Owner porte la vision du produit. Il clarifie les besoins et organise les éléments du Product Backlog par ordre de priorité. Les développeurs sont responsables de la réalisation. Lors du Sprint Planning, ils échangent avec le Product Owner, évaluent le travail et construisent le Sprint Backlog autour d'un objectif de sprint. Le Scrum Master facilite le fonctionnement de l'équipe et aide à lever les obstacles.

Pendant le sprint, le Daily Scrum est un point quotidien entre les développeurs pour regarder où ils en sont par rapport à l'objectif et adapter leur plan de travail.

À la fin du sprint, la Sprint Review permet de présenter le résultat et de recueillir les retours. La Sprint Retrospective sert plutôt à regarder comment l'équipe a travaillé et à décider ce qu'elle pourrait améliorer pour le sprint suivant.

Pour Menu Maker, j'ai proposé une prévision de sept sprints de deux semaines, soit quatorze semaines au total. C'est une hypothèse de planification : les sprints n'ont pas été réalisés. Le périmètre des sprints suivants devra être discuté et validé avec le Product Owner et les développeurs.

## 4. Le découpage et le tableau Kanban — environ 2 min 30

Pour rendre le travail concret, j'ai décomposé le projet en 43 cartes, de K01 à K43, dans Trello.

**[À L'ÉCRAN — ouvrir Trello et montrer le tableau général]**

Vous pouvez voir les quatre colonnes : « À faire », « En cours », « À tester » et « Terminé ». Le tableau sert à visualiser l'avancement et à repérer les tâches. À ce stade, les cartes sont encore dans « À faire » : elles ne correspondent donc pas à un développement déjà réalisé.

J'ai organisé les besoins selon trois niveaux de priorité. P1 correspond aux besoins indispensables, P2 aux besoins importants mais moins prioritaires, et P3 aux éléments secondaires.

J'ai aussi utilisé les Story Points pour estimer l'effort relatif des tâches. Ils prennent notamment en compte la complexité et les incertitudes. Ce ne sont pas des jours de travail : ils servent à comparer les tâches entre elles.

**[À L'ÉCRAN — ouvrir le ticket ou la vue du Sprint 1, montrer K01 à K07]**

Le premier sprint regroupe les cartes K01 à K07, pour 24 Story Points et une durée prévisionnelle de deux semaines. Son objectif est de mettre en place le socle technique et un premier parcours : permettre à un restaurateur de créer son compte ou de se connecter par e-mail.

Les cartes couvrent la préparation de l'application Vue, de l'API Express, de la connexion à PostgreSQL et de la structure des données, puis le formulaire et le parcours d'authentification par e-mail. J'ai regroupé ces tâches parce qu'elles contribuent à un même premier parcours cohérent.

Au total, la prévision représente 149 Story Points sur sept sprints. Le deuxième sprint est actuellement estimé à 30 points : cette charge devra être réexaminée avant son lancement. Et les estimations devront être ajustées avec l'équipe, car on ne connaît pas encore la vélocité réelle : aucun sprint n'a été exécuté.

## 5. Les choix techniques — environ 2 min 30

Pour les choix techniques, j'ai proposé une architecture avec un front-end, un back-end, une API, une base de données et un service externe pour les images.

**[À L'ÉCRAN — afficher la diapositive ou le schéma d'architecture]**

Pour le front-end, j'ai retenu Vue 3 avec Vite. Vue permet de construire l'interface et de gérer les changements d'affichage. C'est adapté au besoin de prévisualisation, puisque le restaurateur doit voir rapidement les modifications de son menu.

Pour le back-end, j'ai proposé Node.js avec Express. Node.js permet d'exécuter JavaScript côté serveur, et Express facilite la création des routes de l'API. Cette API fait le lien entre l'interface et les données.

Pour la base de données, j'ai choisi PostgreSQL. Les données sont liées entre elles : un restaurateur possède des menus, les menus contiennent des catégories et les catégories contiennent des plats. Une base relationnelle permet de représenter ces liens avec des clés étrangères et des contraintes d'intégrité.

Enfin, j'ai proposé Cloudinary pour stocker et transformer les images, par exemple pour les redimensionner ou les recadrer. La base de données conserverait les références des images plutôt que les fichiers eux-mêmes.

Ces technologies sont des choix argumentés à partir des besoins identifiés. Elles restent des propositions à valider avec l'équipe avant le développement.

## 6. La veille technologique — environ 1 min 30

J'ai organisé ma veille autour de deux axes : le développement Web de manière générale, avec les standards, les navigateurs, l'accessibilité et la sécurité ; puis les technologies propres à Menu Maker, comme Vue, Express, PostgreSQL ou Cloudinary.

**[À L'ÉCRAN — afficher la diapo de veille et citer un exemple par axe]**

J'ai utilisé Feedly pour regrouper et suivre différentes sources et leurs nouvelles publications. Par exemple, MDN pour le développement Web général et Vue.js pour les technologies de Menu Maker. Les captures détaillées des sources sont en annexe si vous souhaitez les consulter.

Je distingue cette veille continue des recherches ponctuelles faites pour les spécifications. Dans les spécifications, j'ai noté les ressources précises consultées pour répondre à des besoins particuliers. Feedly sert plutôt à suivre les publications dans la durée.

Pour choisir mes sources, je privilégie les documentations officielles et les notes de version. Je peux aussi consulter des articles ou des vidéos, en regardant la compétence de l'auteur, la fiabilité du site ou de la chaîne et la date de publication. Quand c'est nécessaire, je croise les informations.

## 7. Conclusion — environ 1 min

Pour conclure, cette préparation m'a permis de mieux comprendre le travail qui se fait avant le développement d'une application.

J'ai appris à partir d'un besoin métier, à le traduire en fonctionnalités, à structurer des User Stories, à les décomposer en tâches techniques et à proposer une organisation du travail. J'ai aussi approfondi ma compréhension de l'architecture d'une application Web.

La principale difficulté a été de clarifier certains besoins qui n'étaient pas assez détaillés pour être traduits directement en solutions techniques. Cela m'a montré l'importance des échanges entre le Product Owner, les utilisateurs et les développeurs. Il faut poser les bonnes questions avant de figer les choix.

Les livrables que je vous ai présentés constituent une base de travail pour la suite. Ils devront être discutés, ajustés et validés avec l'équipe avant le développement.

Je vous remercie pour votre attention et je suis prêt à répondre à vos questions.

---

# Repères pratiques pour la présentation

- Les mentions **[À L'ÉCRAN]** sont des actions à effectuer, pas des phrases à lire.
- Ne détaillez pas chaque ticket : montrez le tableau, puis choisissez quelques cartes représentatives.
- Pour la veille, présentez un exemple par axe et expliquez votre méthode de sélection; gardez les captures détaillées en annexe.
- Si une diapositive contient déjà une liste ou un chiffre, ne le relisez pas intégralement : commentez ce qu'il signifie.
- Gardez toujours en tête la distinction entre **préparé / proposé** et **réalisé / développé**.
- Si vous perdez le fil, revenez à cette question : « Qu'est-ce que j'ai préparé, pourquoi, et comment l'équipe pourra-t-elle s'en servir ? »

# Questions possibles du jury — réponses de réserve

Ces réponses ne font pas partie des quinze minutes. Elles servent uniquement si le jury pose la question.

## Quelle est la différence entre le Product Backlog et le Sprint Backlog ?

Le Product Backlog rassemble les besoins et les évolutions possibles du produit, organisés par priorité par le Product Owner. Le Sprint Backlog correspond au travail sélectionné par les développeurs pour le sprint, avec leur plan pour atteindre l'objectif fixé.

## Quelle est la différence entre la Sprint Review et la Sprint Retrospective ?

La Sprint Review porte sur le produit : on présente l'incrément et on recueille des retours. La Sprint Retrospective porte sur le fonctionnement de l'équipe : on identifie les difficultés et les améliorations à mettre en place.

## Pourquoi avoir choisi sept sprints de deux semaines ?

C'est une première prévision qui permet de découper le travail en étapes et de viser des résultats cohérents. Les deux semaines et la répartition des points devront être confrontées à la capacité réelle de l'équipe. La vélocité ne sera connue qu'après des sprints réalisés.

## Comment sait-on qu'une tâche est terminée ?

Elle doit respecter ses critères d'acceptation et la Definition of Done définie par l'équipe. Une tâche inachevée à la fin du sprint retourne dans le Product Backlog et pourra être repriorisée.

## Quel a été votre rôle pendant l'absence du Product Owner ?

J'ai temporairement pris en charge plusieurs responsabilités de préparation : formaliser des User Stories, préciser les besoins, les décomposer en tâches techniques, préparer les spécifications, organiser le Kanban et proposer une planification. Cela ne signifie pas que j'ai exercé seul tous les rôles Scrum : les développeurs restent responsables de leur Sprint Backlog et le Product Owner doit valider les priorités.

## Quelle a été votre principale difficulté ?

La principale difficulté a été de traduire des besoins métier parfois trop généraux en éléments techniques précis. Il fallait identifier les informations manquantes et les questions à poser. Cela m'a montré que la qualité du travail technique dépend d'abord de la compréhension du besoin et du dialogue avec le Product Owner et les utilisateurs.

## Pourquoi PostgreSQL plutôt que MongoDB ?

Les données du projet sont fortement reliées : restaurateurs, menus, catégories et plats. PostgreSQL permet de représenter ces relations avec des clés étrangères et des contraintes d'intégrité. MongoDB aurait aussi été envisageable, mais le modèle relationnel me semblait mieux correspondre à cette structure.

## Pourquoi Cloudinary ?

Cloudinary est un service spécialisé dans le stockage et la transformation d'images. Il permet notamment de redimensionner et recadrer les photos. La base de données conserve les références des images plutôt que les fichiers eux-mêmes.

## L'application fonctionne-t-elle déjà ?

Non. Le travail présenté porte sur la préparation du développement : maquette, besoins, spécifications, découpage des tâches, organisation prévisionnelle et propositions techniques. L'application reste à développer et les choix devront être validés avec l'équipe.
