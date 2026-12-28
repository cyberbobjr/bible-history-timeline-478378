# Chronologie absolue de la Bible

Frise créée par AJ Koehler, publiée à l'origine sur time.graphics :
https://time.graphics/line/478378?view=vertical

Ce site en est une copie consultable, en français et en anglais.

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
- **Ajout à la copie** : traduction française du document d'AJ Koehler sur le site de Durupinar (`media/files/durupinar-fr/`)
- **Description complète et légende** de l'auteur (AJ Koehler)

## Lancer le site localement

```bash
npm start
```

Puis ouvrir dans votre navigateur : **http://127.0.0.1:4783**

## Structure du projet
- `index.html`, `app.js`, `styles.css` — Interface web (vue verticale par défaut fidèle à `?view=vertical`, vue Frise par peuple et par sujet, recherche plein texte, filtres par type, légende et groupe, index des références & PDF, légende, export JSON/CSV)
- `data/` — Données JSON brutes (`timeline_raw.json`) et normalisées (`timeline_normalized.json`, `media_manifest.json`)
- `media/` — Tous les fichiers téléchargés localement (`img/`, `files/`)
- `server.js` — Serveur HTTP Node.js autonome (zéro dépendance)
