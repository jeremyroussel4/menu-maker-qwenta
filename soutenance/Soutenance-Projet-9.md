# Soutenance — Projet 9 : Menu Maker by Qwenta

> **Texte oral — durée cible : 15 minutes**
>
> Cette version suit le fil de la présentation et privilégie des phrases simples, proches de l'expression orale. Les indications de durée sont des repères, pas des obligations. Le projet présenté est un travail de préparation : l'application n'a pas été développée et les sprints sont prévisionnels.

## Introduction — diapositives 1 à 3 (environ 1 min 30)

Bonjour,

Je vais vous présenter le travail que j'ai réalisé pour le projet 9 d'OpenClassrooms : Menu Maker by Qwenta.

Pendant l'absence du Product Owner, j'ai temporairement pris en charge une partie de la préparation du projet. J'ai travaillé sur la compréhension et la formalisation des besoins, les spécifications, le découpage des tâches, l'organisation prévisionnelle du développement et la veille technologique.

Je précise tout de suite le périmètre de mon travail : je n'ai pas développé l'application. Mon objectif était de préparer une base de travail suffisamment claire pour que l'équipe puisse ensuite discuter des choix, les valider et commencer le développement.

Je vais d'abord présenter le besoin et le parcours imaginé dans la maquette. Ensuite, je parlerai de la méthodologie, de l'organisation des tâches, des choix techniques et enfin de la veille technologique.

## 1. Le contexte et le besoin — diapositives 3 à 4 (environ 1 min 30)

Menu Maker est une application Web destinée aux restaurateurs. L'idée est de leur permettre de créer et de personnaliser leurs menus sans devoir utiliser un logiciel de mise en page compliqué.

Le restaurateur doit pouvoir créer un menu, ajouter des catégories et des plats, renseigner les informations, ajouter des photos et personnaliser la présentation, par exemple avec des couleurs ou des typographies.

Il doit aussi pouvoir visualiser le résultat, enregistrer ses menus, les retrouver et les modifier. Enfin, le projet prévoit des possibilités de téléchargement, d'impression et de diffusion, notamment vers des services comme Instagram ou Deliveroo.

Le besoin principal est donc de rendre la création et la gestion des menus plus simples et plus accessibles.

Mon travail a consisté à partir de ce besoin général pour le traduire en fonctionnalités, puis en éléments plus précis qui puissent être discutés et préparés techniquement.

## 2. La maquette et le parcours utilisateur — diapositives 4 à 5 (environ 1 min 30)

La maquette permet de visualiser le parcours envisagé pour le restaurateur.

Il arrive d'abord sur une page d'accueil qui présente le service. Il peut ensuite s'identifier avec son adresse e-mail et accéder à son espace personnel.

Dans cet espace, il retrouve ses menus ou peut en créer un nouveau. Il ajoute ensuite des catégories, puis des plats avec leurs informations et éventuellement leurs photos.

Il peut personnaliser l'apparence du menu et surtout voir le résultat au fur et à mesure de ses modifications. Cette prévisualisation est importante, parce que l'utilisateur doit pouvoir comprendre directement l'effet de ses choix.

Une fois son menu préparé, il peut l'enregistrer et accéder aux actions prévues pour le télécharger, l'imprimer ou le diffuser.

Je précise que cette maquette représente le parcours attendu. Elle ne montre pas une application déjà fonctionnelle : elle sert à rendre le besoin plus concret et à guider la préparation des fonctionnalités.

## 3. La méthodologie — diapositives 5 à 7 (environ 3 min)

Pour organiser le projet, je me suis appuyé sur une approche Agile, avec le cadre Scrum et un tableau Kanban pour visualiser le travail.

J'ai choisi cette approche parce qu'elle permet d'avancer progressivement, de favoriser les échanges dans l'équipe et de s'adapter aux retours ou à l'évolution des besoins. Plutôt que de tout figer dès le départ, on découpe le travail et on peut réexaminer les priorités au fur et à mesure.

Il faut distinguer les trois notions. Agile correspond à l'approche générale. Scrum est un cadre de travail qui organise le développement en sprints, avec des responsabilités et des événements précis. Kanban permet de visualiser les tâches et leur avancement. Dans notre préparation, le tableau Kanban complète donc l'organisation proposée avec Scrum.

