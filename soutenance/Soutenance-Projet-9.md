# Soutenance — Projet 9 : Menu Maker by Qwenta

> **Document de préparation orale — version de travail**
>
> Ce texte accompagne le PowerPoint de la soutenance de 15 minutes. Il sert de fil conducteur : il ne s'agit pas de le réciter mot à mot. Les passages qui décrivent une organisation ou des choix prévisionnels doivent rester présentés comme tels, car l'application n'a pas encore été développée.

## Introduction

Bonjour, je m'appelle Jérémy Roussel.

Je vais vous présenter le travail de préparation que j'ai réalisé pour le projet 9 d'OpenClassrooms : **Menu Maker by Qwenta**.

Le projet consiste à préparer une application Web destinée aux restaurateurs, afin qu'ils puissent créer, personnaliser, enregistrer et diffuser leurs menus.

Pendant l'absence du Product Owner, j'ai temporairement pris en charge une partie de la préparation du projet. J'ai notamment travaillé sur la formalisation des besoins, leur décomposition en tâches techniques, les spécifications, l'organisation prévisionnelle du développement et la veille technologique.

Je vais donc vous présenter le besoin auquel répond Menu Maker, le parcours imaginé dans la maquette, puis la méthode de travail, le tableau Kanban, les choix techniques et la démarche de veille.

Je précise que mon travail porte sur la préparation du futur développement : je n'ai pas réalisé l'application elle-même. Les sprints, les estimations et les choix techniques présentés sont des propositions prévisionnelles qui devront être discutées et validées avec l'équipe.

## 1. Le contexte du projet

Menu Maker est une application Web destinée aux restaurateurs. Elle doit leur permettre de composer et de personnaliser leurs menus sans avoir besoin de maîtriser des logiciels de mise en page ou de design.

Concrètement, le restaurateur doit pouvoir créer un menu, ajouter des catégories et des plats, puis personnaliser son apparence. Il peut notamment choisir une typographie et une couleur, ajouter des photos et visualiser immédiatement le résultat.

Il doit ensuite pouvoir enregistrer ses menus, les retrouver, les modifier et les préparer pour différents usages : téléchargement, impression ou diffusion.

L'objectif est de rendre cette création aussi simple et accessible que possible.

Mon travail a consisté à traduire ce besoin en éléments préparatoires : spécifications, découpage des tâches, organisation du travail et propositions techniques.

## 2. Aperçu de la maquette

Voici maintenant la maquette, qui présente le parcours prévu pour l'utilisateur.

Le visiteur arrive sur une page d'accueil qui présente le service et ses principales possibilités. Il peut ensuite s'identifier à l'aide de son adresse e-mail et accéder à son espace personnel.

Depuis cet espace, il peut retrouver ses menus précédents ou en créer un nouveau.

La création se déroule par étapes : il ajoute des catégories et des plats, renseigne leurs informations, importe éventuellement des photos et personnalise la présentation.

L'un des points importants est la prévisualisation : lorsque l'utilisateur modifie un plat, une police ou une couleur, il doit pouvoir voir immédiatement le résultat.

Enfin, il peut enregistrer son menu et accéder aux actions prévues pour le télécharger, l'imprimer ou le diffuser. Les menus restent accessibles depuis son espace personnel pour être retrouvés, modifiés ou supprimés.

Il s'agit ici du parcours représenté par la maquette et prévu par les spécifications, pas d'une application déjà opérationnelle.

## 3. La méthodologie

Pour préparer ce projet, j'ai choisi une approche Agile, sur les conseils de mon mentor.

Agile désigne une approche de travail fondée sur la collaboration, l'adaptation au changement et une progression par étapes. Plutôt que de figer tout le travail dès le départ, on le découpe en éléments plus petits, que l'on peut organiser, estimer et réévaluer au fil de l'avancement.

