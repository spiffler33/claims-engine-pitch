# Claims Engine — Pitch Site

## What This Is
A single-page React site (built with Vite) to pitch the Claims Engine concept to 5 group members: Ashish, Udit, Sanjeev, Anubhav, and Spiff. Hosted on GitHub Pages.

## The Product
An investment intelligence system where our group extracts atomic "Claims" (single-sentence, debatable market assertions) from articles, YouTube videos, and podcasts we share. Members react (Agree/Disagree/Challenge/Watch), building a knowledge graph of our collective thinking over time.

Currently: Telegram bot "Raju" (@desi_punters_bot) is live and working — extracts claims from URLs, posts them with reaction buttons.

## Site Structure
Two tabs:

### Tab 1: The Pitch
- Hero section: product name, one-line value prop, the 5 members' names
- The Problem: we share stuff on WhatsApp, it disappears, no accountability, no structure
- The Solution: Claims as atomic unit, 4 reaction types, knowledge graph that compounds
- The GitHub Model: how we borrow from GitHub (Star=Agree, Issue=Challenge, PR=Disagree+Counter-Claim, Contribution Graph=engagement profile)
- The Taste Thesis: AI collapses retrieval and analysis. What remains scarce is knowing what to look at (sourcing/taste). We capture taste through curation and engagement.
- What Raju Does Today: extract claims from links, reaction buttons, tracks engagement
- Where This Goes: persistent graph, market data overlay, monthly IC report, autonomous ingestion, community signal layer
- NOT a fund, NOT a social network, NOT a Bloomberg terminal

### Tab 2: The Web View
This tab is an interactive mockup/prototype of what the web application will look like. NOT a description — an actual visual demo with fake but realistic data. Include:

- **Feed View:** Active claims sorted by relevance. Each claim card shows: the claim text, source (article/video/podcast with title), member reactions (who agreed/disagreed/challenged/watched), reaction counts, a small sparkline showing referenced asset price since claim date, staleness indicator, taxonomy tag (macro/relative value/flow/policy/credit/carry)
- **Claim Detail View:** Click a claim to expand — see full evidence chain, linked counter-claims, conviction history timeline, catalyst date if any, kill criteria
- **Cluster View:** Visual grouping of related claims into emergent themes (e.g., "Japan Reflation" cluster with 8 claims, "AI Capex Cycle" with 5 claims)
- **Member View:** Each member's engagement profile — what domains they engage with most, agreement rates, their active watchlist
- **Monthly Digest Preview:** What the IC report would look like — active theses, contested views, catalyst calendar, closed views with post-mortems

Use realistic fake data about actual market themes (BOJ policy, AI capex, European energy, India NBFCs, US CRE). Use the 5 real member names.

## Design Guidelines
- Dark mode preferred (finance professionals, evening reading)
- Clean, dense information design — think Bloomberg meets Linear
- No generic SaaS marketing aesthetic. This is for 5 people who trade for a living.
- Use Tailwind CSS
- Minimalist. No stock photos. No testimonials. No pricing section.
- The web view mockup should look like a REAL application, not wireframes

## Tech Stack
- Vite + React + Tailwind
- Single page with tab navigation
- GitHub Pages deployment via `gh-pages` branch
- No backend needed — all static/mock data

## DO NOT Include
- Any pricing or cost information
- GPU/compute cost estimates
- Generic startup/SaaS marketing copy
- Stock imagery or placeholder illustrations

## Deployment
```bash
npm run build
# Deploy dist/ to gh-pages branch
npx gh-pages -d dist
```

Site will be at: https://<username>.github.io/claims-engine-pitch/
