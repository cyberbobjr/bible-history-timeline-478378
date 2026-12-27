# Absolute Chronology Bible History Timeline (Archive locale complète)

Reproduction locale complète et hors-ligne de la page :
https://time.graphics/line/478378?view=vertical

## Contenu extrait (100 % intégral)
- **1 842 éléments chronologiques** :
  - **554** événements (`EntityEvent`)
  - **1 209** périodes (`EntityPeriod`)
  - **79** groupes et sous-groupes (`EntityGroup`)
- **869 notes, descriptions et références** conservées mot pour mot
- **48 liens web externes** extraits et rendus cliquables + indexés
- **367 médias et fichiers joints téléchargés localement** (~161,8 Mo, 0 échec) :
  - **228** images (`media/img/`)
  - **139** pièces jointes PDF et images (`media/files/`)
  - **3** avatars des commentaires (`media/avatars/`)
- **6 commentaires** (5 fils + 1 réponse) avec auteurs, dates et avatars
- **Description complète et légende** de l'auteur (AJ Koehler)

## Lancer le site localement

```bash
npm start
```

Puis ouvrir dans votre navigateur : **http://127.0.0.1:4783**

## Structure du projet
- `public/` — Interface web (vue verticale par défaut fidèle à `?view=vertical`, vue frise horizontale interactive, recherche plein texte, filtres par type/catégorie/groupe, index des références & PDF, légende, commentaires, export JSON/CSV)
- `data/` — Données JSON brutes (`timeline_raw.json`, `comments_raw.json`) et normalisées (`timeline_normalized.json`, `media_manifest.json`)
- `media/` — Tous les fichiers téléchargés localement (`img/`, `files/`, `avatars/`)
- `server.js` — Serveur HTTP Node.js autonome (zéro dépendance)
