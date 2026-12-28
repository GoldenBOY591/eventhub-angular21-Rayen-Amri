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

- **Header (`src/app/components/header`)** : Affiche le titre de l'application et la barre de navigation vers les pages *Événements* et *À propos*, avec mise en avant du lien actif.
- **EventList (`src/app/components/event-list`)** : Gère la liste des événements, le filtre par catégorie et le compteur de favoris à l'aide de Signals, puis affiche les cartes correspondantes.
- **EventCard (`src/app/components/event-card`)** : Représente un événement sous forme de carte avec sa date, son tarif et sa catégorie formatés par des pipes, un bouton pour gérer les favoris et un lien vers sa fiche détaillée.
- **EventDetails (`src/app/components/event-details`)** : Récupère l'identifiant passé dans l'URL pour afficher toutes les informations d'un événement, ou un message d'erreur si l'identifiant n'existe pas.
- **About (`src/app/components/about`)** : Présente brièvement l'objectif de l'application ; ce composant est chargé en lazy loading lors du premier accès à `/about`.
- **NotFound (`src/app/components/not-found`)** : Affiche une page 404 simple lorsqu'une URL inconnue est saisie, avec un lien de retour vers le catalogue.

## Fonctionnalités réalisées

- Affichage d'un catalogue de 7 événements répartis sur 4 catégories, incluant des activités gratuites.
- Filtrage dynamique par catégorie (`Tous`, `Atelier`, `Conférence`, `Rencontre`, `Compétition`) via un Signal et affichage du message « Aucun événement disponible » avec `@empty`.
- Gestion des favoris par communication parent/enfant (`input()` et `output()`) et mise à jour du compteur en temps réel.
- Navigation complète avec Angular Router (`/events`, `/events/:id`, `/about` en `loadComponent()`, redirection par défaut et route `**`).
- Interface responsive adaptée aux écrans d'ordinateur et de téléphone.

## Captures d'écran

### Catalogue des événements
![Catalogue des événements](docs/screenshots/catalogue.png)

### Page de détail d'un événement
![Détail d'un événement](docs/screenshots/details.png)

### Page À propos (chargée en lazy loading)
![Page À propos](docs/screenshots/about.png)
