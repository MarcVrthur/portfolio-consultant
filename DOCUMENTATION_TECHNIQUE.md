# Documentation technique — Portfolio Consultant

> **Projet** : Site portfolio pour consultant indépendant en audit financier, expertise comptable et business development  
> **Cible** : PME, groupes et institutions en Afrique de l'Ouest et à l'international  
> **Version** : 1.1  
> **Date** : Juillet 2026

---

## Table des matières

1. [Vue d'ensemble](#1-vue-densemble)
2. [Stack technique](#2-stack-technique)
3. [Architecture du projet](#3-architecture-du-projet)
4. [Système de design](#4-système-de-design)
5. [Routage et pages](#5-routage-et-pages)
6. [Composants](#6-composants)
7. [Flux de données](#7-flux-de-données)
8. [API Routes](#8-api-routes)
9. [SEO et métadonnées](#9-seo-et-métadonnées)
10. [Performances](#10-performances)
11. [Accessibilité](#11-accessibilité)
12. [Sécurité](#12-sécurité)
13. [Déploiement](#13-déploiement)

---

## 1. Vue d'ensemble

Application web monopage (SPA avec SSR) construite avec Next.js 16 (App Router). Le site présente les services d'un consultant senior en audit financier et expertise comptable basé à Abidjan, Côte d'Ivoire. Il combine des pages marketing statiques, un blog alimenté par MDX, et des formulaires de contact/newsletter avec validation Zod.

**URL cible** : `https://www.jeanmarckouassi.com` (à configurer via `NEXT_PUBLIC_SITE_URL`)

---

## 2. Stack technique

| Catégorie | Technologie | Version | Usage |
|---|---|---|---|
| **Framework** | Next.js (App Router) | 16.2.10 | SSR, SSG, API Routes, génération OG |
| **Langage** | TypeScript | 5.x | Typage strict sur l'ensemble du projet |
| **CSS** | Tailwind CSS | 4.x | Utility-first, `@theme` pour les design tokens |
| **Composants UI** | shadcn/ui (base-nova) | 4.13 | Boutons, inputs, badges, select, sheet, separator, skeleton |
| **Composants headless** | @base-ui/react | 1.6 | Primitive Button utilisée par shadcn/ui |
| **Icônes** | lucide-react | 1.23 | 6 icônes de service + icônes UI (check, alert, etc.) |
| **Animations** | framer-motion | 12.42 | AnimatedSection, toast, hero, compteurs, stagger |
| **Formulaires** | react-hook-form + zod | 7.80 / 4.4 | Gestion d'état + validation côté client et serveur |
| **Blog** | next-mdx-remote + gray-matter | 6.0 / 4.0 | Rendu MDX server-side, parsing frontmatter |
| **Temps de lecture** | reading-time | 1.5 | Estimation automatique du temps de lecture |
| **Utilitaires** | clsx + tailwind-merge + cva | — | `cn()`, variants de composants |
| **Polices** | next/font/google | — | IBM Plex Sans (titres) + Inter (corps) |
| **Polices mono** | IBM Plex Mono | — | Réservé (non activé dans le layout actuel) |

### Dépendances de développement

| Outil | Usage |
|---|---|
| `eslint` + `eslint-config-next` | Linting |
| `@tailwindcss/postcss` | Compilation Tailwind v4 |
| `@types/react`, `@types/node` | Typage TypeScript |

---

## 3. Architecture du projet

### 3.1 Arborescence

```
src/
├── app/                          # Routes Next.js (App Router)
│   ├── layout.tsx                # Layout racine : polices, métadonnées globales, skip-to-content
│   ├── globals.css               # Design tokens, typographie, prose, scrollbar
│   ├── opengraph-image.tsx       # OG image globale (edge runtime → 1200×630)
│   ├── not-found.tsx             # Page 404 personnalisée
│   ├── sitemap.ts                # Sitemap XML dynamique
│   ├── robots.ts                 # Robots.txt dynamique
│   ├── (marketing)/              # Route group : pages avec Header + Footer partagés
│   │   ├── layout.tsx            # Header, Footer, ReadingProgress, StickyCTA, ExitIntent
│   │   ├── page.tsx              # Accueil (Hero → Trust → Services → Stats → Témoignages → Blog → CTA)
│   │   ├── a-propos/page.tsx     # Parcours, compétences, valeurs
│   │   ├── services/page.tsx     # Détail des 6 services avec ancres
│   │   ├── realisations/page.tsx # Études de cas (grille)
│   │   ├── contact/page.tsx      # Formulaire + coordonnées
│   │   ├── blog/
│   │   │   ├── page.tsx          # Liste avec recherche + pagination
│   │   │   ├── blog-list-client.tsx  # Composant client interactif
│   │   │   └── [slug]/
│   │   │       ├── page.tsx      # Article individuel
│   │   │       └── opengraph-image.tsx  # OG image par article (runtime nodejs)
│   │   ├── confidentialite/page.tsx
│   │   └── mentions-legales/page.tsx
│   └── api/
│       ├── contact/route.ts      # POST — validation Zod + envoi email
│       └── newsletter/route.ts   # POST — validation Zod + inscription
│
├── components/
│   ├── ui/                       # Composants shadcn/ui (badge, button, card, input, label,
│   │                             #   select, separator, sheet, skeleton, textarea, link-button)
│   ├── layout/                   # Header, Footer, MobileNav, NavLink, Breadcrumb,
│   │                             #   ReadingProgress, StickyCTA, ExitIntent
│   ├── sections/                 # Sections de page (Hero, TrustBanner, ExpertiseCards,
│   │                             #   WhyChooseUs, CTABanner, TestimonialCarousel,
│   │                             #   LatestArticles, ContactForm, Timeline, StatCard, etc.)
│   ├── blog/                     # ArticleCard, ArticleContent, ArticleList,
│   │                             #   CategoryFilter, Pagination, RelatedArticles, ShareButtons
│   ├── service/                  # ServiceDetail, ServiceMethodology, ServicesNav
│   ├── realisation/              # CaseStudyCard, CaseStudyGrid
│   └── shared/                   # Composants partagés (AnimatedSection, Container,
│                                 #   SectionHeading, NewsletterForm, JsonLd,
│                                 #   SkeletonCard, Toast)
│
├── content/
│   └── blog/                     # Articles MDX (3 articles de démonstration)
│
├── hooks/                        # Hooks React personnalisés
│   ├── use-count-up.ts           # Animation compteur (IntersectionObserver + rAF)
│   ├── use-media-query.ts        # Détection media query réactive
│   └── use-reduced-motion.ts     # Respecte prefers-reduced-motion
│
├── lib/                          # Logique métier et utilitaires
│   ├── blog.ts                   # Lecture MDX, parsing, filtrage, recherche
│   ├── constants.ts              # Données centralisées (nav, services, témoignages, etc.)
│   ├── email.ts                  # Service d'envoi (Resend/SMTP placeholder)
│   ├── metadata.ts               # Constructeur de métadonnées SEO par page
│   ├── structured-data.ts        # Générateurs JSON-LD (Person, Service, Article, ItemList)
│   ├── utils.ts                  # cn() : clsx + tailwind-merge
│   └── validations.ts            # Schémas Zod (contact, newsletter)
│
└── types/                        # Types TypeScript
    ├── index.ts                  # Barrel export
    ├── blog.ts                   # BlogPost, BlogPostMeta, BlogFrontmatter, BlogCategory
    ├── service.ts                # ServiceData, MethodologyStep
    ├── case-study.ts             # CaseStudy, Sector
    ├── testimonial.ts            # Testimonial
    └── navigation.ts            # NavItem, SocialLink
```

### 3.2 Route Groups

Le dossier `(marketing)` est un **Route Group** Next.js — il ne modifie pas l'URL mais permet de partager un layout commun (Header + Footer + ReadingProgress + StickyCTA + ExitIntent) entre toutes les pages marketing sans affecter le layout racine.

```
/                           → (marketing)/page.tsx
/a-propos                   → (marketing)/a-propos/page.tsx
/services                   → (marketing)/services/page.tsx
/realisations               → (marketing)/realisations/page.tsx
/contact                    → (marketing)/contact/page.tsx
/blog                       → (marketing)/blog/page.tsx
/blog/[slug]                → (marketing)/blog/[slug]/page.tsx
/confidentialite            → (marketing)/confidentialite/page.tsx
/mentions-legales           → (marketing)/mentions-legales/page.tsx
/api/contact                → api/contact/route.ts
/api/newsletter             → api/newsletter/route.ts
/opengraph-image            → opengraph-image.tsx (généré)
/blog/[slug]/opengraph-image → blog/[slug]/opengraph-image.tsx (généré)
/sitemap.xml                → sitemap.ts (généré)
/robots.txt                 → robots.ts (généré)
```

---

## 4. Système de design

### 4.1 Palette de couleurs

Le système est inspiré de l'identité visuelle des cabinets Big 4 (Deloitte, KPMG). Deux palettes principales cohabitent :

#### Bleu signature (brand) — usage principal

| Token | Valeur | Usage |
|---|---|---|
| `brand-900` | `#050810` | Fond le plus sombre |
| `brand-800` | `#0B1120` | Fond sections sombres, header CTA, footer |
| `brand-700` | `#111A30` | Cartes sur fond sombre |
| `brand-600` | `#1E2A3E` | Bordures, hover states |
| `brand-500` | `#2A3A54` | Bordures sur fond sombre |
| `brand-400` | `#3D5070` | Liens prose |
| `brand-300` | `#5A6E8E` | Éléments décoratifs |
| `brand-200` | `#8A9AB5` | Texte sur fond sombre |
| `brand-100` | `#D0D7E3` | Bordures subtiles |
| `brand-50` | `#F4F5F7` | Fond badge blog, arrière-plan icônes |

#### Vert signature — maximum 4 usages simultanés

| Token | Valeur | Usage |
|---|---|---|
| `signature-900` | `#0A2E22` | (réservé) |
| `signature-800` | `#0F3D2E` | Mot "développer" dans le Hero |
| `signature-700` | `#135239` | (réservé) |
| `signature-600` | `#186845` | Fond icônes sur dark bg |
| `signature-500` | `#1D7E52` | Barre décorative OG image |
| `signature-200` | `#C5E0D3` | Icônes sur fond sombre |
| `signature-100` | `#E2F0E9` | (réservé) |
| `signature-50` | `#F0F5F2` | (réservé) |

#### Palette neutre (gray) — fonds, bordures, texte secondaire

| Token | Usage |
|---|---|
| `gray-50` | Fond sections claires |
| `gray-100` | Fond TrustBanner, bordures subtiles |
| `gray-200` | Bordures cartes, séparateurs |
| `gray-300` | Texte footer, bordures |
| `gray-400` | Texte secondaire, placeholder |
| `gray-500–900` | Texte corps, titres secondaires |

### 4.2 Tokens de design (CSS custom properties)

Tous les tokens sont définis dans `src/app/globals.css` via le bloc `@theme inline` de Tailwind v4.

#### Ombres

| Token | Valeur | Usage typique |
|---|---|---|
| `--shadow-xs` | `0 1px 2px rgba(0,0,0,0.04)` | Éléments très subtils |
| `--shadow-sm` | `0 1px 3px rgba(…), 0 1px 2px rgba(…)` | Cartes au repos |
| `--shadow-md` | `0 4px 20px rgba(…), 0 2px 4px rgba(…)` | Toast, éléments flottants |
| `--shadow-lg` | `0 12px 24px rgba(…), 0 4px 8px rgba(…)` | Cartes au hover |
| `--shadow-xl` | `0 20px 40px rgba(…), 0 8px 16px rgba(…)` | Modales |
| `--shadow-behind` | `0 8px 30px rgba(…), 0 2px 8px rgba(…)` | Cadre photo hero |
| `--shadow-dark-sm` | `0 4px 12px rgba(0,0,0,0.20)` | Cartes sur fond sombre |
| `--shadow-dark-md` | `0 8px 20px rgba(0,0,0,0.15)` | Cartes sur fond sombre au hover |

#### Animations

| Token | Valeur | Équivalent Tailwind |
|---|---|---|
| `--duration-fast` | `150ms` | `duration-150` |
| `--duration-normal` | `300ms` | `duration-300` |
| `--duration-slow` | `500ms` | `duration-500` |
| `--ease-default` | `cubic-bezier(0.4, 0, 0.2, 1)` | `ease-out` (CSS standard) |
| `--ease-out` | `cubic-bezier(0, 0, 0.2, 1)` | `ease-out` (Framer Motion) |
| `--ease-in` | `cubic-bezier(0.4, 0, 1, 1)` | `ease-in` |
| `--ease-in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | `ease-in-out` |

#### Radius

Échelle proportionnelle basée sur `--radius: 0.25rem` (4px), du `--radius-sm` (2.4px) au `--radius-4xl` (10.4px). Les composants utilisent majoritairement `rounded-sm`.

#### Typographie

| Variable CSS | Police | Rôle |
|---|---|---|
| `--font-heading` | IBM Plex Sans (700, 600, 500, 400) | Titres h1–h6 |
| `--font-sans` | Inter (variable) | Corps de texte |
| `--font-mono` | IBM Plex Mono | Réservé (non chargé) |

Chargement via `next/font/google` avec `display: swap`.

Échelle typographique dans `@layer base` :

| Balise | Taille mobile | Taille desktop | Poids |
|---|---|---|---|
| `h1` | `2.25rem` | `3.75rem` (6xl) | `font-bold` |
| `h2` | `1.875rem` | `2.25rem` (4xl) | `font-bold` |
| `h3` | `1.5rem` | `1.875rem` (3xl) | `font-semibold` |
| `h4` | `1.25rem` | `1.5rem` (2xl) | `font-semibold` |
| `p` | base | base | `text-gray-700` |

### 4.3 Composants shadcn/ui

Le projet utilise le style **base-nova** avec `baseColor: neutral` et `cssVariables: true`. Les composants sont instanciés dans `src/components/ui/` :

| Composant | Primitif sous-jacent | Variantes |
|---|---|---|
| `Button` | `@base-ui/react/button` | default, outline, secondary, ghost, destructive, link |
| `Input` | Natif `<input>` | — |
| `Textarea` | Natif `<textarea>` | — |
| `Label` | Natif `<label>` | — |
| `Select` | `@base-ui/react/select` | — |
| `Badge` | Natif `<div>` | default, secondary, outline |
| `Card` | Natif `<div>` | — |
| `Sheet` | `@base-ui/react/dialog` | — |
| `Separator` | `@base-ui/react/separator` | — |
| `Skeleton` | Natif `<div>` | — |
| `LinkButton` | Custom (basé sur `<Link>`) | primary, outline |

---

## 5. Routage et pages

### 5.1 Page d'accueil (`/`)

Composition séquentielle de sections, avec lazy loading pour les sections sous la ligne de flottaison :

```
Above the fold (chargement immédiat) :
  <Hero />
  <TrustBanner />
  <ExpertiseCards />
  <WhyChooseUs />

Below the fold (lazy loaded via next/dynamic) :
  <TestimonialCarousel />   ← dynamique + skeleton loader
  <LatestArticles />        ← dynamique + skeleton loader
  <CTABanner />
```

Le lazy loading utilise `next/dynamic` avec un composant `loading` qui affiche un placeholder animé (`SkeletonCard`).

### 5.2 Page Services (`/services`)

Structure à ancres avec navigation sticky :

1. `ServicesNav` — barre de navigation horizontale sticky avec les 6 services
2. `ServiceDetail` × 6 — chaque service a :
   - Icône + titre + description complète
   - Checklist "Points clés" (CheckCircle vert)
   - Encadré "Pour qui ?"
   - Encadré "Cas concret" (Lightbulb)
   - Méthodologie en 4 étapes numérotées
   - Liste des livrables (CheckCircle vert)
   - CTA contextuel "Besoin de ce service ?"
3. CTA bottom "Un besoin spécifique ?"

### 5.3 Blog (`/blog`)

- **Liste** (`/blog`) : recherche temps réel (`blog-list-client.tsx`), filtrage par catégorie, pagination numérotée (6 articles/page), breadcrumb
- **Article** (`/blog/[slug]`) : rendu MDX via `next-mdx-remote`, breadcrumb, métadonnées (auteur, date, temps de lecture), badges catégorie, tags, boutons de partage, articles similaires

Le contenu est stocké en MDX dans `src/content/blog/` avec frontmatter YAML :

```yaml
---
title: "Titre"
description: "SEO description"
date: "2026-07-04"
author: "Jean-Marc Kouassi"
category: "Audit"
tags: ["audit", "PME", "OHADA"]
featured: true
---
```

Catégories supportées : `Audit`, `Expertise Comptable`, `Business Development`, `Fiscalité`, `Actualité Économique`, `Conseil Stratégique`.

### 5.4 À propos (`/a-propos`)

- Hero avec photo (placeholder), nom, localisation, langues
- Bouton téléchargement CV PDF
- Timeline du parcours professionnel
- Nuage de compétences (badges)
- Grille des 4 valeurs (Rigueur, Proximité, Impact, Éthique)
- CTA contact

### 5.5 Réalisations (`/realisations`)

- Grille de `CaseStudyCard` (6 études de cas)
- Structure : titre, client, secteur, contexte → problème → intervention → résultats chiffrés

### 5.6 Contact (`/contact`)

- Formulaire 6 champs : prénom, nom, email, téléphone, entreprise, objet (select), message
- Validation Zod côté client (`react-hook-form`) + côté serveur (API route)
- Compteur de caractères "x/5000" sous le message
- Autocomplete HTML (`given-name`, `family-name`, `email`, `tel`, `organization`)
- Toast notification (slide-in bottom-right, auto-dismiss 6s, variants success/error)
- Sidebar : coordonnées, disponibilité, zones d'intervention, réseaux sociaux

### 5.7 Pages légales

- `/confidentialite` — Politique de confidentialité
- `/mentions-legales` — Mentions légales
- `/not-found` — Page 404 personnalisée

---

## 6. Composants

### 6.1 Architecture des composants

Tous les composants sont des **Server Components** par défaut. Seuls les composants interactifs sont marqués `"use client"` :

| Catégorie | Composants client |
|---|---|
| Navigation | Header, MobileNav, NavLink, Breadcrumb |
| Layout | ReadingProgress, StickyCTA, ExitIntent |
| Sections | Hero, ExpertiseCards (animation), WhyChooseUs (compteurs + animation), TestimonialCarousel, ContactForm |
| Blog | BlogListClient (recherche), ShareButtons, Pagination |
| Service | ServicesNav |
| Shared | AnimatedSection, SectionHeading, Toast, NewsletterForm |

### 6.2 Composants clés

#### `SectionHeading`
Bloc titre réutilisable avec animation d'apparition. Props : `eyebrow?`, `title`, `description?`, `centered?`.

```tsx
<SectionHeading
  eyebrow="Mes expertises"
  title="Une expertise complète"
  description="De l'audit au développement..."
  centered
/>
```

#### `AnimatedSection`
Wrapper générique d'animation au scroll (fade + translation directionnelle). Respecte `prefers-reduced-motion` — si activé, rend un simple `<div>` sans animation.

```tsx
<AnimatedSection delay={0.2} direction="up" distance={24}>
  <ServiceCard />
</AnimatedSection>
```

#### `ExpertiseCard`
Carte de service avec animation stagger. Icône avec transition de couleur au hover (brand-50 → brand-800), lien "En savoir plus" avec flèche animée.

#### `WhyChooseUs` (section fusionnée)
Combine les **stats** (4 compteurs animés avec `useCountUp` + `IntersectionObserver`) et les **differentiators** (3 cartes avec icônes, animation stagger au scroll). Fond dégradé `from-brand-800 to-brand-900`.

#### `ToastContainer` + `useToast`
Système de notification temporaire. Un seul toast à la fois, positionné en bas à droite (`fixed bottom-6 right-6 z-50`). Animation d'entrée (scale + translateY) et de sortie (translateX). Deux variants : `success` (vert, CheckCircle) et `error` (rouge, AlertCircle).

#### `ExitIntent`
Lightbox newsletter déclenchée au `mouseleave` (desktop uniquement, `e.clientY <= 0`). Gestion :
- `sessionStorage` (`"exit-intent-dismissed"`) pour ne pas ré-afficher dans la session
- Fermeture : croix, clic backdrop, touche Échap
- `role="dialog"` + `aria-modal="true"`

#### `ReadingProgress`
Barre de progression ultra-fine (`h-[3px]`) sous le header (`top-16`), calcule `scrollY / (scrollHeight - innerHeight)`. Accessible : `role="progressbar"` avec `aria-valuenow/min/max`.

---

## 7. Flux de données

### 7.1 Données centralisées

Toutes les données modifiables sont dans `src/lib/constants.ts` :

| Constante | Type | Contenu |
|---|---|---|
| `MAIN_NAV` | `NavItem[]` | 6 entrées de navigation |
| `SOCIAL_LINKS` | `SocialLink[]` | LinkedIn, Twitter |
| `CONSULTANT_INFO` | Objet | Nom, email, téléphone, localisation, langues, stats |
| `TRUST_LOGOS` | `{ name, file }[]` | 5 logos partenaires |
| `SERVICES` | `ServiceData[]` | 6 services complets (descriptions, méthodologies, livrables) |
| `CASE_STUDIES` | `CaseStudy[]` | 6 études de cas |
| `TESTIMONIALS` | `Testimonial[]` | 4 témoignages |
| `BLOG_CATEGORIES` | `readonly string[]` | 6 catégories |
| `SECTORS` | `readonly string[]` | 7 secteurs d'activité |

### 7.2 Blog (MDX → React)

```
src/content/blog/*.mdx
    ↓ fs.readFileSync
gray-matter (parsing frontmatter)
    ↓
reading-time (estimation)
    ↓
BlogPost { slug, frontmatter, content, readingTime }
    ↓
next-mdx-remote <MDXRemote source={content} />
    ↓
ArticleContent (composant React)
```

### 7.3 Formulaire de contact

```
ContactForm (client)
    ↓ react-hook-form + zodResolver
Validation Zod côté client
    ↓ fetch POST /api/contact
API Route (serveur)
    ↓ contactFormSchema.safeParse()
Validation Zod côté serveur
    ↓ sendContactEmail()
Service email (Resend/SMTP placeholder)
    ↓
Réponse JSON { success, message }
    ↓
ContactForm : état success/error + toast
```

### 7.4 Newsletter

```
NewsletterForm (client)
    ↓ fetch POST /api/newsletter
API Route (serveur)
    ↓ newsletterSchema.safeParse()
Validation Zod
    ↓ subscribeToNewsletter()
Service email (Brevo placeholder)
    ↓
Réponse JSON
```

---

## 8. API Routes

### 8.1 `POST /api/contact`

**Body attendu** (validé par `contactFormSchema`) :
```json
{
  "firstName": "string (2-50)",
  "lastName": "string (2-50)",
  "email": "email valide",
  "phone": "string (optionnel, 8-20 chiffres)",
  "company": "string (optionnel, max 100)",
  "subject": "enum (6 valeurs)",
  "message": "string (10-5000)"
}
```

**Réponses** :
- `200` : `{ success: true, message: "Votre message a été envoyé avec succès." }`
- `400` : `{ success: false, error: "...", details: fieldErrors }`
- `500` : `{ success: false, error: "..." }`

### 8.2 `POST /api/newsletter`

**Body attendu** (validé par `newsletterSchema`) :
```json
{ "email": "email valide" }
```

**Réponses** :
- `200` : `{ success: true, message: "Inscription à la newsletter réussie." }`
- `400` : `{ success: false, error: "Adresse email invalide." }`
- `500` : `{ success: false, error: "..." }`

---

## 9. SEO et métadonnées

### 9.1 Métadonnées par page

Chaque page exporte un objet `Metadata` (API Next.js) avec :
- `title` (template : `"%s | Jean-Marc Kouassi"`)
- `description`
- `openGraph` : title, description, type, locale (`fr_FR`), siteName, images
- `twitter` : card (`summary_large_image`), title, description
- `alternates.canonical`
- `robots` : index/follow (sauf pages légales)

### 9.2 Données structurées JSON-LD

Injectées via le composant `<JsonLd>` dans le `<head>` :

| Page | Schéma |
|---|---|
| Accueil | `Person` + `ProfessionalService` |
| Services | `ProfessionalService` |
| À propos | `Person` |
| Blog (article) | `Article` |
| Réalisations | `ItemList` (CreativeWork) |

### 9.3 Sitemap et Robots

- **`/sitemap.xml`** : Généré dynamiquement via `src/app/sitemap.ts`. Inclut les pages statiques + les slugs du blog.
- **`/robots.txt`** : Généré dynamiquement via `src/app/robots.ts`. Autorise tous les crawlers, pointe vers le sitemap.

### 9.4 Open Graph Images

Générées dynamiquement via `ImageResponse` de `next/og` :

| Route | Runtime | Contenu |
|---|---|---|
| `/opengraph-image` | Edge | Fond navy dégradé, nom, baseline, barre verte, cercles décoratifs |
| `/blog/[slug]/opengraph-image` | Node.js | Fond navy, titre de l'article, catégorie, date, auteur |

---

## 10. Performances

### 10.1 Stratégies appliquées

| Stratégie | Implémentation |
|---|---|
| **Lazy loading** | `next/dynamic` pour TestimonialCarousel + LatestArticles (sous la ligne de flottaison) |
| **Skeleton loaders** | Placeholders animés (`pulse`) pendant le chargement des sections lazy |
| **Font loading** | `next/font/google` avec `display: swap` — texte visible immédiatement |
| **Static Generation** | Toutes les pages marketing sont pré-rendues statiquement (`○ Static`) |
| **SSG pour le blog** | `generateStaticParams` pré-rend les 3 articles existants (`● SSG`) |
| **Scroll passive** | `{ passive: true }` sur tous les event listeners scroll |
| **Image optimization** | Réservé — `next/image` recommandé pour les futures images |
| **Pas de JavaScript inutile** | Composants `"use client"` uniquement quand nécessaire (formulaires, animations, navigation mobile) |

### 10.2 Statut de build

```
○  (Static)   : 7 pages (accueil, à-propos, services, realisations, contact, confidentialite, mentions-legales)
●  (SSG)      : 4 pages (blog liste + 3 articles)
ƒ  (Dynamic)  : 2 routes (opengraph-image, opengraph-image blog)
```

---

## 11. Accessibilité

### 11.1 Fonctionnalités implémentées

| Fonctionnalité | Détail |
|---|---|
| **Skip-to-content** | Lien invisible au clavier, devient visible au focus (`sr-only focus:not-sr-only`) |
| **`prefers-reduced-motion`** | Hook `useReducedMotion` — désactive les animations Framer Motion si la préférence système est activée |
| **Indicateur actif** | Double codage (soulignement `border-b-2` gold + `font-semibold`) pour le lien actif dans la nav |
| **Focus post-navigation mobile** | Le focus retourne sur le bouton hamburger après fermeture du Sheet |
| **`aria-*` attributes** | `aria-label`, `aria-current="page"`, `aria-invalid` sur les inputs, `role="status"` sur le toast, `role="progressbar"` sur la barre de lecture |
| **Form autocomplete** | `given-name`, `family-name`, `email`, `tel`, `organization` |
| **Contraste** | Palette testée pour un ratio suffisant (texte blanc sur navy ≥ 12:1) |
| **HTML sémantique** | `<header>`, `<main>`, `<footer>`, `<nav>`, `<article>`, `<section>` |

### 11.2 Limitations connues

- Les images placeholder n'ont pas de `alt` textuel significatif (marquées `TODO`)
- Le mode sombre préparé dans `globals.css` n'est pas encore activable par l'utilisateur

---

## 12. Sécurité

| Mesure | Détail |
|---|---|
| **Validation Zod** | Double validation côté client ET côté serveur pour les formulaires |
| **HTTP-only** | Les API routes utilisent `NextResponse.json()`, pas de cookies manipulables |
| **Pas de secrets exposés** | Toutes les clés API sont dans des variables d'environnement (`RESEND_API_KEY`, `BREVO_API_KEY`) |
| **`rel="noopener noreferrer"`** | Sur tous les liens externes (`target="_blank"`) |
| **CSP prêt** | Structure compatible avec l'ajout d'un Content-Security-Policy header |
| **Rate limiting** | Non implémenté (à ajouter pour la production : `@upstash/ratelimit` ou Vercel WAF) |

---

## 13. Déploiement

### 13.1 Configuration

- **Plateforme** : Vercel (recommandé)
- **Build** : `npm run build` → `next build`
- **Runtime** : Node.js (par défaut), Edge pour `opengraph-image.tsx` racine
- **Variables d'environnement** :
  - `NEXT_PUBLIC_SITE_URL` : URL du site en production
  - `RESEND_API_KEY` : Clé API Resend (envoi d'emails)
  - `BREVO_API_KEY` : Clé API Brevo (newsletter)
  - `NEWSLETTER_LIST_ID` : ID de liste Brevo
  - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` : Alternative Nodemailer

### 13.2 Procédure de déploiement

```bash
# 1. Vérifier la configuration
cp .env.example .env.local
# Renseigner les variables

# 2. Vérifier la compilation
npm run build

# 3. Déployer sur Vercel
npx vercel         # Preview
npx vercel --prod  # Production
```

---

## Annexe A : Hooks personnalisés

| Hook | Signature | Rôle |
|---|---|---|
| `useCountUp` | `(target, duration?, startOnView?) → { count, ref }` | Anime un nombre de 0 à `target`. Le `ref` doit être attaché à l'élément DOM pour le déclenchement IntersectionObserver. |
| `useMediaQuery` | `(query: string) → boolean` | Évalue une media query CSS de manière réactive. |
| `useReducedMotion` | `() → boolean` | Détecte `prefers-reduced-motion: reduce`. |
| `useToast` | `() → { toast, showToast, dismissToast }` | Gère l'état d'un toast unique. |

## Annexe B : Génération d'images Open Graph

Les OG images sont générées dynamiquement côté serveur via `ImageResponse` (basé sur Satori). Le rendu utilise des styles inline (pas de classes Tailwind) car Satori ne supporte qu'un sous-ensemble du CSS.

**Limitations Satori** :
- `display: flex` uniquement
- Pas de `grid`, pas de `position: sticky`
- Polices à charger explicitement ou fallback système
- Les dégradés CSS (`linear-gradient`) sont supportés

---

## Annexe C : Checklist de mise en production

- [ ] Remplacer `CONSULTANT_INFO` dans `src/lib/constants.ts`
- [ ] Ajouter les vrais logos partenaires dans `public/images/clients/`
- [ ] Remplacer la photo dans `public/images/`
- [ ] Ajouter le vrai CV PDF dans `public/`
- [ ] Remplacer les études de cas (`CASE_STUDIES`)
- [ ] Remplacer les témoignages (`TESTIMONIALS`)
- [ ] Vérifier le parcours dans `Timeline`
- [ ] Configurer l'envoi d'emails (Resend ou SMTP)
- [ ] Mettre à jour les mentions légales
- [ ] Renseigner `NEXT_PUBLIC_SITE_URL`
- [ ] Vérifier les liens des réseaux sociaux (`SOCIAL_LINKS`)
- [ ] Ajouter l'image Open Graph
- [ ] Relire l'ensemble des contenus
- [ ] `npm run build` sans erreurs
