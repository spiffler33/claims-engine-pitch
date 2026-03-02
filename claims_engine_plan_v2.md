# THE CLAIMS ENGINE
## Project Plan & Architecture

**Version 2.0 | March 2026 | Author: Spiff**
**Classification: Internal / Group Confidential**

---

## 1. The Problem

Five experienced financial markets professionals share articles, YouTube videos, podcasts, and original market views across WhatsApp daily. Collectively managing north of USD 5 million in personal capital across IBKR (US equities, bonds) and India-domiciled investments, the group meets monthly to discuss macro themes, positioning, and strategy.

The current workflow is broken in specific, measurable ways:

- **Information decay:** A valuable Pozsar piece shared at 11pm is buried under 30 messages by morning. No searchability, no tagging, no retrieval.
- **Zero accountability:** Market views are expressed informally and never tracked. Nobody knows if the group's collective calls were right or wrong over 12 months.
- **No structure:** Monthly meetings are unstructured. No agenda, no thesis review, no systematic comparison of views across members.
- **Wasted signal:** The group's curation — what they choose to read and share — is itself a valuable signal that evaporates in chat entropy.

The group is leaking alpha through organizational friction. The knowledge exists. The experience exists. The infrastructure to capture and compound it does not.

---

## 2. The Thesis: Your Brain Is Not a Database

AI is collapsing the investment research value chain into three layers:

**Retrieval** — finding information. Google did this. LLMs do it better. Value approaching zero.

**Analysis** — processing and reasoning about information. This is what Claude does when you paste an article. Previously a high-value human skill. Value rapidly approaching zero.

**Sourcing (Taste)** — knowing what to look at in the first place. Knowing that *this* Pozsar letter matters and *that* sell-side note is noise. Knowing that the copper/gold ratio divergence is worth watching while ignoring 500 other charts. This is the irreducible human layer. AI can't tell you what to pay attention to because attention is a function of experience, judgment, and taste.

**Orchestration** is the multiplayer version: how do you combine the taste of multiple brains — each with different loading, different pattern recognition, different blind spots — into something more than the sum of its parts?

The Claims Engine captures the one thing AI can't replace (taste) and orchestrates it across multiple brains, learning from which claims resonate and which don't, compounding that signal over time.

---

## 3. The Core Innovation: Claims as Atomic Unit

The system is built around a single data primitive: the **Claim**.

A Claim is the smallest possible statement about markets that can be agreed with, disagreed with, or built upon. One sentence, never a paragraph. Specific, debatable, ideally falsifiable.

Examples:
- "Global liquidity bottomed in Q4 2025 and is now in expansion phase."
- "TSMC's capex guidance implies AI infrastructure spend is accelerating, not plateauing."
- "The BOJ will raise rates at least once more before mid-2026."
- "European gas infrastructure is a strategic asset the market is valuing at zero."

**The insight:** Most market views aren't born from someone sitting down to write "I am bullish Japan." They're born from engagement with external content. Someone drops an article. The system extracts discrete claims. A claim resonates. Members agree, disagree, add evidence. The claim organically becomes a group view without anyone formally creating one.

### Design Foundations

The data model draws from two proven knowledge frameworks:

- **Zettelkasten:** Atomic units of thought, no predetermined structure, meaning emerges from connections. You don't organize first and think later. You think first and organization reveals itself.
- **Citation Graphs:** Every unit supports, challenges, or extends another. Importance is revealed by how many other units reference it, not declared by the author.

### How Claims Enter the System

| Path | How It Works | Example |
|------|-------------|---------|
| Content Ingestion | Someone shares a link. System extracts 3–6 Claims automatically. | Kuppy blog → 4 claims about European energy equities |
| Member-Originated | A member types an original thought via `/claim` command. | "European gas is pricing in a warm winter that's already over. Long TTF." |
| Emerged from Discussion | Counter-position during engagement becomes its own linked Claim. | Priya disagrees: "European utilities are deleveraging" → new counter-Claim |

### How Claims Grow

A Claim that nobody engages with fades. A Claim that gets engagement grows — more reactions, new evidence linked, other Claims reference it. A Claim that accumulates enough weight is what we'd traditionally call a "View" or "Thesis" — but it's never formally promoted. It becomes thick through organic engagement. The thickness is a spectrum, not a category.

---

## 4. The GitHub Model for Investment Views

The Claims Engine borrows structural patterns from GitHub — the social layer that transformed how developers collaborate on code. The key mappings:

