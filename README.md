# 🎨 Portfolio Professionnel — HTML / CSS / JavaScript

> Portfolio personnel moderne, responsive et entièrement personnalisable,
> conçu avec **HTML, CSS et JavaScript natifs** — aucune bibliothèque externe,
> aucun build, aucun framework. Il suffit d'ouvrir `index.html` dans un navigateur.

https://dho-dev.github.io/Fanantenana-portfolio/
---

## ✨ Fonctionnalités

- 📱 **Design responsive** : mobile, tablette et desktop (breakpoints 1024 / 768 / 480 px)
- 🌙 **Thème sombre / clair** avec sauvegarde automatique (`localStorage`)
- 🍔 **Menu mobile animé** (bouton burger)
- 🎬 **Animations d'apparition** au défilement (`IntersectionObserver`)
- 🔢 **Compteurs animés** (statistiques) et **barres de compétences animées**
- 🔍 **Filtres de projets** fonctionnels (Tous / Sites web / Applications / UI-UX)
- 📝 **Formulaire de contact validé** en JavaScript (messages d'erreur en temps réel)
- 🧭 **Navigation intelligente** : lien actif selon la section visible
- ⬆️ **Bouton « retour en haut »** + en-tête avec ombre au défilement
- ♿ **Accessibilité** : HTML sémantique, `aria-label`, respect de `prefers-reduced-motion`
- ⚡ **Ultra-rapide** : zéro ressource externe, chargement quasi instantané

## 🛠️ Technologies utilisées

| Technologie | Usage |
|---|---|
| **HTML5** | Structure sémantique de la page |
| **CSS3** | Design, variables, Flexbox, Grid, animations, responsive |
| **JavaScript (ES6+)** | Interactions, animations, validation, thème |

## 📁 Structure du projet

```
portfolio-professionnel/
├── index.html          ← Structure de la page (contenu à modifier)
├── css/
│   └── style.css       ← Tout le design (couleurs, mise en page, responsive)
├── js/
│   └── script.js       ← Interactions (menu, thème, animations, formulaire)
├── assets/             ← Vos fichiers personnels
│   ├── LISEZ-MOI.txt   ← Instructions pour vos fichiers
│   └── cv.pdf          ← (à ajouter) votre CV
├── docs/
│   └── Guide-conception-portfolio.pdf   ← Guide de conception de A à Z
└── README.md           ← Ce fichier
```

## 🚀 Voir le portfolio

**Option 1 — Double-clic** sur `index.html` : le site s'ouvre dans votre navigateur.

**Option 2 — Serveur local** (recommandé pour tester dans de bonnes conditions) :

```bash
# Python (déjà installé sur la plupart des machines)
python -m http.server 8000
# puis ouvrez http://localhost:8000
```

## ✏️ Personnaliser le portfolio

Cherchez dans `index.html` les commentaires `<!-- MODIFIEZ ICI -->` :

| Élément | Où le modifier |
|---|---|
| Nom, métier, présentation | `index.html` → sections Accueil et À propos |
| Initiales de l'avatar | `index.html` → `<div class="avatar">AM</div>` |
| Réseaux sociaux | `index.html` → liens GitHub, LinkedIn, X, email |
| Statistiques | `index.html` → attribut `data-count` |
| Compétences | `index.html` → attribut `data-level` (pourcentage) |
| Projets | `index.html` → cartes `.project-card` |
| Parcours | `index.html` → éléments `.timeline-item` |
| Témoignages | `index.html` → éléments `.testimonial-card` |
| Coordonnées de contact | `index.html` → section Contact + `.about-infos` |
| CV | Placez votre fichier dans `assets/` sous le nom `cv.pdf` |
| Couleurs | `css/style.css` → variables dans `:root` |
| Police | `css/style.css` → variable `--font` |

> 💡 **Astuce photo** : pour utiliser une vraie photo, placez-la dans `assets/`,
> remplacez le bloc avatar par
> `<img src="assets/photo.jpg" alt="Photo de profil">`
> et ajustez le CSS (voir `assets/LISEZ-MOI.txt`).

## 📤 Mettre en ligne gratuitement

1. **Netlify Drop** — glissez-déposez le dossier sur https://app.netlify.com/drop
2. **GitHub Pages** — poussez le dossier dans un dépôt, puis activez *Pages* dans les réglages
3. **Vercel** — importez le dossier via https://vercel.com

> Pour recevoir les messages du formulaire de contact, branchez-le à
> [Formspree](https://formspree.io) ou [Netlify Forms](https://www.netlify.com/products/forms/)
> (voir le guide PDF, chapitre 11).

## 📖 Apprendre à le refaire

Le fichier **`docs/Guide-conception-portfolio.pdf`** explique la conception
de ce portfolio **étape par étape, de A à Z** : planification, HTML, CSS,
JavaScript, personnalisation, tests et mise en ligne — avec le code commenté.

## 📄 Licence

Projet libre d'utilisation pour un usage personnel et professionnel.
Vous pouvez le modifier, le republier et l'adapter à vos besoins.

---

*Conçu et développé avec HTML, CSS & JavaScript — aucun framework, que du code natif.*
