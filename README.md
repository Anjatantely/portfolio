# Portfolio — Tech Lead / PhD

Squelette premium Next.js 14 (App Router) + TypeScript + Tailwind CSS, pensé pour un profil Tech Lead / PhD.

## Stack

- **Next.js 14** (App Router)
- **TypeScript** (strict)
- **Tailwind CSS** (palette slate + indigo)
- **Geist** (sans + mono) via `next/font`
- **next-themes** (dark mode)
- **framer-motion** (animations minimalistes au scroll)

## Démarrage

```bash
npm install
npm run dev
```

Le site est disponible sur [http://localhost:3000](http://localhost:3000).

## Structure

```
├── app/
│   ├── globals.css       # Tailwind + base styles
│   ├── layout.tsx        # Metadata SEO, fonts, ThemeProvider
│   └── page.tsx          # Assemblage Hero / Expertise / Projets / Contact
├── components/
│   ├── Navbar.tsx        # Sticky + glassmorphism + toggle dark mode
│   ├── ProjectCard.tsx   # Carte projet (props typées, animation scroll)
│   └── ThemeProvider.tsx # Wrapper client next-themes
├── constants/
│   └── index.ts          # Données centralisées (SITE, PROJECTS, EXPERTISE, SOCIAL_LINKS)
└── ...config files
```

## Personnalisation

Tout le contenu éditable se trouve dans `constants/index.ts` :

- `SITE` — nom, rôle, tagline, email, localisation
- `NAV_LINKS` — liens du menu
- `EXPERTISE` — groupes de compétences
- `PROJECTS` — projets mis en avant
- `SOCIAL_LINKS` — réseaux / contacts

Pas besoin de toucher au JSX pour mettre à jour le contenu.

## Design system

- **Couleurs** : `slate-*` pour les neutres, `indigo-600/400` pour les accents
- **Typographie** : Geist Sans (corps), Geist Mono (eyebrows numérotés)
- **Espacements** : mobile-first (`px-4` → `sm:px-6` → `lg:px-8`)
- **Bordures** : 1px `slate-200` (light) / `slate-800` (dark), coins arrondis `rounded-md`

## Build

```bash
npm run build
npm start
```

## Déploiement

Optimisé pour Vercel, mais compatible avec toute plateforme supportant Next.js 14.
