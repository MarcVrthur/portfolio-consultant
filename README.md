# Portfolio Consultant — Audit, Expertise Comptable & Business Development

Site portfolio professionnel pour consultant indépendant en audit financier, expertise comptable et business development. Cible : PME, groupes et institutions en Afrique de l'Ouest et à l'international.

## 🚀 Démarrer le projet

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Ouvrir http://localhost:3000
```

## 📦 Stack technique

| Technologie | Usage |
|---|---|
| **Next.js 16** (App Router) | Framework React |
| **TypeScript** | Typage statique |
| **Tailwind CSS v4** | Utility-first CSS |
| **shadcn/ui** | Composants UI accessibles |
| **lucide-react** | Icônes |
| **Framer Motion** | Animations subtiles |
| **React Hook Form + Zod** | Formulaires et validation |
| **next-mdx-remote** | Rendu MDX pour le blog |
| **gray-matter** | Parsing frontmatter des articles |

## 📁 Structure du projet

```
src/
├── app/                  # Routes Next.js (App Router)
│   ├── (marketing)/      # Pages marketing (Header + Footer partagés)
│   ├── blog/             # Pages blog
│   ├── api/              # API Routes (contact, newsletter)
│   ├── sitemap.ts        # Génération dynamique du sitemap
│   └── robots.ts         # Génération dynamique du robots.txt
├── components/
│   ├── ui/               # Composants shadcn/ui
│   ├── layout/           # Header, Footer, Navigation
│   ├── sections/         # Sections de l'accueil (Hero, Services, etc.)
│   ├── blog/             # Composants blog
│   ├── service/          # Composants services
│   ├── realisation/      # Composants réalisations
│   └── shared/           # Composants partagés
├── content/
│   └── blog/             # Articles MDX du blog
├── lib/                  # Utilitaires, validation, constants
├── hooks/                # Hooks React personnalisés
├── types/                # Types TypeScript
└── styles/               # Styles globaux (CSS variables, typography)
```

## ✍️ Ajouter un article de blog

1. Créez un fichier `.mdx` dans `src/content/blog/`.
2. Ajoutez le frontmatter en en-tête :

```mdx
---
title: "Titre de l'article"
description: "Description pour le SEO et les aperçus."
date: "2026-07-04"
author: "Jean-Marc Kouassi"
category: "Audit"
tags: ["audit", "PME", "OHADA"]
featured: true
---

Contenu de l'article en Markdown...
```

3. Les catégories disponibles : `Audit`, `Expertise Comptable`, `Business Development`, `Fiscalité`, `Actualité Économique`, `Conseil Stratégique`.

## 🎨 Personnaliser l'identité visuelle

### Couleurs

Les couleurs sont définies dans `src/app/globals.css`. Les variables CSS principales :

| Variable | Rôle |
|---|---|
| `--primary` | Couleur principale (bleu marine `#0A1F44`) |
| `--accent` | Accent doré (`#C9A855`) |
| `--background` | Fond de page |
| `--foreground` | Texte principal |

Pour changer la palette, modifiez les variables dans le bloc `:root` de `globals.css`.

### Typographie

Deux polices sont chargées via `next/font` dans `src/app/layout.tsx` :

- **IBM Plex Sans** (titres) — variable CSS `--font-ibm-plex-sans`
- **Inter** (corps de texte) — variable CSS `--font-inter`

Pour passer à l'option serif (Playfair Display), modifiez les imports dans `layout.tsx` et ajustez les variables dans `globals.css`.

### Contenu

Toutes les données personnelles sont centralisées dans `src/lib/constants.ts` :

- `CONSULTANT_INFO` : nom, email, téléphone, localisation
- `SERVICES` : liste des services proposés
- `CASE_STUDIES` : études de cas / réalisations
- `TESTIMONIALS` : témoignages clients
- `TRUST_LOGOS` : logos partenaires

Recherchez les commentaires `{/* TODO: remplacer par ... */}` dans le code pour identifier tous les contenus à personnaliser.

## 📧 Configurer l'envoi d'emails

1. Copiez `.env.example` en `.env.local` :
   ```bash
   cp .env.example .env.local
   ```