Il faut distinguer trois notions. Agile est l'approche générale. Scrum est un cadre de travail Agile qui organise le développement en sprints, avec des responsabilités et des événements précis. Kanban est une méthode de gestion visuelle du travail, qui permet de suivre le flux des tâches ; elle peut être utilisée indépendamment de Scrum.

Dans Menu Maker, j'ai proposé une organisation Agile combinant un tableau Kanban et une prévision de sept sprints de deux semaines. Le tableau permet de visualiser l'état des tâches, tandis que les sprints donnent un rythme prévisionnel au développement. Les sept sprints représentent une hypothèse de planification, pas des sprints déjà réalisés.

### Les responsabilités dans Scrum

Le **Product Owner** porte la vision du produit et la valeur attendue par les utilisateurs. Il recueille et clarifie les besoins, les formalise notamment sous forme de User Stories et organise les éléments du Product Backlog par ordre de priorité.

Les **développeurs** sont responsables de la réalisation du produit. Lors du Sprint Planning, ils échangent avec le Product Owner, évaluent les efforts et les contraintes, puis sélectionnent les éléments qu'ils pensent pouvoir réaliser pendant le sprint. Ils élaborent le Sprint Backlog et organisent la manière de faire le travail.

Le **Scrum Master** aide l'équipe à comprendre et à appliquer Scrum. Il facilite son fonctionnement, favorise l'amélioration continue et aide à lever les obstacles. Il n'est ni le chef des développeurs, ni celui qui décide des priorités du produit ou du contenu du Sprint Backlog.

### Les quatre événements d'un sprint

Un sprint commence par le **Sprint Planning**. L'équipe définit un objectif de sprint. Le Product Owner présente les éléments prioritaires et précise les besoins ; les développeurs discutent avec lui, évaluent leur capacité et sélectionnent les éléments qu'ils peuvent prendre en charge. Le Sprint Backlog rassemble le travail retenu et le plan permettant d'atteindre l'objectif.

Chaque jour, le **Daily Scrum** permet aux développeurs d'inspecter leur progression vers l'objectif du sprint et d'adapter leur plan de travail. Ils peuvent notamment échanger sur ce qui a avancé, ce qu'ils prévoient de faire et les obstacles rencontrés. Ces trois questions sont une façon possible de conduire la réunion, mais Scrum n'impose pas une formulation unique.

À la fin du sprint, la **Sprint Review** permet d'examiner l'incrément réalisé, de le présenter au Product Owner et aux parties prenantes et de recueillir leurs retours. Ces retours peuvent éclairer les évolutions et les priorités du Product Backlog.

La **Sprint Retrospective** vient ensuite. L'équipe analyse sa manière de travailler, identifie les difficultés et choisit des actions concrètes pour s'améliorer au sprint suivant. Par exemple, si la communication entre le front-end et le back-end a posé problème, elle peut décider de mieux documenter les contrats de l'API ou de prévoir des points de synchronisation.

Si les développeurs terminent les éléments prévus avant la fin du sprint, celui-ci ne s'arrête pas automatiquement. Ils peuvent discuter avec le Product Owner de la possibilité de prendre en charge d'autres éléments du Product Backlog, tout en préservant l'objectif du sprint. La durée du sprint reste fixe.

### Prévision des sprints

Les sept sprints de deux semaines présentés dans le planning constituent une prévision initiale. Le premier sprint regroupe désormais sept tâches, K01 à K07, pour 24 Story Points. Au total, le planning représente 149 points sur quatorze semaines.

Les Story Points mesurent un effort relatif et une complexité ; ils ne représentent pas un nombre de jours. La vélocité réelle ne pourra être connue qu'après la réalisation de sprints. Les estimations et la capacité devront donc être réévaluées à partir de l'expérience du premier sprint réel. Le périmètre des sprints suivants reste à confirmer avec le Product Owner.

