# Soutenance — Projet 9 : Menu Maker by Qwenta

> **Texte oral — support pour une présentation d'environ 15 minutes**
>
> Le texte ci-dessous suit l'ordre exact des diapositives. Les numéros en titre servent à retrouver rapidement sa place. Les indications **[À L'ÉCRAN]** ne sont pas à lire.
>
> **Point de vigilance :** le travail présenté est une préparation du développement. L'application n'a pas été développée et les sprints sont prévisionnels.

## Diapo 1 — Titre et introduction · 30 secondes

Bonjour,

Je vais vous présenter mon travail pour le projet 9 d'OpenClassrooms : Menu Maker by Qwenta.

Pendant l'absence du Product Owner, j'ai préparé une partie du projet : les besoins, les spécifications, le découpage des tâches, l'organisation prévisionnelle et la veille technologique.

L'application n'a pas été développée. Mon objectif était de préparer une base de travail à discuter et à valider avec l'équipe.

## Diapo 2 — Sommaire · 15 secondes

Je vais d'abord présenter le besoin et la maquette, puis la méthode et l'organisation des tâches. Je terminerai par les choix techniques, la veille et un bilan.

## Diapo 3 — Contexte du projet · 50 secondes

Qwenta souhaite proposer aux restaurateurs un outil simple pour préparer leurs menus personnalisés, sans devoir utiliser un logiciel de mise en page complexe.

Pendant l'absence du Product Owner, mon rôle a été de préparer le développement : clarifier le besoin, rédiger les spécifications et organiser le travail. Je n'ai pas développé l'application.

## Diapo 4 — Aperçu de la maquette · 1 minute 20

