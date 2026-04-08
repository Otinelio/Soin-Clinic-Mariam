# PROMPT COMPLET — Reproduction exacte du site "Soin Clinic par Mariam"

## Contexte général

Crée un site vitrine React (Vite + TypeScript + Tailwind CSS v3 + Framer Motion + shadcn/ui) pour **Soin Clinic par Mariam**, un institut de soins esthétiques du visage à Lomé, Togo. Le site est en **français uniquement**, responsive mobile-first, avec un design minimaliste luxueux, chaleureux et sensoriel.

---

## Stack technique exacte

- **React 18** avec **Vite 5**
- **TypeScript 5**
- **Tailwind CSS v3** avec `tailwindcss-animate`
- **Framer Motion** (animations scroll + entrées)
- **shadcn/ui** (Toaster, Tooltip)
- **React Router DOM v6** (route `/` et catch-all `*`)
- **TanStack React Query** (QueryClientProvider)
- **Lucide React** pour les icônes
- **Google Fonts** : Playfair Display (serif) + Inter (sans-serif)

---

## Design System (index.css)

### Polices
- Import Google Fonts : `Playfair Display` (ital, wght 400-700) + `Inter` (wght 300-600)
- `body` -> `font-family: 'Inter', sans-serif`
- `h1-h6` -> `font-family: 'Playfair Display', serif`
- Classes utilitaires : `.font-serif-display` et `.font-sans-body`

### Palette CSS (variables HSL dans `:root`)
```css
:root {
  --background: 30 33% 97%;
  --foreground: 30 10% 15%;
  --card: 30 25% 95%;
  --card-foreground: 30 10% 15%;
  --popover: 30 33% 97%;
  --popover-foreground: 30 10% 15%;
  --primary: 27 30% 66%;
  --primary-foreground: 30 33% 97%;
  --secondary: 30 25% 90%;
  --secondary-foreground: 30 10% 25%;
  --muted: 30 20% 92%;
  --muted-foreground: 30 8% 50%;
  --accent: 163 25% 72%;
  --accent-foreground: 163 30% 20%;
  --destructive: 0 84% 60%;
  --destructive-foreground: 210 40% 98%;
  --border: 30 20% 88%;
  --input: 30 20% 88%;
  --ring: 27 30% 66%;
  --radius: 0.5rem;
  --gold: 43 45% 56%;
  --gold-foreground: 30 33% 97%;
}
```

### Mode sombre (`.dark`)
```css
.dark {
  --background: 30 10% 8%;
  --foreground: 30 20% 92%;
  --card: 30 10% 12%;
  --card-foreground: 30 20% 92%;
  --popover: 30 10% 8%;
  --popover-foreground: 30 20% 92%;
  --primary: 27 30% 66%;
  --primary-foreground: 30 10% 8%;
  --secondary: 30 10% 18%;
  --secondary-foreground: 30 20% 92%;
  --muted: 30 10% 18%;
  --muted-foreground: 30 10% 55%;
  --accent: 163 25% 30%;
  --accent-foreground: 163 25% 85%;
  --destructive: 0 63% 31%;
  --destructive-foreground: 210 40% 98%;
  --border: 30 10% 20%;
  --input: 30 10% 20%;
  --ring: 27 30% 66%;
  --gold: 43 45% 56%;
  --gold-foreground: 30 10% 8%;
}
```

### Tailwind config
Étendre `colors` avec les tokens sémantiques (`background`, `foreground`, `primary`, `secondary`, `muted`, `accent`, `destructive`, `card`, `popover`, `gold`, `sidebar`) tous en `hsl(var(--token))`.

### Animation custom
```css
@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 0 0 hsl(142 70% 45% / 0.4); }
  50% { box-shadow: 0 0 0 12px hsl(142 70% 45% / 0); }
}
.animate-pulse-glow { animation: pulse-glow 2s infinite; }
html { scroll-behavior: smooth; }
```

---

## SEO (`index.html`)