| GitHub | Claims Engine | What It Does |
|--------|--------------|--------------|
| Repo | Thesis Cluster | Coherent body of work around a theme. Emergent, not created top-down. |
| Star | Agree | Lightweight endorsement. Social signal without deep engagement. |
| Issue | Challenge | "Here's a risk you haven't considered." Most valuable reaction type. |
| Pull Request | Disagree + Counter-Claim | Proposed alternative with evidence. Group evaluates. |
| Commit History | Conviction Arc | Every change timestamped. History of evolution often more valuable than current state. |
| Contribution Graph | Member Engagement Profile | Who's active, in what domains, how their contributions performed over time. |

### Where the GitHub Analogy Breaks

Code compiles or it doesn't. Market views don't have that luxury. A claim can be "right" but early. Two contradictory claims can both be correct at different time horizons. This means:

- A Disagree doesn't "reject" the original. Both Claims coexist. The market eventually resolves which was closer, but resolution may take months.
- There's no "merge." Thesis clusters aren't resolved by accepting one PR. They evolve as evidence accumulates and the group's understanding deepens.

### What Makes This Neither GitHub Nor Roam/Obsidian

Three properties in combination that no existing tool has:

1. **Multiplayer with structured disagreement.** Not commenting (unstructured). Not editing (overwriting). Positional engagement — declaring where you stand relative to a specific assertion.
2. **Domain-aware with outcome tracking.** The system knows what a market claim is. It tracks referenced assets, monitors kill criteria, measures thesis performance. The graph interacts with reality via market data.
3. **Time as a first-class dimension.** Claims have staleness, catalyst dates, conviction arcs plotted against price action. Time-decay, catalyst-driven resurgence, and temporal weighting are core properties, not afterthoughts.

---

## 5. The Engagement Model

### Reactions

| Reaction | Meaning | System Behavior |
|----------|---------|----------------|
| 👍 Agree | I share this view. | Strengthens Claim weight. Contributes to consensus detection. |
| 👎 Disagree | I see this differently. | Prompts for brief reason. Counter-view may become linked counter-Claim. |
| ❓ Challenge | Here's a risk or question. | Logged as open question. Most valuable reaction type. |
| 👀 Watch | No view, but tracking. | Claim appears in watchlist. No weight impact. |

### Conviction System (Post-MVP)

In V1, engagement *is* conviction. When the group naturally wants to differentiate "yeah I agree" from "this is my highest conviction idea," a four-tier system layers on:

- **Monitoring:** Interesting, watching, not acting.
- **Leaning:** Have an opinion, might have a small position.
- **Convicted:** High confidence, meaningful position, done the work.
- **Max Conviction:** Best risk/reward in the market. Limited to 2 per member. Requires kill criteria.

---

## 6. The Knowledge Graph

Claims, evidence, members, assets, and themes form a knowledge graph. Intelligence lives in the connections.

**Node Types:** Claims (thin to thick), Evidence (articles, videos, data, notes), Members, Assets (tickers, indices, rates), Themes (emergent clusters).

**Key Relationships:**
- **supports / contradicts:** Claim or Evidence supports or challenges another Claim.
- **depends_on:** One Claim's validity requires another to hold. Most powerful for risk management — if B is invalidated, system alerts A's supporters.
- **supersedes:** New Claim replaces older one with refined thesis.
- **relates_to:** Claim references a specific Asset, enabling price tracking from creation date.

Over 12 months, a group of 5 builds ~2,000–3,000 Claims with tens of thousands of edges. That graph is the group's collective brain — unreplicable because it requires those specific people making those specific judgments over that specific period.

---

## 7. The Feed, Decay & Time

### Feed Ranking

Not reverse-chronological. Not algorithmic. Relevance-weighted with decay.

Signals (positive): recency of last activity, conviction level, catalyst proximity, engagement volume, controversy (Disagrees surface *higher*).

Signals (negative): staleness (overdue for review), low engagement.

### Decay Algorithm

Borrows from Twitter's trending mechanics: velocity of engagement matters more than total volume. A Claim with 3 Agrees in 24 hours is more prominent than one with 5 Agrees over 2 weeks.

`prominence = f(engagement_velocity, total_engagement, catalyst_proximity, controversy_score) × decay(time_since_last_activity)`

Decay drops exponentially after ~2 weeks of silence. But **catalyst-driven resurgence** overrides decay — a BOJ-related Claim auto-resurfaces as the meeting date approaches.

### Staleness Rules

