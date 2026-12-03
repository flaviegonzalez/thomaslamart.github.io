# Portfolio Exécutif — Thomas Lamart

Architecture modulaire et évolutive conçue pour un déploiement immédiat (hébergement statique, Vercel, Netlify, GitHub Pages, OVH) et une maintenance propre.

## Structure du projet

```text
thomas-lamart-portfolio/
├── index.html                  # Structure sémantique HTML5 (point d'entrée unique)
├── README.md                   # Documentation d'architecture & guide d'évolution
└── src/
    ├── css/
    │   └── main.css            # Design System, variables CSS, animations & modale
    ├── data/
    │   └── portfolio.data.js   # Source de vérité unique (FR / EN) : KPIs, études de cas, stack, parcours
    ├── js/
    │   ├── tailwind.config.js  # Tokens couleurs & typographies Tailwind
    │   ├── i18n.js             # Gestionnaire bilingue FR | EN avec persistance localStorage
    │   ├── renderers.js        # Rendu dynamique des sections depuis portfolio.data.js
    │   ├── modal.js            # Contrôleur accessible de la modale d'études de cas
    │   ├── utils.js            # Presse-papiers, notifications toast, scroll reveal
    │   └── app.js              # Orchestrateur principal (ES Module)
    └── assets/
        ├── docs/               # Déposer ici votre fichier CV-Thomas-Lamart.pdf
        └── img/                # Photo de profil portrait.jpeg
```

## Comment faire évoluer le site facilement

1. **Ajouter ou modifier une étude de cas / expérience / compétence :**
   Ouvrez `src/data/portfolio.data.js` et ajoutez un objet dans `CASE_STUDIES.fr` et `CASE_STUDIES.en`. L'interface et la modale se mettront à jour automatiquement.
2. **Ajouter votre CV PDF :**
   Placez votre fichier sous `src/assets/docs/CV-Thomas-Lamart.pdf`. Le bouton *« Télécharger CV (PDF) »* le détectera automatiquement.
3. **Modifier votre photo portrait :**
   Remplacez `src/assets/img/portrait.jpeg` par votre photo. Elle est affichée dans la section d’accueil.
4. **Lancer en local (ES Modules) :**
   Les modules ES (`type="module"`) nécessitent un serveur HTTP local (`npx serve .`, Live Server sur VS Code, ou `python3 -m http.server 8080`).