J'ai associé cette approche à des outils complémentaires : Trello pour organiser les cartes, GitHub pour conserver les documents et l'historique du projet, VS Code pour travailler sur les fichiers, et Feedly pour organiser ma veille technologique.

## 4. Le tableau Kanban

Le tableau Kanban est organisé en quatre colonnes : **À faire**, **En cours**, **À tester** et **Terminé**.

J'ai décomposé le périmètre en 43 cartes, identifiées de K01 à K43. Les cartes sont organisées en fonction des fonctionnalités, de leurs dépendances et de leur priorité.

### Le premier sprint : le socle et la connexion

Le premier sprint vise à fournir un socle technique et un premier parcours fonctionnel : un restaurateur doit pouvoir créer son compte ou se connecter par e-mail. Il regroupe sept cartes, estimées à 24 Story Points, pour une durée prévisionnelle de deux semaines.

- **K01 — Initialiser l'application Vue 3 et Vite** : préparer le front-end.
- **K02 — Initialiser l'API REST Express** : préparer le serveur et ses premières routes.
- **K03 — Connecter l'API à PostgreSQL** : permettre au serveur d'accéder à la base de données.
- **K04 — Définir les données des comptes et des menus** : structurer les tables des comptes, des jetons d'authentification, des menus, des catégories et des plats, ainsi que leurs relations.
- **K05 — Créer le formulaire de connexion par e-mail** : construire l'interface et vérifier le format de l'adresse saisie.
- **K06 — Implémenter le parcours d'authentification par e-mail** : envoyer un lien de connexion ou de confirmation et traiter le jeton reçu.
- **K07 — Relier le formulaire au parcours de connexion** : connecter l'interface Vue au parcours d'authentification côté serveur.

Ces cartes sont organisées en trois ensembles complémentaires : le socle applicatif, la structure des données et le parcours de connexion. K04 prépare dès le départ les données qui seront utilisées par les fonctionnalités de création et de gestion des menus dans les sprints suivants. Le résultat attendu du premier sprint est donc un premier parcours de connexion par e-mail, avant de développer la création des menus. Cette répartition reste prévisionnelle et devra être validée dans le cadre du Sprint Planning.

Chaque ticket comporte notamment une description, une User Story, des critères d'acceptation et des consignes techniques lorsque cela est nécessaire. J'ai reformulé certaines User Stories pour les rendre plus claires et j'ai décomposé les tâches en sous-tâches afin de faciliter leur compréhension.

J'ai utilisé les Story Points, basés sur une échelle inspirée de Fibonacci, pour estimer l'effort relatif et la complexité des tâches. Ils ne représentent pas un nombre de jours.

La prévision actuelle représente 149 points répartis sur sept sprints de deux semaines, soit quatorze semaines estimées. Le Sprint 1 comprend K01 à K07, soit 24 points ; le Sprint 2 comprend K08 à K15, soit 30 points. Cette charge du Sprint 2 devra être examinée avant son lancement. L'estimation globale reste à ajuster : la vélocité réelle ne pourra être connue qu'après la réalisation de sprints.

Le tableau représente donc l'organisation proposée pour le futur développement. Les cartes sont encore dans la colonne « À faire » : elles ne doivent pas être présentées comme des tâches déjà réalisées.


### Questions possibles du jury — organisation et suivi des sprints

**Pourquoi avoir choisi sept sprints de deux semaines plutôt qu'un développement continu de quatorze semaines ?**

Le découpage permet de planifier le travail par étapes, à partir d'une estimation relative de la complexité des tâches avec les Story Points. Lors du Sprint Planning, l'équipe définit un objectif et sélectionne les tâches qu'elle estime réalisables pendant le sprint. À la fin de chaque sprint, la Sprint Review permet de présenter l'incrément et de recueillir les retours des parties prenantes. L'équipe peut ainsi vérifier régulièrement l'avancement, détecter les difficultés et adapter les priorités. Chaque sprint vise un résultat cohérent et testable, plutôt que d'attendre la fin des quatorze semaines.

