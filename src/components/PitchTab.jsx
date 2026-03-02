export default function PitchTab() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 animate-fadeIn">
      {/* Hero */}
      <section className="mb-16">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3">The Claims Engine</h1>
        <p className="text-lg text-zinc-400 mb-6">
          An orchestration layer for collective expert taste.
        </p>
        <div className="flex flex-wrap gap-2 text-sm text-zinc-500">
          {['Ashish', 'Udit', 'Sanjeev', 'Anubhav', 'Spiff'].map(name => (
            <span key={name} className="px-3 py-1 bg-zinc-900 rounded-full border border-zinc-800">
              {name}
            </span>
          ))}
        </div>
      </section>

      {/* The Problem */}
      <Section title="The Problem">
        <p className="mb-4">
          Five experienced FICC professionals share articles, YouTube videos, podcasts, and original market views across WhatsApp daily.
          Collectively managing north of $5M in personal capital across IBKR and India-domiciled investments.
        </p>
        <p className="mb-4">The current workflow is broken in specific, measurable ways:</p>
        <ul className="space-y-3">
          <BulletPoint
            label="Information decay"
            text="A valuable Pozsar piece shared at 11pm is buried under 30 messages by morning. No searchability, no tagging, no retrieval."
          />
          <BulletPoint
            label="Zero accountability"
            text="Market views are expressed informally and never tracked. Nobody knows if the group's collective calls were right or wrong over 12 months."
          />
          <BulletPoint
            label="No structure"
            text="Monthly meetings are unstructured. No agenda, no thesis review, no systematic comparison of views across members."
          />
          <BulletPoint
            label="Wasted signal"
            text="The group's curation — what they choose to read and share — is itself a valuable signal that evaporates in chat entropy."
          />
        </ul>
        <p className="mt-4 text-zinc-400 italic">
          The group is leaking alpha through organizational friction. The knowledge exists. The experience exists. The infrastructure to capture and compound it does not.
        </p>
      </Section>

      {/* The Solution */}
      <Section title="The Solution: Claims as Atomic Unit">
        <p className="mb-4">
          A <strong className="text-zinc-100">Claim</strong> is the smallest possible statement about markets that can be agreed with,
          disagreed with, or built upon. One sentence. Specific. Debatable. Ideally falsifiable.
        </p>
        <div className="space-y-2 mb-6">
          {[
            '"The BOJ will raise rates at least once more before mid-2026."',
            '"TSMC\'s capex guidance implies AI infra spend is accelerating, not plateauing."',
            '"India NBFC stress is building quietly — microfinance NPAs are the canary."',
            '"European gas infrastructure is a strategic asset the market is valuing at zero."',
          ].map((claim, i) => (
            <div key={i} className="px-4 py-2.5 bg-zinc-900 rounded-lg border border-zinc-800 text-sm text-zinc-300 font-mono">
              {claim}
            </div>
          ))}
        </div>
        <p className="mb-4">
          Most market views aren't born from formal analysis. They emerge from engagement with content.
          Someone drops an article. The system extracts discrete claims. A claim resonates.
          Members agree, disagree, add evidence. The claim organically becomes a group view.
        </p>
        <h3 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider mb-3 mt-6">Four Reaction Types</h3>
        <div className="grid grid-cols-2 gap-3">
          <ReactionCard emoji="👍" label="Agree" desc="I share this view." color="text-green-400" />
          <ReactionCard emoji="👎" label="Disagree" desc="I see this differently. Prompts counter-claim." color="text-red-400" />
          <ReactionCard emoji="❓" label="Challenge" desc="Here's a risk you haven't considered." color="text-amber-400" />
          <ReactionCard emoji="👀" label="Watch" desc="No view, but tracking this." color="text-violet-400" />
        </div>
      </Section>

      {/* The GitHub Model */}
      <Section title="The GitHub Model for Investment Views">
        <p className="mb-6">
          We borrow structural patterns from GitHub — the social layer that transformed how developers collaborate on code.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-500">
                <th className="text-left py-2 pr-4 font-medium">GitHub</th>
                <th className="text-left py-2 pr-4 font-medium">Claims Engine</th>
                <th className="text-left py-2 font-medium">Purpose</th>
              </tr>
            </thead>
            <tbody className="text-zinc-300">
              <TableRow cells={['Star', 'Agree', 'Lightweight endorsement. Social signal.']} />
              <TableRow cells={['Issue', 'Challenge', '"Here\'s a risk." Most valuable reaction.']} />
              <TableRow cells={['Pull Request', 'Disagree + Counter', 'Proposed alternative with evidence.']} />
              <TableRow cells={['Commit History', 'Conviction Arc', 'Every change timestamped.']} />
              <TableRow cells={['Repo', 'Thesis Cluster', 'Coherent body of work around a theme.']} />
              <TableRow cells={['Contribution Graph', 'Engagement Profile', 'Who\'s active, in what domains.']} />
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-zinc-500">
          The analogy breaks where it should: code compiles or it doesn't.
          Market views can be right but early. Two contradictory claims can both be correct at different time horizons.
        </p>
      </Section>

      {/* The Taste Thesis */}
      <Section title="The Taste Thesis">
        <p className="mb-4">AI is collapsing the investment research value chain into three layers:</p>
        <div className="space-y-4 mb-6">
          <TasteLayer
            label="Retrieval"
            desc="Finding information. Google did this. LLMs do it better."
            value="→ Zero"
          />
          <TasteLayer
            label="Analysis"
            desc="Processing and reasoning about information. Previously a high-value human skill."
            value="→ Zero"
          />
          <TasteLayer
            label="Sourcing (Taste)"
            desc="Knowing what to look at. Knowing this Pozsar letter matters and that sell-side note is noise."
            value="→ Irreducible"
            highlight
          />
        </div>
        <p className="text-zinc-400">
          <strong className="text-zinc-200">Orchestration</strong> is the multiplayer version: combining the taste of multiple brains —
          each with different loading, different pattern recognition, different blind spots — into something greater
          than the sum of its parts.
        </p>
        <p className="mt-3 text-zinc-400">
          The Claims Engine captures the one thing AI can't replace (taste) and orchestrates it across
          multiple brains, learning from which claims resonate and which don't, compounding that signal over time.
        </p>
      </Section>

      {/* What Raju Does Today */}
      <Section title="What Raju Does Today">
        <p className="mb-4 text-zinc-400">
          Telegram bot <span className="font-mono text-zinc-300">@desi_punters_bot</span> — live and working.
        </p>
        <ul className="space-y-2 text-sm">
          {[
            'Detects URLs shared in the group chat',
            'Extracts article text (trafilatura) and YouTube transcripts',
            'Sends content to Claude Sonnet → extracts 3-6 atomic claims',
            'Posts each claim with inline reaction buttons (Agree/Disagree/Challenge/Watch)',
            'Tracks engagement per claim, per member',
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-zinc-300">
              <span className="text-zinc-600 mt-0.5">▸</span>
              {item}
            </li>
          ))}
        </ul>
      </Section>

      {/* Where This Goes */}
      <Section title="Where This Goes">
        <div className="space-y-3">
          {[
            { phase: 'Phase 1', items: 'Persistent database. FICC-specific claim taxonomy. Cross-linking and counter-claims.' },
            { phase: 'Phase 2', items: 'Podcast ingestion via Whisper. RSS auto-ingestion. Weekly digest.' },
            { phase: 'Phase 3', items: 'Market data overlay (sparklines on claim cards). Web view with feed, clusters, member profiles. Decay algorithm.' },
            { phase: 'Phase 4', items: 'Monthly IC report. Thesis assessment agent. P&L attribution. Risk concentration alerts.' },
            { phase: 'Phase 5', items: 'Community signal layer — Reddit/Substack as quantified contrarian indicator.' },
          ].map(({ phase, items }) => (
            <div key={phase} className="flex gap-3 text-sm">
              <span className="text-zinc-500 font-mono shrink-0 w-20">{phase}</span>
              <span className="text-zinc-300">{items}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* What This Is NOT */}
      <Section title="What This Is NOT" last>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {[
            ['Not a fund', 'No pooled capital. Views, not portfolios.'],
            ['Not a social network', 'No discovery, no trending. Each group is sovereign.'],
            ['Not a Bloomberg terminal', 'Data enriches claims; this isn\'t a data platform.'],
            ['Not a chatbot', 'Value is in persistent graph, not conversations.'],
            ['Not Roam/Obsidian', 'Multiplayer, domain-aware, outcome-tracked.'],
            ['Not Reddit', 'Claim-level, not post-level. Memory over time.'],
          ].map(([label, desc]) => (
            <div key={label} className="flex items-start gap-2 text-sm py-1.5">
              <span className="text-red-400/70 mt-0.5 shrink-0">✕</span>
              <div>
                <span className="text-zinc-200 font-medium">{label}.</span>{' '}
                <span className="text-zinc-500">{desc}</span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Footer */}
      <footer className="mt-16 pt-8 border-t border-zinc-800 text-center text-xs text-zinc-600">
        Claims Engine — Internal Pitch — March 2026
      </footer>
    </div>
  )
}

function Section({ title, children, last }) {
  return (
    <section className={last ? 'mb-8' : 'mb-14'}>
      <h2 className="text-xl font-semibold tracking-tight mb-4 text-zinc-100">{title}</h2>
      <div className="text-sm text-zinc-400 leading-relaxed">{children}</div>
    </section>
  )
}

function BulletPoint({ label, text }) {
  return (
    <li className="flex items-start gap-2 text-sm">
      <span className="text-zinc-600 mt-0.5 shrink-0">▸</span>
      <div>
        <strong className="text-zinc-200">{label}:</strong>{' '}
        <span className="text-zinc-400">{text}</span>
      </div>
    </li>
  )
}

function ReactionCard({ emoji, label, desc, color }) {
  return (
    <div className="px-3 py-2.5 bg-zinc-900 rounded-lg border border-zinc-800">
      <div className={`text-sm font-medium ${color}`}>
        {emoji} {label}
      </div>
      <div className="text-xs text-zinc-500 mt-0.5">{desc}</div>
    </div>
  )
}

function TableRow({ cells }) {
  return (
    <tr className="border-b border-zinc-800/50">
      {cells.map((cell, i) => (
        <td key={i} className={`py-2 ${i < cells.length - 1 ? 'pr-4' : ''} ${i === 0 ? 'font-mono text-zinc-500' : ''}`}>
          {cell}
        </td>
      ))}
    </tr>
  )
}

function TasteLayer({ label, desc, value, highlight }) {
  return (
    <div className={`px-4 py-3 rounded-lg border ${highlight ? 'bg-blue-500/5 border-blue-500/20' : 'bg-zinc-900 border-zinc-800'}`}>
      <div className="flex items-center justify-between mb-1">
        <span className={`text-sm font-semibold ${highlight ? 'text-blue-400' : 'text-zinc-300'}`}>{label}</span>
        <span className={`text-xs font-mono ${highlight ? 'text-blue-400' : 'text-zinc-600'}`}>{value}</span>
      </div>
      <p className="text-xs text-zinc-500">{desc}</p>
    </div>
  )
}