**[À L'ÉCRAN — guider le regard de gauche à droite; rester sur la diapo]**

Je commence par la page de présentation, à gauche. Elle explique le service et invite le restaurateur à se connecter. Dans le parcours, il choisit « Se connecter », puis accède à son espace.

À droite, on voit l'écran de création auquel il accède après s'être connecté. Il commence par ajouter ses plats, puis choisit une typographie et une couleur. L'aperçu du menu, placé à côté des réglages, lui permet de voir le rendu de ses choix.

Enfin, la maquette prévoit l'export et la diffusion du menu. Le parcours est donc : découvrir le service, se connecter, composer le menu, vérifier son rendu, puis le diffuser. Ce sont des écrans de maquette; ces actions ne sont pas encore développées.

## Diapo 5 — Méthodologie · 1 minute 20

J'ai proposé une organisation Agile pour avancer par étapes et pouvoir réexaminer les priorités à partir des retours.

Dans cette proposition, Scrum structure le travail en sprints, tandis que le tableau Kanban permet de visualiser l'état des tâches. Les deux outils répondent donc à des besoins différents.

Les durées et les estimations présentées sont prévisionnelles. Elles devront être discutées avec le Product Owner et les développeurs.

## Diapo 6 — Sprint 1 · un premier parcours testable · 1 minute 20

Le premier sprint vise à préparer un parcours de connexion ou de création de compte par e-mail. Il regroupe sept cartes, K01 à K07, pour une estimation de 24 points et une durée prévue de deux semaines.

Les premières cartes posent le socle technique et les données. Les suivantes couvrent le formulaire et l'authentification. K07 relie le formulaire à l'API pour former un premier parcours qui pourra être testé lorsque l'application sera développée.

Ce sprint est une proposition : il n'a pas encore été réalisé. Les points mesurent un effort relatif, pas un nombre de jours.

## Diapo 7 — Déroulement du sprint et rôles · 1 minute

**[À L'ÉCRAN — suivre les étapes de gauche à droite]**

Le Sprint Planning définit l'objectif et le travail du sprint. Chaque jour, le Daily Scrum aide les développeurs à adapter leur plan. À la fin, la Sprint Review présente le résultat et recueille les retours; la Sprint Retrospective permet à l'équipe de choisir une amélioration.

Le Product Owner clarifie les besoins et les priorités. Les développeurs réalisent le travail. Le Scrum Master aide l'équipe à appliquer Scrum. Ce fonctionnement est proposé, pas déjà vécu sur le projet.

## Diapo 8 — Prévision des sprints · 50 secondes

La prévision répartit les tâches sur sept sprints de deux semaines, soit quatorze semaines au total. Cela représente 149 points estimés.

Il s'agit d'une première hypothèse, pas d'un engagement ni d'un calendrier réalisé. La capacité réelle de l'équipe sera à mesurer après les premiers sprints; les estimations et les sprints suivants devront être ajustés avec le Product Owner.

## Diapo 9 — Tableau Kanban · 1 minute 45

J'ai découpé le travail en 43 cartes, organisées par priorité et réparties entre sept sprints prévisionnels.

**[À L'ÉCRAN — commenter la capture et les quatre colonnes]**

Les colonnes « À faire », « En cours », « À tester » et « Terminé » rendent l'avancement visible. Pour le moment, les cartes sont dans « À faire » : aucun développement n'a commencé.

Les priorités P1, P2 et P3 indiquent l'importance des besoins. Les points servent à comparer les efforts, pas à compter des jours. Le tableau est un outil de suivi; la répartition des cartes entre sprints reste à valider.

## Diapo 10 — Spécifications techniques · 2 minutes 30

J'ai proposé une architecture avec une interface, une API, une base de données et un service pour les images.

Pour l'interface, Vue 3 et Vite répondent au besoin d'afficher rapidement les changements dans l'aperçu. Pour le serveur, Node.js et Express permettraient de créer l'API qui relie l'interface aux données.

J'ai proposé PostgreSQL parce que les données sont liées : un restaurateur possède des menus, qui regroupent des catégories et des plats. Les clés étrangères et les contraintes d'intégrité sont adaptées à ces relations.

Enfin, Cloudinary pourrait stocker et transformer les photos; la base conserverait leurs références plutôt que les fichiers eux-mêmes.

Ces choix sont argumentés à partir des besoins, mais restent des propositions à valider avant le développement.

## Diapo 11 — Veille technologique · 1 minute 15

Ma veille s'organise autour de deux axes : le développement Web général et les technologies utilisées pour Menu Maker.

**[À L'ÉCRAN — citer un exemple par axe, sans ouvrir Feedly]**

Par exemple, MDN pour le développement Web général et Vue.js pour les technologies de Menu Maker. Feedly me sert à suivre les nouvelles publications dans la durée. C'est différent des recherches ponctuelles que j'ai faites pour justifier certains choix dans les spécifications.

Je privilégie les documentations officielles et les notes de version, et je croise les sources lorsque c'est nécessaire. Les captures détaillées sont en annexe, si le jury souhaite les consulter.

## Diapo 12 — Conclusion · 1 minute

Cette préparation m'a appris à partir d'un besoin métier, à le traduire en fonctionnalités et à organiser le travail nécessaire au développement.

Ma principale difficulté a été de préciser des besoins parfois trop généraux. Cela m'a montré l'importance des échanges avec le Product Owner et les développeurs avant de figer les choix.

Les livrables présentés constituent une base à discuter et à valider avec l'équipe. Je vous remercie pour votre attention.

## Diapo 13 — Questions

Arrête ici le discours chronométré et laisse la parole au jury. Si une question le nécessite, les liens sur cette diapo donnent accès aux annexes conservées : captures Feedly et carte d'architecture.

---

# Repères pratiques pour la présentation

- Chaque section indique le numéro de diapo correspondant. Si tu te perds, regarde le numéro puis reprends le texte de cette section.
- Les mentions **[À L'ÉCRAN]** sont des repères, pas des phrases à lire.
- Les captures et les liens sont déjà sur les diapositives : ne quitte pas le diaporama sauf si une question le demande.
- Tu peux lire ce texte; fais une courte pause entre les diapositives et relève les yeux quand tu peux.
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
