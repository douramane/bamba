# BAMBA CLT — Site web

Site vitrine de **BAMBA CLT IMMO SARL** — Immobilier, BTP & Logistique (Conakry, Guinée).

> « La Guinée connectée en toute confiance »

## Aperçu

Site statique multi-pages, responsive, rapide et sans dépendance de build.

| Page | Fichier | Contenu |
|------|---------|---------|
| Accueil | `index.html` | Hero, pôles d'activité, services, chiffres, croissance, témoignages, CTA |
| Services | `services.html` | Détail BTP / Immobilier & Logistique, flotte, infrastructure |
| À propos | `a-propos.html` | Vision, valeurs, marché, stratégie |
| Contact | `contact.html` | Coordonnées + formulaire de devis, WhatsApp |

## Structure

```
.
├── index.html
├── services.html
├── a-propos.html
├── contact.html
├── README.md
└── assets/
    ├── css/style.css     # Design system (palette bleu marine + or)
    ├── js/main.js        # Nav, animations au scroll, compteurs, graphique, formulaire
    └── img/logo.png      # Logo BAMBA CLT
```

## Lancer en local

Aucun outil requis. Ouvrez `index.html` dans un navigateur, ou servez le dossier :

```bash
python3 -m http.server 8000
# puis http://localhost:8000
```

## Photos

Le site est **photo-led** : hero, pôles, galerie de réalisations et pages
Services/À propos utilisent de vraies photographies (contexte BTP & logistique).

- Les photos sont **auto-hébergées** dans le dépôt (`assets/img/photos/*.png`),
  elles s'affichent donc partout, y compris hors-ligne. Le chargeur tente
  d'abord le fichier local puis bascule sur le **CDN** en secours.
- Pour re-télécharger les photos depuis le CDN (si besoin) :

  ```bash
  bash download-assets.sh
  ```

  Les images atterrissent dans `assets/img/photos/` ; committez-les.
- Pour remplacer une photo par la vôtre, déposez simplement un fichier PNG du
  même nom dans `assets/img/photos/` (ex. `hero.png`, `logistique.png`).

Noms utilisés : `hero`, `construction`, `logistique`, `frigo`, `entrepot`,
`projet-immeuble`, `projet-terrassement`, `projet-materiaux`, `equipe`.

## Hero immersif « walk-in »

La page d'accueil s'ouvre sur un **vrai film cinématique défilé au scroll**
(travelling continu décodé image par image) qui raconte les **4 étapes d'un
chantier**, du terrain à la remise des clés :

1. **Début** — terrassement / VRD
2. **Brique** — gros œuvre, maçonnerie
3. **Finition** — bâtiment en finitions
4. **Livré** — ouvrage moderne livré clé en main + appel à l'action

Le scroll pilote l'avancement du film (travelling + zoom), avec fondus enchaînés,
textes par étape, compteur (01/04), rail et barre de progression. Le reste de la
page défile ensuite normalement.

- Construit à partir du skill open-source **walk-in** (MotionSites, MIT) :
  `.wi-stage` (poster + `<canvas>`) dans `index.html`, styles `.wi-*` dans
  `style.css`, moteur dans `main.js`.
- **Technique** : le film est décodé en **80 images** (`assets/video/frames/`)
  dessinées sur un `<canvas>` — deux images fondues selon la position exacte du
  scroll. Aucune dépendance, fonctionne dans tous les navigateurs ; un poster
  (`assets/video/chantier-poster.jpg`) s'affiche le temps du chargement.
- **Régénérer le film** : éditez les 4 images sources (photos de chantier du
  site + images fournies par le client) puis lancez&nbsp;:

  ```bash
  bash build-hero-film.sh     # nécessite ffmpeg
  ```

  (sources et réglages en tête du script ; si le nombre d'images change,
  ajustez `FRAMES` dans `main.js`).
- **Accessibilité** : avec `prefers-reduced-motion`, le hero devient une scène
  fixe (poster, pas de défilement long, pas d'animation).
- **Évolution possible** : remplacer le film par de vraies prises de vue d'un
  chantier, ou par des clips générés (IA) — voir
  `.claude/skills/walk-in/references/media.md`.

## Personnalisation

- **Couleurs & typographie** : variables CSS en haut de `assets/css/style.css` (`:root`).
- **Coordonnées** : téléphones, email et adresse dans le `<footer>` et sur `contact.html`.
- **Formulaire de devis** : envoi géré côté front (démo). Pour recevoir les demandes par email,
  connecter le `<form id="devis-form">` à un service (Formspree, Netlify Forms, ou un backend).

## Design

- Palette : bleu marine profond `#0b2138` + or/bronze `#c79a54` (issue du logo).
- Polices : Sora (titres) & Inter (texte) via Google Fonts.
- Accessibilité : contrastes soignés, `prefers-reduced-motion` respecté, navigation clavier.

---

Développé pour BAMBA CLT IMMO SARL.