- Titre : `Soin Clinic par Mariam | Soins Visage Premium à Lomé, Togo`
- Meta description orientée soins premium visage à Lomé
- JSON-LD `BeautySalon` avec : `name`, `description`, `address` (Caisse Cité Millénium, Lomé, TG), `telephone` (+22897265353), `url`
- Open Graph : `og:locale = fr_TG`, `og:type = website`

---

## Structure des composants (ordre d'affichage)

```tsx
<Navbar />
<HeroSection />
<GlowIntro />
<AboutSection />
<ServicesSection />
<ResultsSection />
<BeforeAfterSection />
<WhyUsSection />
<ContactSection />
<InstagramGallerySection />
<Footer />
<WhatsAppButton />
```

---

## 1. Navbar

- `fixed top-0 left-0 right-0 z-50`
- Transparent au départ -> `bg-background/90 backdrop-blur-md shadow-sm` après 40px
- Logo : `Soin` + `Clinic` (`text-primary`)
- Liens desktop : `Soins`, `À propos`, `Résultats`, `Avant/Après`, `Contact`, `Instagram`
- Bouton `Réserver` -> `https://wa.me/22897265353`
- Mobile : menu hamburger animé (AnimatePresence)
- Hauteur : `h-16 md:h-20`, container `max-w-7xl mx-auto px-6`

---

## 2. HeroSection

- `min-h-screen flex items-center justify-center overflow-hidden`
- Image fond éditoriale beauté (`src/assets/hero-bg.jpg`) + overlay gradient
- Sous-titre : `Institut de Soins du Visage · Lomé`
- H1 : `Votre peau mérite l'excellence suisse à Lomé`
- Description + 2 CTA (`Réserver mon rendez-vous`, `Découvrir nos soins`)
- Scroll indicator animé `y: [0, 8, 0]`, repeat infini
- Entrées séquentielles Framer Motion (delays 0.2 / 0.4 / 0.7 / 1.0)

---

## 3. GlowIntro (L'Art du Glow)

- Fond `bg-background`, `py-20 md:py-28`
- Titre : `Notre philosophie` + `L'Art du Glow`
- 3 colonnes : Expertise Suisse / Soins Naturels / Résultats Visibles
- Icônes dans cercles `w-14 h-14 rounded-full bg-secondary`
- Stagger animation `delay: i * 0.15`

---

## 4. AboutSection (À propos de Mariam)

- ID `#apropos`, fond `bg-secondary/40`
- Grid 2 colonnes
- Gauche : portrait (`src/assets/mariam-portrait.jpg`) + cercle décoratif
- Droite : titre + 3 paragraphes + stats (`500+`, `5 ans`, `100%`)
- Animations latérales `x: -30 -> 0` et `x: 30 -> 0`

---

## 5. ServicesSection (Nos Soins)

- ID `#soins`, fond `bg-background`
- Grille `md:grid-cols-2 lg:grid-cols-3`
- 5 cartes animées (delay `i * 0.1`)
- Soins :
  1. Nettoyage Profond (45 min, 15 000 FCFA)
  2. Hydrafacial Glow (60 min, 30 000 FCFA)
  3. Anti-Taches & Acné (60 min, 25 000 FCFA)
  4. Hydratation Intense (45 min, 20 000 FCFA)
  5. Jelly Mask (30 min, 10 000 FCFA)

---

## 6. ResultsSection (Résultats Visibles)

- ID `#resultats`, fond `bg-secondary/40`
- 3 témoignages avec icône quote, 5 étoiles or, nom/soin/résultat
- Stagger `i * 0.15`

---

## 6.5 BeforeAfterSection (Avant / Après)

- ID `#avant-apres`, fond `bg-background`
- Position : entre `ResultsSection` et `WhyUsSection`
- Slider comparatif horizontal (before/after), mobile-first
- Poignée draggable X, position initiale 50%
- Support souris + tactile + clavier
- Carte : `rounded-2xl overflow-hidden border border-border bg-card`
- Format : `aspect-[4/5] md:aspect-[16/9]`
- Badges `Avant` / `Après`
- Accessibilité : `aria-label="Comparateur avant après"`, `tabIndex=0`

