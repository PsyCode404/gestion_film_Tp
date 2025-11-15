# Gestion Film - Application de Gestion de Films

Une application Angular moderne pour gérer une collection de films avec des opérations CRUD complètes.

## Fonctionnalités

- ✅ **Lister les films** - Affichage de tous les films avec leurs détails
- ✅ **Ajouter un film** - Formulaire complet avec validation
- ✅ **Modifier un film** - Édition des informations existantes
- ✅ **Supprimer un film** - Suppression avec confirmation
- ✅ **Interface responsive** - Design adaptatif avec Bootstrap 5
- ✅ **Navigation intuitive** - Menu de navigation avec dropdown

## Technologies Utilisées

- **Frontend**: Angular 17 (Standalone Components)
- **Backend**: JSON Server (API REST simulée)
- **Styling**: Bootstrap 5
- **Formulaires**: Angular Reactive Forms
- **Routing**: Angular Router
- **HTTP Client**: Angular HttpClient

## Structure du Projet

```
src/
├── app/
│   ├── components/
│   │   ├── film-list/          # Liste des films
│   │   ├── add-film/           # Ajout de film
│   │   └── edit-film/          # Modification de film
│   ├── models/
│   │   └── film.model.ts       # Interface Film
│   ├── services/
│   │   └── film.service.ts     # Service CRUD
│   ├── app.component.*         # Composant principal avec navigation
│   ├── app.config.ts           # Configuration de l'application
│   └── app.routes.ts           # Configuration des routes
├── styles.css                  # Styles globaux
└── index.html                  # Page principale
```

## Installation et Démarrage

### Prérequis
- Node.js (version 18 ou supérieure)
- npm

### Installation des dépendances
```bash
npm install
```

### Démarrage du serveur de développement
```bash
# Démarrer le JSON Server (port 3000)
npm run json-server

# Dans un autre terminal, démarrer Angular (port 4200)
npm start

# Ou démarrer les deux en même temps
npm run dev
```

### Accès à l'application
- **Application Angular**: http://localhost:4200
- **API JSON Server**: http://localhost:3000
- **Films API**: http://localhost:3000/films

## Modèle de Données

```typescript
interface Film {
  id?: number;
  titre: string;
  realisateur: string;
  annee: number;
  genre: string;
  duree: number;
  description: string;
  note?: number;
}
```

## Routes de l'Application

- `/` - Redirection vers `/films`
- `/films` - Liste des films
- `/add-Films` - Ajouter un nouveau film
- `/edit-film/:id` - Modifier un film existant

## API Endpoints

- `GET /films` - Récupérer tous les films
- `GET /films/:id` - Récupérer un film par ID
- `POST /films` - Créer un nouveau film
- `PUT /films/:id` - Mettre à jour un film
- `DELETE /films/:id` - Supprimer un film

## Fonctionnalités Détaillées

### Navigation
- Menu Bootstrap avec dropdown pour les actions sur les films
- Liens vers les différentes pages
- Menu utilisateur (Login/Logout/Profile)

### Liste des Films
- Affichage en cartes responsives
- Informations complètes de chaque film
- Boutons d'action (Modifier/Supprimer)
- Confirmation avant suppression

### Formulaires
- Validation en temps réel
- Messages d'erreur personnalisés
- Champs obligatoires marqués
- Sélection de genre prédéfinie

### Validation des Données
- Titre: minimum 2 caractères
- Réalisateur: minimum 2 caractères
- Année: entre 1900 et année courante
- Genre: sélection obligatoire
- Durée: nombre positif
- Description: minimum 10 caractères
- Note: optionnelle, entre 0 et 10

## Scripts Disponibles

- `npm start` - Démarrer le serveur de développement Angular
- `npm run build` - Construire l'application pour la production
- `npm run json-server` - Démarrer le serveur JSON
- `npm run dev` - Démarrer Angular et JSON Server simultanément
- `npm test` - Exécuter les tests unitaires

## Développement

### Ajouter de Nouvelles Fonctionnalités
1. Créer les composants dans `src/app/components/`
2. Ajouter les routes dans `app.routes.ts`
3. Mettre à jour le service si nécessaire
4. Ajouter les liens de navigation

### Personnalisation du Style
- Modifier `src/styles.css` pour les styles globaux
- Utiliser les classes Bootstrap pour le responsive design
- Personnaliser les couleurs dans les fichiers CSS des composants

## Production

Pour déployer l'application:

```bash
npm run build
```

Les fichiers de production seront générés dans le dossier `dist/`.

## Support

Pour toute question ou problème, veuillez consulter la documentation Angular officielle ou créer une issue dans le repository du projet.