Les deux semaines et la répartition des 149 Story Points sont des prévisions. La vélocité réelle ne pourra être mesurée qu'après plusieurs sprints réalisés ; les estimations devront ensuite être recalibrées.

**Comment sait-on qu'un sprint est terminé ?**

Un sprint se termine à la fin de sa durée prévue, même si certaines tâches initialement prévues ne sont pas achevées. Pour qu'un élément soit considéré comme terminé, ses critères d'acceptation doivent être respectés et il doit répondre à la définition de terminé (*Definition of Done*) commune à l'équipe. Pendant la Sprint Review, l'équipe présente l'incrément et recueille les retours du Product Owner et des parties prenantes. Les éléments inachevés retournent dans le Product Backlog ; ils pourront être repriorisés et sélectionnés lors d'un prochain Sprint Planning. La Sprint Retrospective sert, quant à elle, à analyser le fonctionnement de l'équipe et à décider d'actions d'amélioration. Le Scrum Master aide notamment à faire émerger et à lever les obstacles.

**Quelles responsabilités ai-je réellement assumées pendant l'absence du Product Owner ?**

Pendant l'absence du Product Owner, j'ai temporairement pris en charge plusieurs responsabilités liées à la préparation du projet. Le Product Owner porte normalement la vision du produit, clarifie les besoins et ordonne le Product Backlog. De mon côté, j'ai formalisé et précisé des User Stories, décomposé celles-ci en tâches techniques, préparé les spécifications techniques, organisé le tableau Kanban et proposé une planification prévisionnelle en sept sprints. J'ai donc couvert temporairement plusieurs dimensions de la préparation, qui auraient normalement nécessité une collaboration entre le Product Owner et les autres membres de l'équipe. Je n'ai toutefois pas exercé seul l'ensemble des responsabilités Scrum : les développeurs restent responsables de l'estimation et de la construction du Sprint Backlog, et les événements Scrum n'ont pas été réellement exécutés dans le cadre de cette préparation.

**Quelle a été la principale difficulté de cette double responsabilité ?**

La principale difficulté a été de faire le lien entre les besoins métier et leur traduction technique. Certaines User Stories exprimaient une intention générale, mais ne donnaient pas toujours suffisamment de détails pour déterminer précisément comment répondre au besoin. Il fallait alors identifier les informations manquantes et les questions à poser pour clarifier le fonctionnement attendu. Avec une équipe complète, j'aurais davantage organisé ces échanges entre le Product Owner, les utilisateurs et les développeurs. Cela aurait permis de clarifier les besoins en amont, de mieux définir les critères d'acceptation et de limiter les incertitudes avant le découpage technique. Cette expérience m'a montré qu'une bonne préparation technique dépend d'abord d'une bonne compréhension du besoin métier.

## 5. Les spécifications techniques

Pour les spécifications techniques, j'ai proposé plusieurs technologies adaptées aux besoins identifiés.

Pour le front-end, j'ai retenu **Vue 3 avec Vite**. Vue permet de construire l'interface utilisateur et de gérer sa réactivité. C'est intéressant pour Menu Maker, car l'utilisateur doit pouvoir visualiser rapidement les modifications apportées à son menu. Vite fournit l'environnement de développement et prépare les fichiers nécessaires à la production. React aurait également pu convenir, mais Vue 3 me semblait adapté au projet.

Pour le back-end, j'ai proposé **Node.js avec Express**. Node.js permet d'exécuter JavaScript côté serveur. Express facilite la création de l'API, notamment la gestion des routes et des requêtes entre l'interface et le serveur.

Pour la base de données, j'ai choisi **PostgreSQL**. Les données du projet sont structurées et reliées entre elles : un restaurateur possède des menus, les menus contiennent des catégories et les catégories contiennent des plats. PostgreSQL permet de représenter ces relations avec des clés étrangères et de définir des contraintes d'intégrité. Les suppressions en cascade peuvent également être configurées pour préserver la cohérence des données lorsqu'un élément parent est supprimé.