Dans Scrum, le Product Owner porte la vision du produit. Il clarifie les besoins et organise les éléments du Product Backlog par ordre de priorité. Les développeurs sont responsables de la réalisation. Lors du Sprint Planning, ils échangent avec le Product Owner, évaluent le travail et construisent le Sprint Backlog autour d'un objectif de sprint. Le Scrum Master facilite le fonctionnement de l'équipe et aide à lever les obstacles. Il ne décide pas à la place du Product Owner des priorités du produit.

Le travail est ensuite suivi pendant le sprint. Le Daily Scrum est un point quotidien entre les développeurs pour regarder où ils en sont par rapport à l'objectif et adapter leur plan de travail.

À la fin du sprint, il y a deux temps différents. La Sprint Review permet de présenter le résultat et de recueillir les retours du Product Owner et des parties prenantes. La Sprint Retrospective sert plutôt à regarder comment l'équipe a travaillé et à décider ce qu'elle pourrait améliorer pour le sprint suivant.

Pour Menu Maker, j'ai proposé une prévision de sept sprints de deux semaines, soit quatorze semaines au total. Cette organisation est une hypothèse de planification : les sprints n'ont pas été réalisés. Le périmètre des sprints suivants devra être discuté et validé avec le Product Owner et les développeurs.

## 4. Le tableau Kanban et le découpage du travail — diapositives 8 à 9 (environ 2 min 30)

Pour rendre le travail plus concret, j'ai décomposé le projet en 43 cartes, de K01 à K43, dans un tableau Trello.

Le tableau comporte quatre colonnes : « À faire », « En cours », « À tester » et « Terminé ». Cela permet de voir rapidement où se trouve chaque tâche et de suivre son avancement. Dans l'état actuel de la préparation, les cartes sont encore dans « À faire ». Je ne les présente donc pas comme des tâches déjà réalisées.

J'ai aussi défini trois niveaux de priorité. P1 correspond aux besoins indispensables, ceux qu'il faut traiter en premier. P2 concerne des besoins importants, mais moins prioritaires. P3 regroupe des éléments plus secondaires.

Pour estimer les tâches, j'ai utilisé les Story Points. Ce sont des mesures relatives de l'effort, qui tiennent compte notamment de la complexité et des incertitudes. Ce ne sont pas des jours de travail. Une tâche estimée à 8 points est considérée comme plus exigeante qu'une tâche à 3 points, mais cela ne veut pas dire qu'elle prendra exactement deux fois plus de temps.

La prévision actuelle représente 149 Story Points répartis sur sept sprints. Le premier sprint regroupe les cartes K01 à K07, pour 24 points et une durée prévue de deux semaines.

Son objectif est de mettre en place le socle technique et un premier parcours : permettre à un restaurateur de créer son compte ou de se connecter par e-mail.

Les premières cartes préparent l'application Vue et l'API Express. D'autres préparent la connexion à PostgreSQL et la structure des données. Ensuite, on prévoit le formulaire de connexion, le parcours d'authentification par e-mail et le lien entre le formulaire et l'API.

J'ai regroupé ces tâches parce qu'elles contribuent à un même premier parcours cohérent. Le résultat attendu est un parcours de connexion préparé et testable, avant d'aborder la création des menus.

Le deuxième sprint représente actuellement 30 points. C'est une charge qui devra être réexaminée avant son lancement. Et, plus généralement, les estimations devront être ajustées avec l'équipe : on ne connaît pas encore la vélocité réelle, puisqu'aucun sprint n'a été exécuté.

## 5. Les choix techniques — diapositives 10 à 11 (environ 2 min 30)

Pour les choix techniques, j'ai proposé une architecture avec un front-end, un back-end, une API, une base de données et un service externe pour les images.

Pour le front-end, j'ai retenu Vue 3 avec Vite. Vue permet de construire l'interface et de gérer les changements d'affichage. C'est adapté au besoin de prévisualisation, puisque le restaurateur doit voir rapidement les modifications de son menu. Vite fournit l'environnement de développement.

Pour le back-end, j'ai proposé Node.js avec Express. Node.js permet d'exécuter JavaScript côté serveur, et Express facilite la création des routes de l'API. Cette API fait le lien entre l'interface et les données.

