# EventHub — Catalogue d'événements

EventHub est une petite application web réalisée avec Angular 21 pour présenter les activités d'une association étudiante (ateliers, conférences, rencontres et compétitions). Tout fonctionne côté client à partir d'un jeu de données en TypeScript, sans serveur ni base de données.

## Environnement utilisé

- Angular : 21.2.0 (CLI 21.2.29)
- TypeScript : 5.9.2
- Node.js : 24.13.0
- npm : 11.6.2

## Installation et lancement

1. Cloner le dépôt puis se placer dans le dossier du projet :

```bash
npm install
```

2. Lancer le serveur de développement :

```bash
ng serve
```

3. Ouvrir `http://localhost:4200` dans le navigateur (l'application redirige automatiquement vers `/events`).

## Structure des composants

- **Header (`src/app/components/header`)** : Affiche le titre de l'application et la barre de navigation vers les pages *Événements*, *Ajouter un événement* et *À propos*, avec mise en avant du lien actif.
- **EventService (`src/app/services/event.service.ts`)** : Centralise les événements et les favoris à l'aide de Signals privés exposés en lecture seule (`asReadonly()`), et calcule les compteurs (`eventCount`, `favoriteCount`, `freeEventCount`) avec `computed()`.
- **EventList (`src/app/components/event-list`)** : Affiche les trois compteurs, le filtre par catégorie et la liste des cartes en s'appuyant sur `EventService`.
- **EventForm (`src/app/components/event-form`)** : Formulaire réactif (`FormGroup`, `Validators`) permettant de créer un nouvel événement avec messages d'erreur, aperçu en direct (`toSignal()` sur `valueChanges` et `statusChanges`) et redirection vers `/events`.
- **EventCard (`src/app/components/event-card`)** : Représente un événement sous forme de carte avec sa date, son tarif et sa catégorie formatés par des pipes, un bouton pour gérer les favoris, un bouton *Supprimer* et un lien vers sa fiche détaillée.
- **EventDetails (`src/app/components/event-details`)** : Récupère l'identifiant passé dans l'URL et interroge `EventService` pour afficher toutes les informations d'un événement, ou un message d'erreur si l'identifiant n'existe pas.
- **About (`src/app/components/about`)** : Présente brièvement l'objectif de l'application ; ce composant est chargé en lazy loading lors du premier accès à `/about`.
- **NotFound (`src/app/components/not-found`)** : Affiche une page 404 simple lorsqu'une URL inconnue est saisie, avec un lien de retour vers le catalogue.

## Fonctionnalités réalisées

- Affichage d'un catalogue de 7 événements répartis sur 4 catégories, incluant des activités gratuites.
- Filtrage dynamique par catégorie (`Tous`, `Atelier`, `Conférence`, `Sport`, `Rencontre`, `Compétition`) via un Signal et affichage du message « Aucun événement disponible » avec `@empty`.
- Gestion centralisée de l'état dans `EventService` avec Signals (`_events`, `_favorites`, `asReadonly()`, `computed()`) et mise à jour en temps réel des compteurs (total, favoris, gratuits).
- Création d'événements via un formulaire réactif validé (`/events/add`) avec aperçu JSON et statut en direct grâce à `toSignal()`.
- Suppression d'événements avec confirmation utilisateur et nettoyage automatique des favoris associés.
- Navigation complète avec Angular Router (`/events`, `/events/add`, `/events/:id`, `/about` en `loadComponent()`, redirection par défaut et route `**`).
- Interface responsive adaptée aux écrans d'ordinateur et de téléphone.

## Captures d'écran

### Catalogue des événements
![Catalogue des événements](docs/screenshots/catalogue.png)

### Page de détail d'un événement
![Détail d'un événement](docs/screenshots/details.png)

### Page À propos (chargée en lazy loading)
![Page À propos](docs/screenshots/about.png)