2. **Option A — Resend (recommandé)** :
   - Créez un compte sur [resend.com](https://resend.com)
   - Récupérez votre clé API
   - Ajoutez dans `.env.local` : `RESEND_API_KEY=re_xxxx`
   - Décommentez et adaptez le code dans `src/lib/email.ts`

3. **Option B — SMTP (Nodemailer)** :
   - Renseignez les variables `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`
   - Adaptez le code dans `src/lib/email.ts`

4. En développement, les emails sont loggés dans la console (aucun envoi réel).

## 📰 Newsletter

Pour activer la newsletter :

1. Créez un compte [Brevo](https://brevo.com) (gratuit jusqu'à 300 emails/jour)
2. Récupérez votre clé API et l'ID de liste
3. Renseignez `BREVO_API_KEY` et `NEWSLETTER_LIST_ID` dans `.env.local`
4. Adaptez le code dans `src/lib/email.ts`

## 🔍 SEO

- Métadonnées dynamiques par page via l'API `Metadata` de Next.js
- Données structurées JSON-LD : `Person`, `ProfessionalService`, `Article`
- Sitemap XML généré automatiquement (`/sitemap.xml`)
- Robots.txt généré automatiquement (`/robots.txt`)
- Open Graph et Twitter Cards configurés

## 🌍 Internationalisation (i18n)

Le projet est structuré pour supporter le français (actif) et l'anglais. Pour activer l'anglais :

1. Installez `next-intl` : `npm install next-intl`
2. Créez les fichiers de traduction dans `src/messages/`
3. Configurez le middleware de détection de langue

Actuellement, tous les textes sont en français. Les contenus à traduire sont dans :
- `src/lib/constants.ts` (données structurées)
- Chaque composant (textes statiques)

## 🚢 Déploiement sur Vercel

```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel

# Déploiement en production
vercel --prod
```

Ajoutez les variables d'environnement dans les paramètres du projet Vercel.

## 📋 Checklist du consultant

Avant la mise en ligne :

- [ ] Remplacer `CONSULTANT_INFO` dans `src/lib/constants.ts`
- [ ] Ajouter les vrais logos partenaires dans `public/images/clients/`
- [ ] Remplacer la photo dans `public/images/`
- [ ] Ajouter le vrai CV PDF dans `public/`
- [ ] Remplacer les études de cas (`CASE_STUDIES`)
- [ ] Remplacer les témoignages (`TESTIMONIALS`)
- [ ] Vérifier et adapter le parcours dans `src/components/sections/timeline.tsx`
- [ ] Configurer l'envoi d'emails (`.env.local`)
- [ ] Mettre à jour les mentions légales
- [ ] Renseigner `NEXT_PUBLIC_SITE_URL` dans `.env.local`
- [ ] Vérifier les liens des réseaux sociaux (`SOCIAL_LINKS`)
- [ ] Créer et ajouter l'image Open Graph (`public/opengraph-image.png`, 1200×630)
- [ ] Relire l'ensemble des contenus
- [ ] Lancer `npm run build` et corriger les éventuelles erreurs

## 🗺️ Roadmap UX — V1.1 ✅ (implémentée)

### Homepage
- [x] **Fusionner WhyChooseUs + Stats** — section compacte avec chiffres clés et arguments différentiants
- [x] **Déplacer la Timeline** vers la page À propos
- [x] **Indicateur de progression** — barre gold fine sous le header (ReadingProgress)
- [x] **Exit-intent** — lightbox newsletter déclenchée au mouseleave (desktop), avec sessionStorage

### Blog
- [x] **Barre de recherche** — filtrage temps réel par titre, description, tags, catégorie
- [x] **Pagination numérotée** — 6 articles par page, navigation avec ellipses
- [x] **Breadcrumb** sur la liste des articles (Accueil > Blog)

### Services
- [x] **Fiches visuelles** — icône Lucide, checklist points clés, cas d'usage concret (encadré or)
- [x] **CTA contextuel** — "Besoin de ce service ? Échanger sur votre projet" après chaque méthodologie

### Accessibilité
- [x] **prefers-reduced-motion** — hook `useReducedMotion`, AnimatedSection désactivé si préférence activée
- [x] **Indicateur actif** — soulignement gold + `font-semibold` (double codage)
- [x] **Focus post-navigation mobile** — retour focus sur le bouton hamburger après fermeture du Sheet

### Formulaire
- [x] **Compteur de caractères** — "x/5000" sous le champ message
- [x] **Autocomplete** — `given-name`, `family-name`, `email`, `tel`, `organization`

### Performance
- [x] **Lazy loading** — TestimonialCarousel + LatestArticles chargées via `next/dynamic`
- [x] **Skeleton loaders** — placeholders animés pendant le chargement différé

## 📄 Licence

Projet privé — Tous droits réservés.