Claims with no engagement for 2–3 weeks dim visually. After 90 days without review, they auto-archive. Never deleted — still in graph, searchable, linkable, but out of active feed. Monthly meeting pre-sweep: still relevant, or has the world moved on?

---

## 8. The Three Modes

### Mode 1: Private Group (Primary — Build This First)

Five known experts, high trust, structured engagement, sovereign graph. Only what the group deliberately ingests enters the system. The taste is curated.

**This is the product.** Real pain, concrete solution, clear willingness to pay, moat that compounds over time.

Pricing: $50/month for a group of 5 (trivially splittable). Free tier for groups of 3 with limited history.

### Mode 2: Community Signal Overlay (Research Bet — Explore After Mode 1 Works)

Public content from subreddits (r/SecurityAnalysis, r/bonds, r/econmonitor) gets claim-extracted and tracked. Community engagement (upvotes, comments) is mapped to claim-level signals through NLP.

The community doesn't use the Claims Engine directly. The Claims Engine uses the community as a quantified signal source.

What this enables:
- "What does r/SecurityAnalysis actually believe about CRE risk?" — decomposed into atomic claims with agreement rates.
- **High-taste user identification** — users whose claims consistently get community agreement and have good outcome track records, identified purely by data, not credentials.
- **Community as contrarian indicator** — r/wallstreetbets consensus calls at high conviction are wrong 65% of the time. That's a usable signal.
- **Community claims as input to private groups** — "This week's highest-velocity claim on r/SecurityAnalysis conflicts with Vikram's active thesis. Review?"

**Important:** This is a hypothesis, not a validated product. It becomes a product only if claim-level extraction from community data produces demonstrably useful signals. Build Mode 1 first. Explore Mode 2 with data.

### Mode 3: Community-Native (Long-Term Vision)

A community uses the Claims Engine as their primary engagement surface instead of Reddit. Structured reactions from the start. Highest signal quality. Hardest to achieve (requires user migration).

This is a future possibility, not a near-term plan.

---

## 9. Methodology (Separate Document)

The domain methodology is the single most important differentiator. Treated as a separate workstream.

### Three Layers

**Layer 1: Claim Taxonomy (written upfront).** How FICC professionals categorize market views — not by asset class but by claim type: macro regime calls, relative value, flow/positioning, policy event, credit/contagion, carry/structure. Must mirror how experienced traders actually parse information.

**Layer 2: Source Credibility Framework (written upfront).** Not just reputation — what kind of claims each source is credible for. Michael Howell on liquidity: tier-1. Same person on individual equity picks: less so. Sell-side on positioning data: credible. Sell-side on direction: often wrong.

**Layer 3: Revealed Group Biases (learned over time).** After 6+ months of engagement: "Your group agreed with 85% of India growth claims but only 40% of China claims." System holds up a mirror. Feeds back into methodology refinement.

### The ML Path

The methodology will evolve from a system prompt (v1) to a trained ML model (v2):

- Use Claude to generate labeled training data (article → claims with taxonomy tags).
- Fine-tune a claim extraction model on financial content, trained on examples of "good extraction" as judged by group engagement patterns.
- This is the same architecture as the NBFC credit signal pipeline (17,000+ labeled articles), applied to claim extraction instead of credit deterioration scoring.
- **Cross-genre portability:** The graph infrastructure, engagement model, and decay algorithm are domain-agnostic. Only the extraction model needs retraining per vertical. Finance is vertical #1.

This document is the 8-hour investment the Ideation Stress Test prescribes. It cannot be delegated to AI. It requires articulating the methodology that took 15+ years in FICC to develop.

---

## 10. Network Effects & Defensibility (Separate Document)

Core arguments to be stress-tested in dedicated workstream:

- **Intra-group network effect:** More engagement by this specific group → more value for this specific group. Every reaction is training data unique to this group's mental model.
- **The sourcing thesis:** AI collapses analysis and retrieval. Sourcing (taste) remains scarce. The group's curation is the signal the system captures.
- **Switching cost through intelligence:** Moving tools means losing the trained model of the group's own collective thinking. Accumulated intellectual capital as moat.
- **Anti-network-effects as feature:** Sovereign groups. No cross-group aggregation. Privacy is the selling point.
- **Community overlay as second-order effect:** Public community data as quantified signal feeds, accessible to private groups. Potentially changes the entire defensibility argument.

---

## 11. Stress Test Scorecard

Applying the Ideation Stress Test (7 tests + Channel test). Scores reflect Mode 1 (private group product) at current state and target state.

