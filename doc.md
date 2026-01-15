# 🎬 PROJECT 4: ROUTING & DATA FLOW - MODERN BUILD GUIDE

**Multi-Page Movie Catalog with Professional Routing**

**Stack:** Svelte 5.45 · SvelteKit 2.49 · TypeScript 5.9 · Tailwind v4 · shadcn-svelte v3.6.3
**Time:** 8-10 hours
**Difficulty:** Intermediate
**Prerequisites:** Projects 1-3 complete

---

## 📋 TABLE OF CONTENTS

1. [What You're Building](#what-youre-building)
2. [Why This Project Matters](#why-this-project-matters)
3. [Understanding shadcn-svelte](#understanding-shadcn-svelte)
4. [Core Routing Concepts](#core-routing-concepts)
5. [Modern Project Setup](#modern-project-setup)
6. [Complete Implementation](#complete-implementation)
7. [Testing & Verification](#testing--verification)

---

## 🎯 WHAT YOU'RE BUILDING

A **production-quality movie catalog** with:

**Marketing Section:**

- Homepage (public)
- Pricing page
- Different layout from app

**App Section:**

- Movie catalog with filters
- Pagination in URL
- Search functionality
- Movie detail pages
- Streaming data (reviews load after page)
- Nested layouts

**Key Features:**

- URL-based state (filters, search, pagination)
- Route groups (different layouts)
- Param matchers (validation)
- Load functions (data fetching)
- Streaming (progressive loading)
- Preloading (instant navigation)
- **Professional UI with shadcn components**

---

## 💡 WHY THIS PROJECT MATTERS

### **Routing is EVERYTHING in web apps**

**You'll learn:**

- How to structure multi-page apps
- How to manage state in URLs
- How to load data efficiently
- How to validate routes
- How to optimize navigation
- **How to use modern component libraries**

**In interviews:**

- "How do you handle routing?"
- "How do you manage filters in URLs?"
- "How do you load data in SvelteKit?"
- "What component library do you use?"

**You'll be able to answer ALL of these.**

---

## 🎨 UNDERSTANDING SHADCN-SVELTE

### **What is shadcn?**

**shadcn is NOT a component library you install.**

Instead, it's:

- A collection of **copy-paste components**
- You **own the code** (it lives in your project)
- Built with **Radix Svelte** (headless primitives)
- Styled with **Tailwind v4**
- Fully **customizable** (change anything)

### **How is it different from DaisyUI?**

**DaisyUI (old approach):**

```svelte
<!-- You use their classes -->
<button class="btn btn-primary">Click</button>
<!-- You're stuck with their design -->
```

**shadcn-svelte (modern approach):**

```svelte
<!-- You import YOUR component -->
<script>
	import { Button } from '$lib/components/ui/button';
</script>

<Button>Click</Button>
<!-- You can change the code however you want -->
```

### **Why shadcn is better for learning:**

1. **You see the code** - Learn how components work
2. **Full control** - Modify anything
3. **Industry standard** - Most modern apps use this
4. **Portfolio worthy** - Shows you know professional patterns
5. **Type-safe** - Full TypeScript support

### **How shadcn works:**

```bash
# You run this to add a component:
npx shadcn-svelte@latest add button

# It copies the code to your project:
src/lib/components/ui/button.svelte  ← YOU OWN THIS

# Now you can:
# - Use it: import { Button } from "$lib/components/ui/button"
# - Modify it: Change colors, sizes, anything
# - Learn from it: Read the code, understand patterns
```

### **Components we'll use in this project:**

- **Button** - Primary, secondary, outline variants
- **Card** - Content containers
- **Input** - Form fields
- **Select** - Dropdowns
- **Badge** - Tags and labels
- **Separator** - Horizontal lines

Each component is **fully customizable** and lives in your codebase.

---

## 🧠 CORE ROUTING CONCEPTS

### 1. Route Groups (Layouts Without URL Changes)

```
src/routes/
├── (marketing)/              ← Folder name in parens
│   ├── +layout.svelte        ← Marketing layout
│   ├── +page.svelte          ← Homepage (/)
│   └── pricing/
│       └── +page.svelte      ← Pricing (/pricing)
└── (app)/
    └── app/
        └── catalog/
            └── +page.svelte  ← Catalog (/app/catalog)
```

**Key Point:** `(marketing)` and `(app)` DON'T appear in URLs!

**Why:** Different sections need different layouts but share the root.

---

### 2. Dynamic Routes with Param Matchers

```typescript
// src/params/movieId.ts
export function match(param: string) {
  return /^m_\d+$/.test(param); // Only accept m_123 format
}

// Now in routes:
// src/routes/movies/[id=movieId]/+page.svelte
// ✅ /movies/m_123 → matches
// ❌ /movies/abc → 404
```

**Why:** Validate IDs at router level, not in components.

---

### 3. URL State Pattern

```typescript
// ❌ BAD: Component state (lost on refresh)
let filters = $state({ genre: 'action', page: 1 });

// ✅ GOOD: URL state (persistent, shareable)
// URL: /catalog?genre=action&page=1

// In load function:
const genre = url.searchParams.get('genre');
const page = Number(url.searchParams.get('page') ?? '1');
```

**Why:**

- Refresh preserves filters ✅
- Back button works ✅
- Shareable links ✅
- Bookmarkable ✅

---

### 4. Load Functions (Server vs Universal)

```typescript
// +page.ts (Universal - runs on server AND client)
export const load = async ({ fetch }) => {
  // Can use fetch, can access URL params
  // Runs on server for SSR, then on client for navigation
};

// +page.server.ts (Server-only)
export const load = async ({ locals }) => {
  // Can access database, secrets, server-only code
  // NEVER runs on client
};
```

**When to use which:**

- Need database? → `.server.ts`
- Just fetching API? → `.ts`
- Need auth cookies? → `.server.ts`

---

### 5. Streaming Pattern

```typescript
// Return a Promise from load function
export const load = async () => {
  return {
    movie: await getMovie(),      // Wait for this
    reviews: getReviews()          // Don't wait (stream later)
  };
};

// In component, use {#await}
{#await data.reviews}
  <p>Loading reviews...</p>
{:then reviews}
  {#each reviews as review}...
{/await}
```

**Why:** Page shows faster, reviews load in background.

---

## 🚀 MODERN PROJECT SETUP

### **Step 1: Create Project with sv CLI**

```bash
# Modern SvelteKit setup (2025)
npx sv create movie-catalog

# Interactive prompts:
# ✓ Which template would you like? → SvelteKit minimal
# ✓ Add type checking with TypeScript? → Yes, using TypeScript syntax
# ✓ What would you like to add to your project? (use arrow keys/space to select)
#   → Select: Prettier, ESLint, Tailwind CSS
# ✓ Which plugins would you like to add? → None (we'll add shadcn)

cd movie-catalog
```

**What this does:**

- ✅ Creates SvelteKit 2.49 project
- ✅ Installs Tailwind v4 automatically
- ✅ Sets up TypeScript
- ✅ Configures Vite
- ✅ Modern file structure

---

### **Step 2: Install shadcn-svelte**

```bash
# Initialize shadcn in your project
npx shadcn-svelte@latest init

# Interactive prompts:
# ✓ Would you like to use TypeScript? → Yes
# ✓ Which style would you like to use? → Default
# ✓ Which color would you like to use? → Slate (good for dark mode)
# ✓ Where is your global CSS file? → src/app.css
# ✓ Would you like to use CSS variables for colors? → Yes
# ✓ Where is your tailwind.config.js? → tailwind.config.js
# ✓ Configure the import alias for components → $lib/components
# ✓ Configure the import alias for utils → $lib/utils
```

**What this does:**

- ✅ Sets up component structure
- ✅ Configures Tailwind for dark mode
- ✅ Creates utility functions
- ✅ Sets up import aliases

---

### **Step 3: Install Components We'll Use**

```bash
# Install all components for this project
npx shadcn-svelte@latest add button card input select badge separator

# This copies these files to your project:
# src/lib/components/ui/button.svelte
# src/lib/components/ui/card.svelte
# src/lib/components/ui/input.svelte
# src/lib/components/ui/select.svelte
# src/lib/components/ui/badge.svelte
# src/lib/components/ui/separator.svelte
```

**You now OWN these components!**

Open `src/lib/components/ui/button.svelte` and look at it.

- It's just Svelte code
- You can modify it
- You can learn from it

---

### **Step 4: Configure Dark Mode**

**File: `src/app.html`**

```html
<!doctype html>
<html lang="en" class="dark">
	<head>
		<meta charset="utf-8" />
		<link rel="icon" href="%sveltekit.assets%/favicon.png" />
		<meta name="viewport" content="width=device-width, initial-scale=1" />
		%sveltekit.head%
	</head>
	<body data-sveltekit-preload-data="hover">
		<div style="display: contents">%sveltekit.body%</div>
	</body>
</html>
```

**Key change:** Added `class="dark"` to `<html>` tag.

This enables dark mode for all shadcn components.

---

### **Step 5: Update Tailwind Config**

**File: `src/app.css`** (should already exist)

```css
@import 'tailwindcss';

@layer base {
	:root {
		--background: 0 0% 100%;
		--foreground: 240 10% 3.9%;
		--card: 0 0% 100%;
		--card-foreground: 240 10% 3.9%;
		--popover: 0 0% 100%;
		--popover-foreground: 240 10% 3.9%;
		--primary: 240 5.9% 10%;
		--primary-foreground: 0 0% 98%;
		--secondary: 240 4.8% 95.9%;
		--secondary-foreground: 240 5.9% 10%;
		--muted: 240 4.8% 95.9%;
		--muted-foreground: 240 3.8% 45%;
		--accent: 240 4.8% 95.9%;
		--accent-foreground: 240 5.9% 10%;
		--destructive: 0 72% 51%;
		--destructive-foreground: 0 0% 98%;
		--border: 240 5.9% 90%;
		--input: 240 5.9% 90%;
		--ring: 240 5.9% 10%;
		--radius: 0.5rem;
	}

	.dark {
		--background: 240 10% 3.9%;
		--foreground: 0 0% 98%;
		--card: 240 10% 3.9%;
		--card-foreground: 0 0% 98%;
		--popover: 240 10% 3.9%;
		--popover-foreground: 0 0% 98%;
		--primary: 0 0% 98%;
		--primary-foreground: 240 5.9% 10%;
		--secondary: 240 3.7% 15.9%;
		--secondary-foreground: 0 0% 98%;
		--muted: 240 3.7% 15.9%;
		--muted-foreground: 240 5% 64.9%;
		--accent: 240 3.7% 15.9%;
		--accent-foreground: 0 0% 98%;
		--destructive: 0 62.8% 30.6%;
		--destructive-foreground: 0 0% 98%;
		--border: 240 3.7% 15.9%;
		--input: 240 3.7% 15.9%;
		--ring: 240 4.9% 83.9%;
	}
}
```

**What this does:**

- Defines color variables for light and dark modes
- shadcn components use these variables
- Professional dark theme out of the box

---

### **Step 6: Create Project Structure**

```bash
# Create folders for our movie app
mkdir -p src/lib/{types,data,utils}
mkdir -p src/params
mkdir -p src/routes/{api,\(marketing\),\(app\)/app/catalog}
```

---

## 💻 COMPLETE IMPLEMENTATION

Building every file now with modern shadcn components...

### FILE 1: Types `src/lib/types/movie.ts`

```typescript
// src/lib/types/movie.ts

/**
 * MOVIE TYPES
 *
 * TypeScript interfaces for our movie data.
 */

export interface Movie {
  id: string;
  title: string;
  description: string;
  genre: string;
  releaseYear: number;
  rating: number;
  poster: string;
  runtime: number;
}

export interface MovieReview {
  id: string;
  movieId: string;
  author: string;
  rating: number;
  text: string;
  createdAt: string;
}

export interface MovieListResponse {
  movies: Movie[];
  total: number;
  page: number;
  perPage: number;
}
```

---

### FILE 2: Mock Data `src/lib/data/movies.ts`

```typescript
// src/lib/data/movies.ts

/**
 * MOCK MOVIE DATA
 *
 * In a real app, this would come from a database.
 * Using mock data to focus on learning routing patterns.
 */

import type { Movie, MovieReview } from '$lib/types/movie';

export const movies: Movie[] = [
  {
    id: 'm_1',
    title: 'Die Hard',
    description: 'A New York cop battles terrorists in a Los Angeles skyscraper on Christmas Eve.',
    genre: 'Action',
    releaseYear: 1988,
    rating: 8.2,
    poster: 'https://placehold.co/300x450/1e293b/94a3b8?text=Die+Hard',
    runtime: 132
  },
  {
    id: 'm_2',
    title: 'Mad Max: Fury Road',
    description: 'In a post-apocalyptic wasteland, two rebels flee a tyrant in a relentless chase.',
    genre: 'Action',
    releaseYear: 2015,
    rating: 8.1,
    poster: 'https://placehold.co/300x450/1e293b/94a3b8?text=Mad+Max',
    runtime: 120
  },
  {
    id: 'm_3',
    title: 'The Dark Knight',
    description: 'Batman faces the Joker, a criminal mastermind bent on chaos.',
    genre: 'Action',
    releaseYear: 2008,
    rating: 9.0,
    poster: 'https://placehold.co/300x450/1e293b/94a3b8?text=Dark+Knight',
    runtime: 152
  },
  {
    id: 'm_4',
    title: 'Ghostbusters',
    description: 'Three parapsychologists start a ghost-catching business in New York City.',
    genre: 'Comedy',
    releaseYear: 1984,
    rating: 7.8,
    poster: 'https://placehold.co/300x450/1e293b/94a3b8?text=Ghostbusters',
    runtime: 105
  },
  {
    id: 'm_5',
    title: 'Superbad',
    description: 'Two high school friends try to make the most of their final days before graduation.',
    genre: 'Comedy',
    releaseYear: 2007,
    rating: 7.6,
    poster: 'https://placehold.co/300x450/1e293b/94a3b8?text=Superbad',
    runtime: 113
  },
  {
    id: 'm_6',
    title: 'Groundhog Day',
    description: 'A cynical weatherman finds himself reliving the same day over and over.',
    genre: 'Comedy',
    releaseYear: 1993,
    rating: 8.1,
    poster: 'https://placehold.co/300x450/1e293b/94a3b8?text=Groundhog+Day',
    runtime: 101
  },
  {
    id: 'm_7',
    title: 'The Exorcist',
    description: 'A young girl is possessed by a mysterious entity, leading to a terrifying exorcism.',
    genre: 'Horror',
    releaseYear: 1973,
    rating: 8.1,
    poster: 'https://placehold.co/300x450/1e293b/94a3b8?text=Exorcist',
    runtime: 122
  },
  {
    id: 'm_8',
    title: 'Hereditary',
    description: 'A family unravels dark secrets after the death of their secretive grandmother.',
    genre: 'Horror',
    releaseYear: 2018,
    rating: 7.3,
    poster: 'https://placehold.co/300x450/1e293b/94a3b8?text=Hereditary',
    runtime: 127
  },
  {
    id: 'm_9',
    title: 'The Thing',
    description: 'Researchers in Antarctica encounter a shape-shifting alien lifeform.',
    genre: 'Horror',
    releaseYear: 1982,
    rating: 8.2,
    poster: 'https://placehold.co/300x450/1e293b/94a3b8?text=The+Thing',
    runtime: 109
  },
  {
    id: 'm_10',
    title: 'Indiana Jones and the Raiders of the Lost Ark',
    description: 'An archaeologist races Nazis to recover a legendary biblical artifact.',
    genre: 'Adventure',
    releaseYear: 1981,
    rating: 8.4,
    poster: 'https://placehold.co/300x450/1e293b/94a3b8?text=Raiders',
    runtime: 115
  },
  {
    id: 'm_11',
    title: 'Jurassic Park',
    description: 'A theme park featuring cloned dinosaurs spirals into chaos.',
    genre: 'Adventure',
    releaseYear: 1993,
    rating: 8.2,
    poster: 'https://placehold.co/300x450/1e293b/94a3b8?text=Jurassic+Park',
    runtime: 127
  },
  {
    id: 'm_12',
    title: 'The Lord of the Rings: The Fellowship of the Ring',
    description: 'A hobbit begins a perilous journey to destroy a powerful ring.',
    genre: 'Adventure',
    releaseYear: 2001,
    rating: 8.8,
    poster: 'https://placehold.co/300x450/1e293b/94a3b8?text=LOTR+Fellowship',
    runtime: 178
  }
];


const reviews: Record<string, MovieReview[]> = {
  m_1: [
    {
      id: 'r_1',
      movieId: 'm_1',
      author: 'Sarah Chen',
      rating: 9,
      text: 'Mind-blowing visuals and a script that keeps you guessing. Best sci-fi of the year!',
      createdAt: '2024-11-15T10:30:00Z'
    },
    {
      id: 'r_2',
      movieId: 'm_1',
      author: 'Mike Rodriguez',
      rating: 8,
      text: 'Solid movie but the ending felt rushed. Still worth watching.',
      createdAt: '2024-11-16T14:22:00Z'
    }
  ],
  m_2: [
    {
      id: 'r_3',
      movieId: 'm_2',
      author: 'Emma Watson',
      rating: 10,
      text: 'Absolutely stunning. The performances are Oscar-worthy.',
      createdAt: '2024-11-10T09:15:00Z'
    }
  ]
  // Add more reviews as needed
};

/**
 * GET MOVIES WITH FILTERING
 */
export async function getMovies(params: {
  page?: number;
  genre?: string;
  q?: string;
}) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));

  const { page = 1, genre, q } = params;
  const perPage = 6;

  // Filter movies
  let filtered = movies;

  if (genre) {
    filtered = filtered.filter(m => m.genre === genre);
  }

  if (q) {
    const query = q.toLowerCase();
    filtered = filtered.filter(m =>
      m.title.toLowerCase().includes(query) ||
      m.description.toLowerCase().includes(query)
    );
  }

  // Paginate
  const start = (page - 1) * perPage;
  const paginated = filtered.slice(start, start + perPage);

  return {
    movies: paginated,
    total: filtered.length,
    page,
    perPage
  };
}

/**
 * GET MOVIE BY ID
 */
export async function getMovieById(id: string) {
  await new Promise(resolve => setTimeout(resolve, 200));
  return movies.find(m => m.id === id) || null;
}

/**
 * GET MOVIE REVIEWS
 *
 * Slower delay to demonstrate streaming pattern
 */
export async function getMovieReviews(movieId: string) {
  await new Promise(resolve => setTimeout(resolve, 1500));
  return reviews[movieId] || [];
}

/**
 * GET AVAILABLE GENRES
 */
export function getGenres() {
  return Array.from(new Set(movies.map(m => m.genre))).sort();
}
```

---

### FILE 3: URL Utilities `src/lib/utils/url.ts`

```typescript
// src/lib/utils/url.ts

/**
 * URL HELPER FUNCTIONS
 *
 * Building and updating search params cleanly.
 */

/**
 * BUILD QUERY STRING
 *
 * Converts object to URL search params, omitting empty values.
 */
export function buildQueryString(params: Record<string, any>): string {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.set(key, String(value));
    }
  });

  const query = searchParams.toString();
  return query ? `?${query}` : '';
}

/**
 * UPDATE SEARCH PARAM
 *
 * Returns new URLSearchParams with single param updated.
 */
export function updateSearchParam(
  current: URLSearchParams,
  key: string,
  value: string | null
): URLSearchParams {
  const params = new URLSearchParams(current);

  if (value === null || value === '') {
    params.delete(key);
  } else {
    params.set(key, value);
  }

  return params;
}
```

---

### FILE 4: Param Matcher `src/params/movieId.ts`

```typescript
// src/params/movieId.ts

/**
 * MOVIE ID PARAM MATCHER
 *
 * Validates movie IDs at router level.
 * Only accepts format: m_123
 *
 * USAGE:
 * src/routes/movies/[id=movieId]/+page.svelte
 *
 * This automatically 404s invalid IDs before component loads.
 */

export function match(param: string): boolean {
  return /^m_\d+$/.test(param);
}
```

---

### FILE 5: Root Layout `src/routes/+layout.svelte`

```svelte
<!-- src/routes/+layout.svelte -->

<script lang="ts">
	/**
	 * ROOT LAYOUT
	 *
	 * Wraps entire app.
	 * Imports global styles.
	 */

	import '../app.css';
</script>

<slot />
```

---

### FILE 6: Marketing Layout `src/routes/(marketing)/+layout.svelte`

```svelte
<!-- src/routes/(marketing)/+layout.svelte -->

<script lang="ts">
	/**
	 * MARKETING LAYOUT
	 *
	 * Used for homepage, pricing, etc.
	 * Simple centered content with navbar/footer.
	 */

	import { page } from '$app/stores';
	import { Button } from '$lib/components/ui/button';
	import { Separator } from '$lib/components/ui/separator';

	function isActive(path: string) {
		return $page.url.pathname === path;
	}
</script>

<div class="flex min-h-screen flex-col bg-background">
	<!-- NAVBAR -->
	<header class="border-b">
		<div class="container mx-auto px-4">
			<nav class="flex h-16 items-center justify-between">
				<a href="/" class="text-xl font-bold"> 🎬 FilmFlow </a>

				<div class="flex items-center gap-4">
					<a
						href="/pricing"
						class="text-sm {isActive('/pricing')
							? 'font-medium text-primary'
							: 'text-muted-foreground hover:text-foreground'}"
					>
						Pricing
					</a>

					<Button href="/app/catalog" size="sm">Browse Catalog</Button>
				</div>
			</nav>
		</div>
	</header>

	<!-- MAIN CONTENT -->
	<main class="container mx-auto flex-1 px-4 py-12">
		<slot />
	</main>

	<!-- FOOTER -->
	<footer class="border-t py-8">
		<div class="container mx-auto px-4">
			<div class="space-y-2 text-center">
				<p class="text-lg font-bold">FilmFlow</p>
				<p class="text-sm text-muted-foreground">Your guide to the best movies</p>
				<p class="text-xs text-muted-foreground">© 2024 FilmFlow. All rights reserved.</p>
			</div>
		</div>
	</footer>
</div>
```

---

**CONTINUING WITH ALL REMAINING FILES...**

### FILE 7: Homepage `src/routes/(marketing)/+page.svelte`

```svelte
<!-- src/routes/(marketing)/+page.svelte -->

<script lang="ts">
	/**
	 * HOMEPAGE
	 *
	 * Marketing page with hero and features.
	 */

	import { Button } from '$lib/components/ui/button';
	import {
		Card,
		CardContent,
		CardDescription,
		CardHeader,
		CardTitle
	} from '$lib/components/ui/card';
</script>

<svelte:head>
	<title>FilmFlow - Your Movie Catalog</title>
</svelte:head>

<!-- HERO SECTION -->
<div class="mb-16 text-center">
	<h1
		class="mb-6 bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-5xl font-bold text-transparent"
	>
		Discover Your Next Favorite Movie
	</h1>
	<p class="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
		Browse our curated collection of films. Filter by genre, search by title, and find exactly what
		you're looking for.
	</p>
	<Button href="/app/catalog" size="lg">Explore Catalog</Button>
</div>

<!-- FEATURES GRID -->
<div class="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
	<Card>
		<CardHeader>
			<div class="mb-4 text-4xl">🔍</div>
			<CardTitle>Search & Filter</CardTitle>
		</CardHeader>
		<CardContent>
			<CardDescription>
				Find movies by title, genre, or release year with powerful filters
			</CardDescription>
		</CardContent>
	</Card>

	<Card>
		<CardHeader>
			<div class="mb-4 text-4xl">⭐</div>
			<CardTitle>Ratings & Reviews</CardTitle>
		</CardHeader>
		<CardContent>
			<CardDescription>See what others think with detailed reviews and ratings</CardDescription>
		</CardContent>
	</Card>

	<Card>
		<CardHeader>
			<div class="mb-4 text-4xl">📱</div>
			<CardTitle>Works Everywhere</CardTitle>
		</CardHeader>
		<CardContent>
			<CardDescription>Responsive design that works perfectly on any device</CardDescription>
		</CardContent>
	</Card>
</div>
```

---

### FILE 8: Pricing Page `src/routes/(marketing)/pricing/+page.svelte`

```svelte
<!-- src/routes/(marketing)/pricing/+page.svelte -->

<script lang="ts">
	/**
	 * PRICING PAGE
	 *
	 * Simple pricing cards.
	 */

	import { Button } from '$lib/components/ui/button';
	import {
		Card,
		CardContent,
		CardDescription,
		CardHeader,
		CardTitle
	} from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
</script>

<svelte:head>
	<title>Pricing - FilmFlow</title>
</svelte:head>

<div class="mb-12 text-center">
	<h1 class="mb-4 text-4xl font-bold">Simple Pricing</h1>
	<p class="text-lg text-muted-foreground">Choose the plan that works for you</p>
</div>

<div class="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
	<!-- FREE -->
	<Card>
		<CardHeader>
			<CardTitle class="text-2xl">Free</CardTitle>
			<div class="mt-4">
				<span class="text-4xl font-bold">$0</span>
				<span class="text-muted-foreground">/month</span>
			</div>
		</CardHeader>
		<CardContent class="space-y-4">
			<ul class="space-y-2 text-sm">
				<li>✓ Browse catalog</li>
				<li>✓ Search movies</li>
				<li>✓ Read reviews</li>
			</ul>
			<Button variant="outline" class="w-full">Get Started</Button>
		</CardContent>
	</Card>

	<!-- PRO -->
	<Card class="border-primary">
		<CardHeader>
			<Badge class="w-fit">Popular</Badge>
			<CardTitle class="mt-2 text-2xl">Pro</CardTitle>
			<div class="mt-4">
				<span class="text-4xl font-bold">$9</span>
				<span class="text-muted-foreground">/month</span>
			</div>
		</CardHeader>
		<CardContent class="space-y-4">
			<ul class="space-y-2 text-sm">
				<li>✓ Everything in Free</li>
				<li>✓ Save favorites</li>
				<li>✓ Write reviews</li>
				<li>✓ Custom lists</li>
			</ul>
			<Button class="w-full">Upgrade</Button>
		</CardContent>
	</Card>

	<!-- TEAM -->
	<Card>
		<CardHeader>
			<CardTitle class="text-2xl">Team</CardTitle>
			<div class="mt-4">
				<span class="text-4xl font-bold">$29</span>
				<span class="text-muted-foreground">/month</span>
			</div>
		</CardHeader>
		<CardContent class="space-y-4">
			<ul class="space-y-2 text-sm">
				<li>✓ Everything in Pro</li>
				<li>✓ Team sharing</li>
				<li>✓ Analytics</li>
				<li>✓ Priority support</li>
			</ul>
			<Button variant="outline" class="w-full">Contact Us</Button>
		</CardContent>
	</Card>
</div>
```

---

### FILE 9: App Layout Load `src/routes/(app)/app/+layout.ts`

```typescript
// src/routes/(app)/app/+layout.ts

/**
 * APP LAYOUT LOAD FUNCTION
 *
 * Loads data needed across all app pages.
 *
 * RUNS ON:
 * - Server (initial load)
 * - Client (navigation)
 */

import type { LayoutLoad } from './$types';
import { getGenres } from '$lib/data/movies';

export const load: LayoutLoad = async () => {
  const genres = getGenres();

  return {
    genres
  };
};
```

---

### FILE 10: App Layout UI `src/routes/(app)/app/+layout.svelte`

```svelte
<!-- src/routes/(app)/app/+layout.svelte -->

<script lang="ts">
	/**
	 * APP LAYOUT
	 *
	 * Used for authenticated/app pages.
	 * Full-width layout with app navbar.
	 */

	import { page } from '$app/stores';
	import { Button } from '$lib/components/ui/button';
	import type { LayoutData } from './$types';

	let { data }: { data: LayoutData } = $props();

	function isActive(path: string) {
		return $page.url.pathname === path;
	}
</script>

<div class="min-h-screen bg-background">
	<!-- APP NAVBAR -->
	<header class="border-b">
		<div class="container mx-auto px-4">
			<nav class="flex h-14 items-center justify-between">
				<div class="flex items-center gap-6">
					<a href="/" class="text-lg font-bold"> 🎬 FilmFlow </a>

					<a
						href="/app/catalog"
						class="text-sm {isActive('/app/catalog')
							? 'font-medium text-primary'
							: 'text-muted-foreground hover:text-foreground'}"
					>
						Catalog
					</a>
				</div>

				<div class="flex items-center gap-2">
					<Button variant="ghost" size="sm">Account</Button>
				</div>
			</nav>
		</div>
	</header>

	<!-- MAIN CONTENT (FULL WIDTH) -->
	<main class="container mx-auto px-4 py-8">
		<slot />
	</main>
</div>
```

---

### FILE 11: Catalog Page Load `src/routes/(app)/app/catalog/+page.ts`

```typescript
// src/routes/(app)/app/catalog/+page.ts

/**
 * CATALOG PAGE LOAD
 *
 * Reads filters from URL and fetches movies.
 *
 * KEY PATTERN: URL-based state
 * - Filters are in search params
 * - Page refreshes preserve state
 * - Links are shareable
 *
 * depends('data:movies') creates a dependency.
 * Call invalidate('data:movies') anywhere to re-run this.
 */

import type { PageLoad } from './$types';
import { getMovies } from '$lib/data/movies';

export const load: PageLoad = async ({ url, fetch, depends }) => {
  // Create dependency for invalidation
  depends('data:movies');

  // Read filters from URL
  const page = Number(url.searchParams.get('page') ?? '1');
  const genre = url.searchParams.get('genre') ?? '';
  const q = url.searchParams.get('q') ?? '';

  // Fetch movies with filters
  const data = await getMovies({ page, genre, q });

  return {
    ...data,
    // Pass current filters to page
    filters: { page, genre, q }
  };
};
```

---

**CONTINUING WITH CATALOG UI AND MOVIE PAGES...**

### FILE 12: Catalog Page UI `src/routes/(app)/app/catalog/+page.svelte`

```svelte
<!-- src/routes/(app)/app/catalog/+page.svelte -->

<script lang="ts">
	/**
	 * CATALOG PAGE
	 *
	 * Movie list with filters and pagination.
	 *
	 * KEY PATTERNS:
	 * - URL state (all filters in URL)
	 * - Preloading (hover to prefetch)
	 * - Derived state (computed values)
	 */

	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	import { buildQueryString } from '$lib/utils/url';
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import {
		Card,
		CardContent,
		CardDescription,
		CardHeader,
		CardTitle
	} from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import {
		Select,
		SelectContent,
		SelectItem,
		SelectTrigger,
		SelectValue
	} from '$lib/components/ui/select';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	// Local filter state (synced with URL on submit)
	let searchQuery = $state(data.filters.q ?? '');
	let selectedGenre = $state(data.filters.genre ?? '');

	/**
	 * UPDATE FILTERS
	 *
	 * Updates URL, which triggers load function re-run
	 */
	function updateFilters() {
		const query = buildQueryString({
			q: searchQuery,
			genre: selectedGenre,
			page: 1 // Reset to page 1 when filters change
		});

		goto(`/app/catalog${query}`);
	}

	/**
	 * CHANGE PAGE
	 */
	function goToPage(newPage: number) {
		const query = buildQueryString({
			q: searchQuery,
			genre: selectedGenre,
			page: newPage
		});

		goto(`/app/catalog${query}`);
	}

	/**
	 * CLEAR FILTERS
	 */
	function clearFilters() {
		searchQuery = '';
		selectedGenre = '';
		goto('/app/catalog');
	}

	// Check if any filters active
	let hasFilters = $derived(searchQuery !== '' || selectedGenre !== '');

	// Pagination
	let totalPages = $derived(Math.ceil(data.total / data.perPage));
	let hasPrevPage = $derived(data.page > 1);
	let hasNextPage = $derived(data.page < totalPages);
</script>

<svelte:head>
	<title>Movie Catalog - FilmFlow</title>
</svelte:head>

<div class="space-y-6">
	<!-- HEADER -->
	<div class="flex items-center justify-between">
		<div>
			<h1 class="mb-2 text-3xl font-bold">Movie Catalog</h1>
			<p class="text-muted-foreground">
				{data.total}
				{data.total === 1 ? 'movie' : 'movies'} found
			</p>
		</div>
	</div>

	<!-- FILTERS -->
	<Card>
		<CardHeader>
			<CardTitle>Filters</CardTitle>
			<CardDescription>Search and filter movies</CardDescription>
		</CardHeader>
		<CardContent>
			<div class="grid gap-4 md:grid-cols-3">
				<!-- SEARCH -->
				<div class="space-y-2">
					<label for="search" class="text-sm font-medium"> Search </label>
					<Input
						id="search"
						type="text"
						placeholder="Search movies..."
						bind:value={searchQuery}
						onkeydown={(e) => {
							if (e.key === 'Enter') updateFilters();
						}}
					/>
				</div>

				<!-- GENRE -->
				<div class="space-y-2">
					<label class="text-sm font-medium"> Genre </label>
					<Select bind:value={selectedGenre}>
						<SelectTrigger>
							<SelectValue placeholder="All genres" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="">All genres</SelectItem>
							{#each $page.data.genres as genre}
								<SelectItem value={genre}>{genre}</SelectItem>
							{/each}
						</SelectContent>
					</Select>
				</div>

				<!-- ACTIONS -->
				<div class="flex items-end gap-2">
					<Button onclick={updateFilters} class="flex-1">Apply</Button>
					{#if hasFilters}
						<Button variant="outline" onclick={clearFilters}>Clear</Button>
					{/if}
				</div>
			</div>
		</CardContent>
	</Card>

	<!-- MOVIES GRID -->
	{#if data.movies.length === 0}
		<Card>
			<CardContent class="flex flex-col items-center justify-center py-16">
				<div class="mb-4 text-6xl">🎬</div>
				<h3 class="mb-2 text-xl font-bold">No movies found</h3>
				<p class="mb-4 text-muted-foreground">Try adjusting your filters</p>
				{#if hasFilters}
					<Button onclick={clearFilters}>Clear Filters</Button>
				{/if}
			</CardContent>
		</Card>
	{:else}
		<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each data.movies as movie (movie.id)}
				<a href="/app/catalog/{movie.id}" data-sveltekit-preload-data="hover" class="group">
					<Card class="h-full transition-all group-hover:shadow-lg">
						<!-- POSTER -->
						<div class="aspect-[2/3] overflow-hidden rounded-t-lg">
							<img
								src={movie.poster}
								alt={movie.title}
								class="h-full w-full object-cover transition-transform group-hover:scale-105"
							/>
						</div>

						<!-- INFO -->
						<CardHeader>
							<CardTitle class="line-clamp-1">{movie.title}</CardTitle>
							<CardDescription class="line-clamp-2">
								{movie.description}
							</CardDescription>
						</CardHeader>

						<CardContent class="space-y-2">
							<div class="flex items-center justify-between text-sm">
								<Badge variant="secondary">{movie.genre}</Badge>
								<span class="text-muted-foreground">{movie.releaseYear}</span>
							</div>

							<div class="flex items-center gap-1">
								<span class="text-yellow-500">⭐</span>
								<span class="font-medium">{movie.rating}</span>
								<span class="text-sm text-muted-foreground">/ 10</span>
							</div>
						</CardContent>
					</Card>
				</a>
			{/each}
		</div>

		<!-- PAGINATION -->
		{#if totalPages > 1}
			<div class="flex items-center justify-center gap-2">
				<Button variant="outline" disabled={!hasPrevPage} onclick={() => goToPage(data.page - 1)}>
					Previous
				</Button>

				<span class="px-4 text-sm text-muted-foreground">
					Page {data.page} of {totalPages}
				</span>

				<Button variant="outline" disabled={!hasNextPage} onclick={() => goToPage(data.page + 1)}>
					Next
				</Button>
			</div>
		{/if}
	{/if}
</div>
```

---

### FILE 13: Movie Detail Layout Load `src/routes/(app)/app/catalog/[id=movieId]/+layout.server.ts`

```typescript
// src/routes/(app)/app/catalog/[id=movieId]/+layout.server.ts

/**
 * MOVIE DETAIL LAYOUT LOAD
 *
 * Loads movie data and STREAMS reviews.
 *
 * KEY PATTERN: Streaming
 * - Movie loads immediately (await)
 * - Reviews stream in later (no await)
 * - Page shows faster
 */

import type { LayoutServerLoad } from './$types';
import { error } from '@sveltejs/kit';
import { getMovieById, getMovieReviews } from '$lib/data/movies';

export const load: LayoutServerLoad = async ({ params }) => {
  const movie = await getMovieById(params.id);

  if (!movie) {
    throw error(404, 'Movie not found');
  }

  return {
    movie,
    // Return promise without await (streaming!)
    reviews: getMovieReviews(params.id)
  };
};
```

---

### FILE 14: Movie Detail Layout UI `src/routes/(app)/app/catalog/[id=movieId]/+layout.svelte`

```svelte
<!-- src/routes/(app)/app/catalog/[id=movieId]/+layout.svelte -->

<script lang="ts">
	/**
	 * MOVIE DETAIL LAYOUT
	 *
	 * Wraps movie detail pages with movie header.
	 */

	import { Badge } from '$lib/components/ui/badge';
	import { Separator } from '$lib/components/ui/separator';
	import type { LayoutData } from './$types';

	let { data, children }: { data: LayoutData; children: any } = $props();
</script>

<div class="space-y-6">
	<!-- BREADCRUMB -->
	<div class="text-sm text-muted-foreground">
		<a href="/app/catalog" class="hover:text-foreground">Catalog</a>
		<span class="mx-2">/</span>
		<span>{data.movie.title}</span>
	</div>

	<!-- MOVIE HEADER -->
	<div class="grid gap-8 md:grid-cols-[300px_1fr]">
		<!-- POSTER -->
		<div class="aspect-[2/3] overflow-hidden rounded-lg shadow-lg">
			<img src={data.movie.poster} alt={data.movie.title} class="h-full w-full object-cover" />
		</div>

		<!-- INFO -->
		<div class="space-y-4">
			<div>
				<h1 class="mb-2 text-4xl font-bold">{data.movie.title}</h1>
				<p class="text-lg text-muted-foreground">
					{data.movie.description}
				</p>
			</div>

			<div class="flex flex-wrap items-center gap-4">
				<Badge variant="secondary" class="px-3 py-1 text-base">
					{data.movie.genre}
				</Badge>

				<div class="flex items-center gap-2">
					<span class="text-xl text-yellow-500">⭐</span>
					<span class="text-2xl font-bold">{data.movie.rating}</span>
					<span class="text-muted-foreground">/ 10</span>
				</div>

				<Separator orientation="vertical" class="h-6" />

				<span class="text-muted-foreground">{data.movie.releaseYear}</span>

				<Separator orientation="vertical" class="h-6" />

				<span class="text-muted-foreground">{data.movie.runtime} min</span>
			</div>
		</div>
	</div>

	<Separator />

	<!-- NESTED CONTENT -->
	{@render children()}
</div>
```

---

**CONTINUING WITH MOVIE DETAIL PAGE AND API ROUTES...**

### FILE 15: Movie Detail Page `src/routes/(app)/app/catalog/[id=movieId]/+page.svelte`

```svelte
<!-- src/routes/(app)/app/catalog/[id=movieId]/+page.svelte -->

<script lang="ts">
	/**
	 * MOVIE DETAIL PAGE
	 *
	 * Shows reviews using streaming pattern.
	 *
	 * KEY PATTERN: {#await} with streamed data
	 * - Reviews promise was returned from layout load
	 * - {#await} shows loading state
	 * - Reviews appear when ready (1.5s delay in mock data)
	 */

	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import { Separator } from '$lib/components/ui/separator';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>{data.movie.title} - FilmFlow</title>
</svelte:head>

<div class="space-y-6">
	<!-- REVIEWS SECTION -->
	<Card>
		<CardHeader>
			<CardTitle>Reviews</CardTitle>
		</CardHeader>
		<CardContent>
			{#await data.reviews}
				<!-- LOADING STATE -->
				<div class="flex items-center justify-center py-12">
					<div class="space-y-2 text-center">
						<div class="animate-spin text-4xl">⏳</div>
						<p class="text-muted-foreground">Loading reviews...</p>
					</div>
				</div>
			{:then reviews}
				<!-- REVIEWS LOADED -->
				{#if reviews.length === 0}
					<div class="py-12 text-center">
						<p class="text-muted-foreground">No reviews yet</p>
					</div>
				{:else}
					<div class="space-y-6">
						{#each reviews as review}
							<div class="space-y-2">
								<div class="flex items-center justify-between">
									<div class="flex items-center gap-3">
										<span class="font-semibold">{review.author}</span>
										<Badge variant="outline">
											⭐ {review.rating}/10
										</Badge>
									</div>
									<span class="text-sm text-muted-foreground">
										{new Date(review.createdAt).toLocaleDateString()}
									</span>
								</div>
								<p class="text-muted-foreground">{review.text}</p>
							</div>
							<Separator />
						{/each}
					</div>
				{/if}
			{:catch error}
				<!-- ERROR STATE -->
				<div class="py-12 text-center">
					<p class="text-destructive">Failed to load reviews</p>
				</div>
			{/await}
		</CardContent>
	</Card>
</div>
```

---

### FILE 16: Movies API `src/routes/api/movies/+server.ts`

```typescript
// src/routes/api/movies/+server.ts

/**
 * MOVIES API ENDPOINT
 *
 * GET /api/movies?genre=Sci-Fi&q=quantum&page=2
 *
 * Returns filtered, paginated movies.
 */

import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getMovies } from '$lib/data/movies';

export const GET: RequestHandler = async ({ url }) => {
  const page = Number(url.searchParams.get('page') ?? '1');
  const genre = url.searchParams.get('genre') ?? '';
  const q = url.searchParams.get('q') ?? '';

  const data = await getMovies({ page, genre, q });

  return json(data);
};
```

---

### FILE 17: Single Movie API `src/routes/api/movies/[id]/+server.ts`

```typescript
// src/routes/api/movies/[id]/+server.ts

/**
 * SINGLE MOVIE API ENDPOINT
 *
 * GET /api/movies/m_123
 *
 * Returns single movie or 404.
 */

import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getMovieById } from '$lib/data/movies';

export const GET: RequestHandler = async ({ params }) => {
  const movie = await getMovieById(params.id);

  if (!movie) {
    throw error(404, 'Movie not found');
  }

  return json(movie);
};
```

---

### FILE 18: Reviews API `src/routes/api/movies/[id]/reviews/+server.ts`

```typescript
// src/routes/api/movies/[id]/reviews/+server.ts

/**
 * MOVIE REVIEWS API ENDPOINT
 *
 * GET /api/movies/m_123/reviews
 *
 * Returns reviews for a movie.
 * Has artificial delay to demonstrate streaming.
 */

import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getMovieReviews } from '$lib/data/movies';

export const GET: RequestHandler = async ({ params }) => {
  const reviews = await getMovieReviews(params.id);
  return json(reviews);
};
```

---

## ✅ VERIFICATION CHECKLIST

### **Routing**

- [ ] Marketing pages (/, /pricing) use marketing layout
- [ ] App pages (/app/catalog) use app layout
- [ ] Invalid movie IDs (e.g., /app/catalog/abc) return 404
- [ ] Valid IDs (e.g., /app/catalog/m_1) load correctly

### **URL State**

- [ ] Filters appear in URL (?genre=Sci-Fi&page=2)
- [ ] Refresh preserves filters
- [ ] Back button works correctly
- [ ] Can share URL and filters persist

### **Data Loading**

- [ ] Catalog loads movies
- [ ] Filtering works (genre, search)
- [ ] Pagination works
- [ ] Movie detail page loads
- [ ] Reviews stream in (show loading first)

### **UI Components (shadcn)**

- [ ] Buttons look professional
- [ ] Cards have proper spacing
- [ ] Inputs are styled
- [ ] Select dropdowns work
- [ ] Badges show correctly
- [ ] Dark theme works throughout

### **Performance**

- [ ] Hovering movie cards preloads data
- [ ] Navigation feels instant
- [ ] No layout shift on page load

---

## 🐛 COMMON ISSUES & FIXES

### **Issue: shadcn components not found**

**Error:** `Cannot find module '$lib/components/ui/button'`

**Cause:** Components not installed

**Fix:**

```bash
npx shadcn-svelte@latest add button card input select badge separator
```

---

### **Issue: Dark mode not working**

**Cause:** Missing `dark` class on HTML

**Fix:**

```html
<!-- src/app.html -->
<html lang="en" class="dark"></html>
```

---

### **Issue: Filters don't update URL**

**Cause:** Missing `goto()` call

**Fix:**

```typescript
function updateFilters() {
  const query = buildQueryString({ genre, q, page: 1 });
  goto(`/app/catalog${query}`); // ← Must call goto
}
```

---

### **Issue: Reviews never load**

**Cause:** Not awaiting promise in API

**Fix:**

```typescript
// Make sure API endpoint awaits:
const reviews = await getMovieReviews(params.id);
```

---

### **Issue: 404 on valid movie ID**

**Cause:** Param matcher too strict

**Fix:**

```typescript
// src/params/movieId.ts
export function match(param: string) {
  return /^m_\d+$/.test(param); // Matches m_1, m_123, etc.
}
```

---

### **Issue: Refresh loses filters**

**Cause:** Not reading from URL params

**Fix:**

```typescript
// In load function, always read from URL:
const genre = url.searchParams.get('genre') ?? '';
```

---

## 🎓 KEY TAKEAWAYS

### **shadcn-svelte Pattern**

**You OWN the components:**

```bash
# Install once
npx shadcn-svelte@latest add button

# Component lives in YOUR code
src/lib/components/ui/button.svelte

# You can modify anything
# You learn from reading the code
# You're not locked to a library version
```

**Benefits over traditional libraries:**

- ✅ Full customization
- ✅ See how components work
- ✅ No "magic" - it's just code
- ✅ Professional appearance
- ✅ Industry standard

---

### **Routing Pattern**

**Route groups for different layouts:**

```
(marketing)/     ← Marketing layout, doesn't affect URL
(app)/          ← App layout, doesn't affect URL
```

**Param matchers for validation:**

```typescript
[id=movieId]    ← Validates at router level
                  Invalid IDs → automatic 404
```

---

### **URL State Pattern**

**Always in URL:**

```typescript
// ❌ Component state (lost on refresh)
let genre = $state('action');

// ✅ URL state (persistent)
const genre = url.searchParams.get('genre');
```

**Why:**

- Shareable links
- Bookmarkable
- Back button works
- Refresh preserves state

---

### **Streaming Pattern**

**Return promise without await:**

```typescript
export const load = async () => {
  return {
    movie: await getMovie(),   // Wait
    reviews: getReviews()      // Don't wait (stream)
  };
};
```

**Use {#await} in component:**

```svelte
{#await data.reviews}
  Loading...
{:then reviews}
  {#each reviews...}
{/await}
```

---

## 🎉 PROJECT 4 COMPLETE!

**You've built a production-quality movie catalog with:**

✅ Modern setup (sv CLI + Tailwind v4)  
✅ Professional UI (shadcn-svelte)  
✅ Advanced routing (groups, matchers)  
✅ URL-based state (shareable, persistent)  
✅ Data loading patterns (universal, server, streaming)  
✅ Performance optimization (preloading)  
✅ Dark theme  
✅ Type-safe throughout

**Skills gained:**

- SvelteKit routing mastery
- Modern component patterns
- URL state management
- Load function strategies
- Production UI standards

**Time invested:** 8-10 hours  
**Portfolio worthy:** ⭐⭐ (Good for learning, but too generic for main portfolio)

---

## 📖 NEXT: PROJECT 5

**Task Manager with PostgreSQL**

You'll learn:

- Database design
- Drizzle ORM
- CRUD operations
- Form actions
- Data validation

**This is where you start working with REAL data!** 🚀
