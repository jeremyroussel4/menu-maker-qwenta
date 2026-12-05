# Spécifications techniques

<div align="center">

**Menu Maker by Qwenta**

</div>

| Version | Statut | Auteur | Date | Approbation |
|---|---|---|---|---|
| 0.1 | Brouillon — spécifications en cours de rédaction | Jérémy Roussel | [date de réalisation du document] | Souphiane |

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

- Renseigner simplement les informations de son établissement et de ses produits.
- Personnaliser son menu à partir des possibilités proposées par le logiciel.
- Visualiser instantanément le rendu de ses choix.
- Retrouver dans son espace personnel les menus qu'il a précédemment créés.
- Enregistrer ses menus sur un serveur afin de pouvoir les retrouver et les modifier ultérieurement.
- Télécharger son menu au format PDF en un seul clic.
- Commander des exemplaires imprimés de son menu auprès de Qwenta, grâce à une communication avec son back-office.
- Partager son menu sur Instagram avec des images carrées ; le restaurateur finalise la publication après une redirection vers Instagram.
- Diffuser son menu sur Deliveroo selon un parcours à confirmer.

Le logiciel prend en charge la mise en page et la présentation visuelle du menu. Le restaurateur n'a donc pas besoin de compétences particulières en design : il renseigne simplement les informations demandées et l'application prépare un produit professionnel, prêt à être exporté, imprimé ou diffusé sur différents supports.

## Principe de fonctionnement

Menu Maker doit faire le lien entre une interface simple d'utilisation, un serveur qui permet de sauvegarder les menus et différents services externes.

Le restaurateur pourra créer son menu, le retrouver dans son espace personnel, le modifier, puis choisir comment il souhaite le diffuser : téléchargement PDF, commande d'exemplaires imprimés, partage sur Instagram avec redirection pour finaliser la publication, ou diffusion sur Deliveroo selon un parcours à confirmer.

## I. Choix technologiques

| Besoin | Contraintes | Solution proposée | Description de la solution | Justification (2 arguments) |
|---|---|---|---|---|
| Créer et personnaliser un menu, puis visualiser le rendu | L'interface doit guider le restaurateur et afficher le résultat de ses choix. | Vue.js, HTML et CSS | Construire l'interface de création et de personnalisation du menu, avec un aperçu qui suit les choix du restaurateur. | 1) La réactivité de Vue suit les changements des données (`ref()` et `reactive()`) et met à jour les éléments d'interface qui en dépendent, ce qui permet d'actualiser l'aperçu. [Fondamentaux de la réactivité](https://fr.vuejs.org/guide/essentials/reactivity-fundamentals.html).<br>2) `computed()` met en cache les valeurs dérivées et les recalcule lorsque leurs dépendances changent ; les composants et composables favorisent la réutilisation de l'interface et de la logique. [Propriétés calculées](https://fr.vuejs.org/guide/essentials/computed.html), [composants](https://fr.vuejs.org/guide/essentials/component-basics.html) et [composables](https://fr.vuejs.org/guide/reusability/composables.html). |
| Enregistrer, retrouver et modifier les menus | Les menus doivent être accessibles ultérieurement dans l'espace personnel. | Serveur | Enregistrer les menus afin que le restaurateur puisse les retrouver et les modifier. | [À compléter] |
| Télécharger le menu au format PDF | Le téléchargement doit se faire en un seul clic. | [Solution à choisir] | Générer le fichier PDF du menu. | [À compléter] |
| Commander des exemplaires imprimés | La commande doit communiquer avec le back-office de Qwenta. | Back-office de Qwenta | Permettre au restaurateur de commander des exemplaires imprimés de son menu. | [À compléter] |
| Préparer le partage du menu sur Instagram | L'US mentionne des images carrées et une redirection vers Instagram ; le transfert et le nombre d'images ne sont pas précisés. | Parcours à confirmer avec le PO ; aucune méthode de publication n'est décidée à ce stade. | Préparer les images. La conversion HTML/CSS vers image est une piste technique à évaluer, pas encore un choix. | En attente de clarification fonctionnelle et d'un essai technique. |
| Diffuser le menu sur Deliveroo | Le mode de diffusion et les éventuels accès nécessaires de Qwenta restent à confirmer. | À déterminer après clarification : API Menu de Deliveroo ou redirection vers Deliveroo. | Définir le parcours et les échanges techniques après clarification du besoin. | En attente de validation du parcours par le PO. |

### Partage du menu sur Instagram

**Éléments indiqués dans l'US :** le restaurateur partage des images carrées et est redirigé vers Instagram pour finaliser la publication. L'US ne précise ni le nombre d'images ni leur mode de publication.

**En attente d'échange avec le PO :** préciser ce que signifie la redirection, si le sélecteur de partage de l'appareil est acceptable, quel recours prévoir si Instagram n'est pas disponible et combien d'images doivent être préparées. Le téléchargement manuel n'est pas confirmé comme solution de repli. Voir les [questions pour le PO](questions-po.md).

**Piste technique, non choisie :** réaliser une mise en page HTML/CSS pour les images carrées, puis convertir le rendu en images. `html-to-image` peut être évaluée avec un menu d'exemple pour vérifier les coupures, la lisibilité et le rendu des polices et des images. Les dimensions exactes et la bibliothèque restent à déterminer.

## II. Liens avec le back-end

- **Langage de programmation envisagé :** JavaScript ; à confirmer.
- **Environnement d'exécution envisagé :** Node.js ; à confirmer.
- **Framework envisagé :** Express ; à confirmer.
- **API :** Express pourrait servir à construire l'API ; les besoins et les échanges à couvrir restent à préciser.
- **Base de données envisagée :** PostgreSQL est une option mentionnée dans le [README](README.md) ; choix à confirmer.

## III. Préconisations concernant le domaine et l'hébergement

- **Nom de domaine :** [À compléter]
- **Nom de l'hébergement :** [À compléter]
- **Adresses e-mail :** [À compléter]

## IV. Accessibilité

- **Compatibilité navigateur :** [À compléter]
- **Types d'appareils :** [À compléter]

## V. Recommandations en termes de sécurité

- **Accès aux comptes et services externes :** [À compléter]

## VI. Maintenance du site et futures mises à jour

- **Grandes lignes du contrat de maintenance :** [À compléter]