| Test | Now | Target | What Gets Us There |
|------|-----|--------|-------------------|
| Claude Chat | 1 | 2 | Graph as context window. New claims extracted against group's 200+ active claims. |
| Deliverable | 1 | 2 | Monthly IC report: professional doc with thesis tracking, catalyst calendar, post-mortems. |
| Domain Methodology | 0 | 2 | methodology.md → trained ML extraction model. FICC-specific taxonomy, source credibility. SEPARATE DOCUMENT. |
| Processing Time | 0 | 2 | Thesis Assessment agent: 2–3 min deep analysis. Weekly/monthly digest generation. |
| Replacement Cost | 0 | 2 | Replaces research analyst function (~$80–150K/yr). Thesis P&L, risk concentration, source ROI. |
| Multi-Source Cross-Reference | 0 | 2 | Text claims + market data + engagement patterns + catalyst calendar + community signals. |
| Future Model | 1 | 2 | Chart/image claim extraction, meeting transcription, long-context graph reasoning. |
| Channel | 0 | 2 | RSS/Substack auto-ingestion. Community overlay. Data triggers claims, not humans. |
| **TOTAL** | **3/16** | **16/16** | |

---

## 12. Phased Build Plan

### Phase 0: Foundation ✅ DONE

Telegram bot "Raju" (@desi_punters_bot) is live. URL detection, YouTube transcript extraction (youtube-transcript-api + oEmbed titles), article extraction (trafilatura), claim extraction via Claude Sonnet API, inline reaction buttons (Agree/Disagree/Challenge/Watch) per claim. In-memory storage. Single bot.py, polling mode.

### Phase 1: Persistence & Domain Methodology

*Stress test impact: Methodology 0→2, Multi-Source 0→1*

- **Postgres database:** Claims, Reactions, Sources, Claim-links tables. Supabase or Neon. Reactions persist across restarts.
- **methodology.md:** FICC-specific claim taxonomy, source credibility framework. Becomes system prompt for extraction. SEPARATE WORKSTREAM.
- **Disagree reply capture:** Counter-views stored as linked counter-Claims.
- **Claim cross-linking:** New claims checked against existing claims for semantic overlap. System suggests links.
- **/claims command:** Active claims with reaction counts in Telegram. Seed of web view.

### Phase 2: Podcast Support & Autonomous Ingestion

*Stress test impact: Channel 0→2*

- **Podcast pipeline:** RSS feed → audio download → Whisper (Groq API) → segmentation (strip banter/ads) → claim extraction per segment.
- **RSS/feed auto-ingestion:** Group configures source watchlist. System polls every few hours. Only high-relevance claims surfaced.
- **Weekly digest:** Auto-posted. Claims entered, highest engagement, approaching staleness, emerging clusters.

### Phase 3: Market Data & Web View

*Stress test impact: Multi-Source 1→2, Replacement 0→1, Claude Chat 1→2*

- **Market data layer:** yfinance (free). Auto-track assets referenced in claims. Sparklines on claim cards. Kill criteria monitoring.
- **Web view (parallel with Telegram):** React frontend, same Postgres backend. Two interaction modes, one brain. Feed with relevance-weighted decay. Cluster visualization.
- **URL input on web:** Simple paste-URL for ingestion outside Telegram. PWA for mobile.
- **Decay algorithm:** Twitter-trending-style velocity weighting with catalyst-driven resurgence.

### Phase 4: The Co-Pilot & IC Report

*Stress test impact: Processing Time 0→2, Replacement 1→2, Deliverable 1→2*

- **Monthly IC report:** Professional document — thesis clusters, evidence chains, contested views, catalyst calendar, closed views with post-mortems, "what we missed" section.
- **Thesis Assessment agent:** Deep analysis with visible progress on high-engagement claims. Supporting evidence, counter-evidence, market data, historical analogs, devil's advocate. 2–3 minutes of visible work.
- **Thesis P&L attribution:** Connect claims to asset performance over time.
- **Risk concentration alerts:** "4 of 5 active theses depend on the Fed cutting."
- **Source ROI tracking:** Which sources produce claims that perform well over time?

### Phase 5: Community Signal Layer (Mode 2 — Research)

*Stress test impact: Multi-Source +1, Channel +1*

- **Reddit/community ingestion:** Claim extraction from public subreddit posts. Map comment engagement to claim-level signals.
- **Community taste scoring:** Identify high-taste users by track record (agreement rates + outcome data).
- **Community-to-private bridge:** Surface community claims that conflict with or support active private group theses.
- **Contrarian indicator:** Community consensus as a quantified signal with measured historical accuracy.
- **Note:** Only pursue after Mode 1 is validated. This is a research bet.