### Données de démonstration (3 cas)
1. Anti-Taches : taches visibles -> teint uniforme
2. Hydrafacial Glow : peau terne -> peau lumineuse
3. Nettoyage Profond : pores visibles -> grain de peau lissé

### Images à prévoir
- `src/assets/before-after-1-before.jpg`
- `src/assets/before-after-1-after.jpg`
- `src/assets/before-after-2-before.jpg`
- `src/assets/before-after-2-after.jpg`
- `src/assets/before-after-3-before.jpg`
- `src/assets/before-after-3-after.jpg`

---

## 7. WhyUsSection (Pourquoi choisir Soin Clinic)

- Fond `bg-background`
- 4 colonnes : Expertise Certifiée / Écoute Personnalisée / Résultats Prouvés / Confort Premium
- Icônes dans cercle `w-12 h-12 rounded-full bg-accent/20`

---

## 8. ContactSection (Prendre Rendez-vous)

- ID `#contact`, fond `bg-secondary/40`
- Grid 2 colonnes
- Formulaire : `name`, `email`, `phone`, `soin`, `message`
- Validation obligatoire : `name` + `phone`
- Submit : compose message WhatsApp encodé + ouvre `wa.me/22897265353?text=...`
- Afficher toast de confirmation
- Colonne infos : adresse, téléphone, horaires + iframe Google Maps

---

## 8.5 InstagramGallerySection (Galerie Instagram)

- ID `#instagram`, fond `bg-background`
- Position : entre `ContactSection` et `Footer`
- Titre : `Suivez notre Instagram`
- Grille : `grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4`
- Vignettes carrées avec overlay hover + icône Instagram
- Lien par vignette vers le post Instagram
- CTA : `Voir notre Instagram` -> `https://instagram.com/soinclinic.tg`
- Fallback : 6 images locales statiques

### Données placeholder
- `src/assets/ig-1.jpg` à `src/assets/ig-6.jpg`
- Champs : `image`, `link`, `alt`

---

## 9. Footer

- Fond `bg-foreground text-primary-foreground/80`, `py-16`
- 3 colonnes : branding / navigation / Instagram
- Bas : `© {année} Soin Clinic par Mariam. Tous droits réservés.`

---

## 10. WhatsAppButton (flottant)

- `fixed bottom-6 right-6 z-50`
- `w-14 h-14 rounded-full bg-[hsl(142,70%,45%)] text-white`
- Icône `MessageCircle`, animation `animate-pulse-glow`
- Lien `https://wa.me/22897265353`

---

## Animations Framer Motion (pattern commun)

- Titres/labels : fade-in (`opacity`)
- Titres principaux : `y: 20 -> 0`
- Cartes/colonnes : stagger `i * 0.1` ou `i * 0.15`
- About : slides horizontaux
- Contact : `x: -20 -> 0` et `x: 20 -> 0`
- Hero : séquentiel via `animate` (pas `whileInView`)

---

## Architecture `App.tsx`

```tsx
<QueryClientProvider client={queryClient}>
  <TooltipProvider>
    <Toaster />
    <Sonner />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </TooltipProvider>
</QueryClientProvider>
```

---

## Images à générer

1. `src/assets/hero-bg.jpg` (1920x1080) - peau radieuse, tons dorés
2. `src/assets/mariam-portrait.jpg` (800x1000) - portrait professionnel de Mariam
3. 6 images avant/après (3 paires)
4. 6 images galerie Instagram

---

## Résumé des conventions de style

- Utiliser uniquement les tokens sémantiques Tailwind
- Pas de couleurs hardcodées (sauf vert WhatsApp autorisé)
- `rounded-2xl` pour cartes, `rounded-full` pour boutons/poignées
- Conteneur standard : `max-w-6xl mx-auto px-6`
- Alternance des sections : `bg-background` et `bg-secondary/40`
- Mobile-first, performant, images lazy loading