Pour la base de données, j'ai choisi PostgreSQL. Les données de Menu Maker sont liées entre elles : un restaurateur possède des menus, les menus contiennent des catégories et les catégories contiennent des plats. Une base relationnelle permet de représenter ces liens avec des clés étrangères et des contraintes d'intégrité. On peut également prévoir des suppressions en cascade pour éviter de conserver des éléments qui dépendraient d'un élément parent supprimé.

Enfin, j'ai proposé Cloudinary pour stocker et transformer les images. Par exemple, le service peut redimensionner ou recadrer les photos des plats. La base de données conserverait les références des images, comme leur identifiant et leur adresse, plutôt que les fichiers eux-mêmes.

Ces technologies sont donc des choix argumentés à partir des besoins identifiés. Elles restent des propositions à valider avec l'équipe avant le développement.

## 6. La veille technologique — diapositives 12 à 17 (environ 1 min 30)

J'ai organisé ma veille autour de deux axes.

Le premier concerne le développement Web de manière générale : les standards, les navigateurs, l'accessibilité et la sécurité. Le deuxième concerne plus directement les technologies envisagées pour Menu Maker, comme Vue, Express, PostgreSQL ou Cloudinary.

J'ai utilisé Feedly pour regrouper et suivre différentes sources et leurs nouvelles publications. Cela me permet de garder un œil sur les évolutions et les nouveautés, sans devoir consulter chaque site séparément tous les jours.

Je distingue cette veille continue des recherches ponctuelles que j'ai faites pour les spécifications. Dans les spécifications, j'ai noté les ressources précises consultées pour répondre à une question technique. Feedly sert plutôt à suivre les publications dans la durée.

Pour choisir mes sources, je privilégie les documentations officielles et les notes de version, parce qu'elles donnent des informations directement à la source. Je peux aussi consulter des articles ou des vidéos, en regardant la compétence de l'auteur, la fiabilité du site ou de la chaîne et la date de publication. Quand c'est nécessaire, je croise les informations.

## 7. Conclusion — diapositives 18 à 19 (environ 1 min)

Pour conclure, cette préparation m'a permis de mieux comprendre le travail qui se fait avant le développement d'une application.

J'ai appris à partir d'un besoin métier, à le traduire en fonctionnalités, à structurer des User Stories, à les décomposer en tâches techniques et à proposer une organisation du travail.

J'ai aussi approfondi ma compréhension de l'architecture d'une application Web et du rôle des différents éléments : l'interface, l'API, le serveur, la base de données et les services externes.

La principale difficulté a été de clarifier certains besoins qui n'étaient pas toujours assez détaillés pour être traduits directement en solutions techniques. Cela m'a montré l'importance des échanges entre le Product Owner, les utilisateurs et les développeurs. Il faut pouvoir poser les bonnes questions avant de figer les choix.

Les livrables que je vous ai présentés constituent donc une base de travail pour la suite. Ils devront être discutés, ajustés et validés avec l'équipe avant le développement.

Je vous remercie pour votre attention et je suis prêt à répondre à vos questions.

---

# Repères pour l'oral

- **Ne pas réciter les titres** : utiliser les transitions pour passer d'une partie à l'autre.
- **Ralentir sur la méthodologie** : bien distinguer Agile, Scrum et Kanban.
- **Insister sur le caractère prévisionnel** : l'application et les sprints n'ont pas été réalisés.
- **Sur les Story Points** : parler d'effort relatif, de complexité et d'incertitude, jamais de jours.
- **Sur le rôle personnel** : expliquer que plusieurs responsabilités de préparation ont été temporairement prises en charge, sans prétendre avoir exercé seul tous les rôles Scrum.
- **Si le temps manque** : raccourcir la description des technologies, mais conserver le besoin, la méthodologie, le premier sprint et la conclusion.

# Questions possibles du jury — réponses courtes

## Quelle est la différence entre le Product Backlog et le Sprint Backlog ?

Le Product Backlog rassemble les besoins et les évolutions possibles du produit, organisés par priorité par le Product Owner. Le Sprint Backlog correspond au travail sélectionné par les développeurs pour le sprint, avec leur plan pour atteindre l'objectif fixé.

## Quelle est la différence entre la Sprint Review et la Sprint Retrospective ?

La Sprint Review porte sur le produit : on présente l'incrément et on recueille des retours. La Sprint Retrospective porte sur le fonctionnement de l'équipe : on identifie ce qui a bien marché, les difficultés et les améliorations à mettre en place.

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