### Phase 6: ML-Trained Extraction & Future Model Bets

*Stress test impact: Methodology 2→2 (deepens), Future Model 1→2*

- **Trained claim extraction model:** Fine-tune on labeled data (article → claims with taxonomy tags), using group engagement as quality signal.
- **Cross-genre portability:** Same graph infra, new extraction model per vertical. Finance first, then legal, policy, medical research.
- **Image/chart processing:** Chart screenshots → claim extraction via Claude Vision.
- **Meeting transcription:** Record monthly call → Whisper → claim extraction from multi-speaker discussion.
- **Long-context graph reasoning:** Feed 500+ claims as context for novel insight generation.

---

## 13. Technical Architecture

### Current Stack (Phase 0)

| Component | Technology |
|-----------|-----------|
| Bot Framework | python-telegram-bot (polling mode) |
| LLM | Claude Sonnet 4.5 via Anthropic API |
| Article Extraction | trafilatura (bare_extraction) |
| YouTube Transcripts | youtube-transcript-api + oEmbed |
| Storage | In-memory dict (→ Postgres in Phase 1) |
| Config | .env (BOT_TOKEN, ANTHROPIC_API_KEY) |

### Target Stack (Phase 3+)

| Component | Technology |
|-----------|-----------|
| Backend API | Python / FastAPI |
| Database | Supabase (Postgres) |
| Frontend | React (web view + PWA) |
| Ingestion | Telegram bot + RSS poller + web URL input |
| Transcription | Whisper via Groq API |
| Market Data | yfinance (free) → premium feed later |
| Hosting | Render or Railway (~$15–20/month) |
| LLM Costs | ~$0.01–0.05 per article. <$15/month at 10/day |

**Total running cost: under $50/month for a group of 5.**

---

## 14. What We Are NOT Building

- **Not a fund.** No pooled capital, no allocation authority, no compliance infrastructure. Views, not portfolios.
- **Not a social network.** No discovery, no trending, no cross-group anything. Each group is sovereign.
- **Not a Bloomberg terminal.** Market data enriches claims; doesn't try to be a data platform.
- **Not a trading system.** No execution. IBKR integration (if pursued) is read-only.
- **Not a chatbot.** Value is in persistent graph and trained engagement, not single conversations.
- **Not Roam/Obsidian.** Single-player knowledge tools are structurally indifferent to content. This is multiplayer, domain-aware, outcome-tracked, and time-weighted.
- **Not Reddit.** Reddit captures signal at the wrong granularity (post-level, not claim-level), has no memory across time, and weights all engagement equally regardless of source quality.

---

## 15. The Meme Check

The abstract pitch — "orchestration layer for collective expert taste" — sounds like a meme company. The concrete pitch is not:

**"Investment groups share articles on WhatsApp and forget everything by morning. We extract the specific claims, let them agree or disagree, track which calls were right, and over time tell them what they're good at and where they're blind. $50/month."**

Mode 1 (private groups) is a real product with real pain and real willingness to pay. Mode 2 (community overlay) is a research hypothesis. Mode 3 (community-native platform) is a long-term vision. Stay disciplined: build Mode 1 first. The philosophical thesis guides strategy. It's not the sales pitch.

---

## 16. Immediate Next Steps

| # | Action | Owner | Timeline |
|---|--------|-------|----------|
| 1 | Test Raju bot live with 1–2 group members | Spiff | This week |
| 2 | Begin methodology.md (claim taxonomy + source framework) | Spiff | Week 1–2 |
| 3 | Set up Postgres (Supabase). Migrate from in-memory. | Spiff / Claude Code | Week 2 |
| 4 | Capture disagree replies as linked counter-Claims | Spiff / Claude Code | Week 2–3 |
| 5 | Integrate methodology.md as system prompt | Spiff / Claude Code | Week 3 |
| 6 | Build /claims command | Spiff / Claude Code | Week 3–4 |
| 7 | Present to full group at monthly meeting | Spiff | Month 1 IC |

---

*The domain knowledge is the asset. The problem scope determines whether it's a calculator or a product. The group's engagement — their accumulated, trained, revealed preferences over months of use — is the moat no competitor can replicate.*

*Version 2.0 | Updated March 2026 | Incorporates GitHub model, community signal layer, taste/orchestration thesis, ML methodology path, meme check.*
