# FloraDesk

## À propos du projet

**FloraDesk** est un tableau de bord web de gestion d’inventaire destiné aux pépinières et espaces horticoles. Développé avec HTML5, Tailwind CSS et JavaScript Vanilla (Modules ES), il permet de centraliser le catalogue des plantes, de suivre les indicateurs clés du stock en temps réel, de rechercher et trier les références facilement, et de consulter les conditions météorologiques d’une ville pour anticiper l’entretien des plantes.

---

## Fonctionnalités

- **Indicateurs clés (KPI)**
  - Nombre de références de plantes en stock (`quantity > 0`).
  - Quantité totale du stock disponible.
  - Valeur globale du stock calculée en `DH`.
- **Gestion du catalogue des plantes (CRUD)**
  - Chargement initial des données depuis `data/plants.json` avec stockage dans le `localStorage` du navigateur.
  - Affichage des plantes sous forme de cartes : image, nom commun, nom scientifique, catégorie, exposition, arrosage, prix et badge de quantité coloré (vert si `>= 5`, rouge si `< 5`).
  - **Ajout** et **modification** d’une plante via une fenêtre modale avec validation des champs côté client.
  - **Suppression** d’une plante avec confirmation via SweetAlert.
- **Recherche, filtrage et tri**
  - Recherche par nom commun ou nom scientifique.
  - Filtrage dynamique par catégorie.
  - Tri par nom (`A–Z` / `Z–A`), par prix (croissant / décroissant) ou par stock (croissant / décroissant).
- **Module Météo en direct**
  - Recherche d’une ville via les API **Open-Meteo (Geocoding & Forecast)** pour afficher la température (`°C`), le vent (`km/h`), les précipitations (`mm`) et des conseils météo adaptés.

---

## Technologies utilisées

- **Structure & Style :** HTML5, [Tailwind CSS](https://tailwindcss.com/) (CDN), [Font Awesome](https://fontawesome.com/)
- **Logique :** JavaScript Vanilla (ES6+ Modules)
- **Bibliothèques & API :**
  - [Axios](https://axios-http.com/) pour les requêtes HTTP
  - [SweetAlert](https://sweetalert.js.org/) pour les boîtes de dialogue de confirmation
  - [Open-Meteo API](https://open-meteo.com/) pour la géolocalisation et les prévisions météo
- **Stockage :** Fichier JSON initial (`data/plants.json`) + `localStorage` du navigateur

---

## Structure du projet

```text
FloraDesk/
├── index.html             # Structure principale du tableau de bord et modale
├── logo.jpg               # Logo de l’application
├── README.md              # Documentation du projet
├── data/
│   └── plants.json        # Jeu de données initial des plantes
└── js/
    ├── main.js            # Point d’entrée, chargement des dos nnéeet événements
    ├── afficherPlants.js  # Affichage dynamique des cartes de plantes
    ├── ajouterPlant.js    # Ajout d’une plante et validation du formulaire
    ├── modification.js    # Modification d’une plante existante
    ├── supprimerPlant.js  # Suppression avec confirmation SweetAlert
    ├── rechrcher.js       # Recherche, filtrage par catégorie et tri
    ├── kpis.js            # Calcul et mise à jour des KPI
    └── meteo.js           # Récupération des données météo via Open-Meteo
```

---

## Lancement en local

Comme le projet utilise les Modules ES (`type="module"`) et `fetch('./data/plants.json')`, il doit être exécuté via un serveur local plutôt qu’ouvert directement en `file://`.

1. **Cloner le dépôt**
   ```bash
   git clone https://github.com/ahmedeladraoui/FloraDesk.git
   cd FloraDesk
   ```
  Démo en ligne : https://ahmedeladraoui.github.io/FloraDesk/
  Dépôt GitHub : https://github.com/ahmedeladraoui/FloraDesk.git

2. **Lancer avec VS Code Live Server**
   - Ouvrir le dossier `FloraDesk` dans **Visual Studio Code**.
   - Installer l’extension **Live Server** (si ce n’est pas déjà fait).
   - Faire un clic droit sur `index.html` puis cliquer sur **Open with Live Server** (ou cliquer sur **Go Live** en bas à droite).

3. Le projet s’ouvrira automatiquement dans votre navigateur (ex. `http://127.0.0.1:5500`).

---

## Remarque

- Les données modifiées ou supprimées sont enregistrées dans le `localStorage` du navigateur. Pour réinitialiser l’inventaire avec le catalogue par défaut (`data/plants.json`), supprimez la clé `plants` dans les outils de développement du navigateur (`Application > Local Storage`).
