# AI Agent Arsenal — Static Directory Site

A sizzling front-end for **AI Agent Arsenal**: a directory-like public site for AI assets, custom GPTs, agents, workflows, prompts, templates, integrations, and operator-grade tools.

Built for:

- **Brand name:** AI Agent Arsenal
- **Audience:** founders, funders, affiliates, sellers, operators, and automation-builders
- **Core offer:** browse, package, and deploy battle-tested AI assets
- **Primary action:** browse the arsenal / view the GitHub repo / copy launch prompts
- **Program stack:** static HTML, CSS, and vanilla JavaScript

No build step. No dependency goblin. Just files.

---

## Files

```txt
index.html
styles.css
script.js
README.md
```

---

## Design Direction

The site uses a fusion of:

- Neo-brutalist cards, borders, hard shadows, chunky buttons
- Futuristic AI terminal language
- Cyberpunk hustler color palette
- Vivid contrasts: acid green, hot pink, cyan, orange, violet
- Directory-first UX so visitors get value before the glitter wears off

---

## Landing Page Wireframe

```txt
[ Sticky Header ]
Logo        Directory / Wireframe / Stack / Deploy       Command Search

[ Hero ]
Eyebrow: Production-ready assets for the terminally ambitious

Headline:
Battle-tested AI tools for founders, funders, affiliates, sellers,
and operators who refuse to click around like peasants.

Lead:
Browse the Arsenal: custom GPTs, agent specs, workflows, prompts,
actions, templates, skills, integrations, and shared knowledge.

CTAs:
- Enter the Arsenal
- View GitHub Repo

Right Panel:
Animated terminal card + orbiting asset labels

[ Category Marquee ]
Custom GPTs / Agents / Actions / Workflows / Prompts / Skills / Templates

[ Premise Section ]
Explains the directory as a public-facing product shelf for the repo.

[ Taxonomy Cards ]
1. Utility Widgets
2. Interactive Lead Magnets
3. Deployable Infrastructure

[ Searchable Directory ]
Search input
Filter chips
Dynamic asset cards
Copy launch prompt button

[ Wireframe Section ]
Visual low-fi blueprint embedded into the page

[ Deploy CTA ]
Static files. Zero build step. Maximum neon.
```

---

## How to Use

Place these files in your repo's public-facing folder:

```txt
directory/
  index.html
  styles.css
  script.js
  README.md
```

Then deploy the `directory/` folder with any static host:

- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages
- Static hosting on your own server

---

## Updating the Directory Assets

Open `script.js` and edit the `arsenalAssets` array.

Each asset uses this shape:

```js
{
  title: "AI Agent Generator",
  type: "custom-gpt",
  status: "Launch",
  color: "#c8ff00",
  description: "Generate role-specific AI agents...",
  prompt: "Build an AI agent package for..."
}
```

Supported filters already in the UI:

```txt
custom-gpt
agent
workflow
prompt
template
```

You can add more filters by:

1. Adding a new button in `index.html`
2. Matching its `data-filter` value to the asset `type`
3. Adding assets in `script.js`

---

## Suggested Repo Placement

Based on the AI Agent Arsenal structure, this belongs in:

```txt
directory/
```

The repo can remain the source of truth while this site becomes the showroom: the velvet rope, the neon sign, the little machine at the front desk quietly collecting intent.

---

## Copy System

The homepage speaks directly to the intended viewer:

> You are a builder. You need assets, not vibes.  
> You do not want another spreadsheet mausoleum.  
> You want a weapons locker with search, routing, prompts, and deployable patterns.

Voice traits:

- Sharp
- Useful
- Slightly theatrical
- No fake hype
- Operator-native
- Conversion-aware

---

## Optional Next Upgrades

- Add JSON-driven asset loading from `/data`
- Add GitHub API sync for live repo folders
- Add tags and detail pages per asset
- Add lead capture modal
- Add embeddable widget previews
- Add "Generate Site Files" flow for SiteForge / Asset Foundry
- Add analytics events for search, filters, prompt copy, and GitHub clicks

---

## Browser Support

Modern browsers that support:

- CSS Grid
- `dialog`
- Clipboard API
- `requestAnimationFrame`

The page still works if clipboard permissions fail; it will show the prompt in the toast instead.