Enfin, j'ai proposé **Cloudinary** pour le stockage et la transformation des images. Ce service permet notamment de redimensionner et de recadrer les photos des plats. La base PostgreSQL conserverait les références des images, comme leur identifiant et leur URL, plutôt que les fichiers eux-mêmes.

Ces choix constituent une proposition technique préparée à partir des besoins. Ils restent à valider avec le Product Owner et l'équipe avant le développement.

## 6. La veille technologique

J'ai organisé ma veille technologique autour de **deux axes complémentaires**.

Le premier concerne le développement Web dans son ensemble. Je souhaitais suivre les évolutions des navigateurs, les standards du Web, l'accessibilité et les bonnes pratiques de sécurité. C'est important pour comprendre l'environnement dans lequel l'application doit fonctionner, d'autant que le périmètre prévu concerne une utilisation sur ordinateur.

Le second axe porte sur les technologies propres à Menu Maker. Il s'agit d'approfondir les outils et les solutions susceptibles de répondre aux besoins du projet, par exemple Vue.js pour l'interface, PostgreSQL pour les données ou Cloudinary pour les images.

J'ai utilisé **Feedly** pour organiser cette veille continue. L'outil me permet de suivre plusieurs sources spécialisées, notamment leurs flux d'actualités et leurs newsletters, et de retrouver leurs nouvelles publications dans un même espace. Il m'aide ainsi à rester informé des évolutions et des nouveautés technologiques.

Il faut distinguer cette veille des recherches ponctuelles effectuées pour les spécifications techniques. Dans les spécifications, j'ai conservé les sites et les pages précises consultés pour répondre à des besoins particuliers du projet. Feedly sert plutôt à suivre les publications dans la durée.

Pour sélectionner mes sources, je privilégie d'abord les ressources officielles des développeurs et des éditeurs, comme leur documentation technique ou leurs notes de version. Elles permettent d'obtenir des informations directement à la source. Je peux également consulter des articles ou des vidéos, en tenant compte de la compétence de leur auteur, de la réputation de la chaîne ou du site et de la date de publication. Lorsque c'est nécessaire, je croise les informations pour éviter de m'appuyer sur une seule source.

Cette veille m'a permis de mieux comprendre les technologies envisagées et de replacer les choix techniques dans leur environnement.

## 7. Conclusion

Cette préparation m'a permis de mieux comprendre ce qui se joue en amont d'un développement : partir d'un besoin métier, le clarifier, le traduire en fonctionnalités, puis organiser le travail et proposer une architecture technique cohérente.

J'ai notamment appris à structurer des User Stories, à les décomposer en tâches techniques, à définir des critères d'acceptation et à construire une planification prévisionnelle. J'ai aussi approfondi ma compréhension de l'architecture d'une application Web, en particulier les échanges entre le front-end, l'API, le serveur et la base de données.

L'une des principales difficultés a été de préciser certains besoins qui n'étaient pas suffisamment détaillés pour être traduits directement en solutions techniques. Cela m'a montré qu'il est essentiel de maintenir un dialogue régulier entre le Product Owner, les utilisateurs et les développeurs. Avec une équipe complète, ces échanges permettraient de lever les ambiguïtés plus tôt et de confronter les propositions techniques aux besoins réels.

Enfin, ce travail m'a appris que la qualité d'une préparation ne repose pas uniquement sur le choix des technologies : elle dépend aussi de la clarté des besoins, de la cohérence du découpage et de la capacité de l'équipe à collaborer et à s'adapter.

Les livrables que je vous ai présentés constituent une base de travail pour la suite du projet. Ils devront être discutés, ajustés et validés avec l'équipe avant le développement.

Je vous remercie pour votre attention et je suis maintenant prêt à répondre à vos questions.
