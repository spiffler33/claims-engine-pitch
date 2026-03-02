import { CLAIMS, CLUSTERS, MEMBERS, MEMBER_PROFILES, TAXONOMY_TAGS } from '../data/mockData'
import Sparkline from './Sparkline'
import Avatar from './Avatar'

export default function DigestView({ onSelectClaim }) {
  // Active theses = clusters sorted by heat
  const activeTheses = [...CLUSTERS].sort((a, b) => b.heat - a.heat)

  // Contested views = claims with most disagrees
  const contested = [...CLAIMS]
    .filter(c => c.reactions.disagree.length > 0)
    .sort((a, b) => b.reactions.disagree.length - a.reactions.disagree.length)
    .slice(0, 3)

  // Upcoming catalysts
  const catalysts = CLAIMS
    .filter(c => c.catalystDate)
    .sort((a, b) => new Date(a.catalystDate) - new Date(b.catalystDate))

  // Stale/aging claims for review
  const forReview = CLAIMS.filter(c => c.staleness === 'aging' || c.staleness === 'stale')

  // Mock closed views
  const closedViews = [
    {
      text: 'Fed will cut 3+ times in 2025.',
      outcome: 'Correct',
      detail: 'Fed cut 3x in 2025 (Sep, Nov, Dec). SPX rallied 12% from Sep low.',
      supporters: ['ashish', 'udit'],
      asset: 'SPX',
      performance: '+12.3%',
    },
    {
      text: 'China property stimulus will reflate HK equities in 2H25.',
      outcome: 'Wrong',
      detail: 'HSI flat despite multiple stimulus rounds. Structural outflows continued.',
      supporters: ['anubhav'],
      asset: 'HSI',
      performance: '-3.8%',
    },
  ]

  return (
    <div className="animate-fadeIn max-w-5xl">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <h2 className="text-lg font-semibold text-zinc-100">Monthly IC Report</h2>
          <span className="text-xs text-zinc-500 font-mono">March 2026</span>
        </div>
        <p className="text-xs text-zinc-500">
          Investment committee digest — active theses, contested views, catalyst calendar, and post-mortems.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Active Theses */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-5">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-4">Active Thesis Clusters</h3>
            <div className="space-y-4">
              {activeTheses.map(cluster => {
                const claims = cluster.claimIds.map(id => CLAIMS.find(c => c.id === id)).filter(Boolean)
                const totalAgree = claims.reduce((s, c) => s + c.reactions.agree.length, 0)
                const totalDisagree = claims.reduce((s, c) => s + c.reactions.disagree.length, 0)
                const heatColor = cluster.heat > 0.8 ? 'text-red-400' : cluster.heat > 0.6 ? 'text-amber-400' : 'text-zinc-500'

                return (
                  <div key={cluster.id} className="border-b border-zinc-800/50 pb-4 last:border-0 last:pb-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-medium text-zinc-200">{cluster.name}</h4>
                      <span className={`text-[10px] font-mono ${heatColor}`}>
                        heat: {Math.round(cluster.heat * 100)}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 mb-2">{cluster.theme}</p>
                    <div className="flex items-center gap-4 text-[11px]">
                      <span className="text-zinc-500">{claims.length} claims</span>
                      <span className="text-green-400">👍 {totalAgree}</span>
                      <span className="text-red-400">👎 {totalDisagree}</span>
                      {totalDisagree > 0 && (
                        <span className="px-1.5 py-0.5 bg-red-500/10 text-red-400 rounded text-[10px]">
                          Contested
                        </span>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Contested Views */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-5">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-4">Most Contested Views</h3>
            <div className="space-y-3">
              {contested.map(claim => {
                const tag = TAXONOMY_TAGS[claim.taxonomy]
                const agree = claim.reactions.agree
                const disagree = claim.reactions.disagree
                return (
                  <div
                    key={claim.id}
                    onClick={() => onSelectClaim(claim.id)}
                    className="p-3 bg-zinc-800/40 rounded-md hover:bg-zinc-800 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span
                        className="px-1.5 py-0.5 text-[9px] font-medium rounded uppercase"
                        style={{ backgroundColor: tag.color + '18', color: tag.color }}
                      >
                        {tag.label}
                      </span>
                      <span className="text-xs text-zinc-500 font-mono">{claim.asset}</span>
                    </div>
                    <p className="text-sm text-zinc-300 mb-2">{claim.text}</p>
                    <div className="flex items-center gap-4 text-[11px]">
                      <div className="flex items-center gap-1">
                        <span className="text-green-400">For:</span>
                        {agree.map(m => <span key={m} className="text-zinc-400">{MEMBERS[m].name}</span>)}
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-red-400">Against:</span>
                        {disagree.map(m => <span key={m} className="text-zinc-400">{MEMBERS[m].name}</span>)}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Closed Views (Post-Mortems) */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-5">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-4">Closed Views — Post-Mortems</h3>
            <div className="space-y-3">
              {closedViews.map((view, i) => (
                <div key={i} className="p-3 bg-zinc-800/40 rounded-md">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                      view.outcome === 'Correct' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
                    }`}>
                      {view.outcome}
                    </span>
                    <span className="text-xs text-zinc-500 font-mono">{view.asset} {view.performance}</span>
                  </div>
                  <p className="text-sm text-zinc-300 mb-1">{view.text}</p>
                  <p className="text-xs text-zinc-500 mb-2">{view.detail}</p>
                  <div className="flex items-center gap-1 text-[11px] text-zinc-500">
                    <span>Supporters:</span>
                    {view.supporters.map(m => (
                      <Avatar key={m} memberId={m} size="xs" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Catalyst Calendar */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Catalyst Calendar</h3>
            <div className="space-y-2.5">
              {catalysts.map(claim => {
                const now = new Date('2026-03-02')
                const target = new Date(claim.catalystDate)
                const days = Math.ceil((target - now) / 86400000)
                const urgency = days <= 14 ? 'text-red-400' : days <= 30 ? 'text-amber-400' : 'text-zinc-500'
                return (
                  <div
                    key={claim.id}
                    onClick={() => onSelectClaim(claim.id)}
                    className="cursor-pointer hover:bg-zinc-800/50 p-2 rounded transition-colors"
                  >
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-xs text-zinc-300 font-medium">{claim.catalystLabel}</span>
                      <span className={`text-[10px] font-mono ${urgency}`}>{days}d</span>
                    </div>
                    <div className="text-[10px] text-zinc-600 font-mono">{claim.catalystDate}</div>
                    <div className="text-[10px] text-zinc-500 truncate mt-0.5">
                      → {claim.text.slice(0, 60)}...
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Needs Review */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Needs Review</h3>
            <p className="text-[10px] text-zinc-600 mb-2">Claims aging without recent engagement</p>
            <div className="space-y-1.5">
              {forReview.map(claim => (
                <div
                  key={claim.id}
                  onClick={() => onSelectClaim(claim.id)}
                  className="text-xs text-zinc-400 hover:text-zinc-200 cursor-pointer py-1.5 border-b border-zinc-800/50 last:border-0"
                >
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    <span className="text-zinc-300 truncate">{claim.text.slice(0, 70)}...</span>
                  </div>
                  <span className="text-[10px] text-zinc-600">Last activity: {claim.lastActivity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Member Engagement Summary */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Member Engagement</h3>
            <div className="space-y-2">
              {Object.entries(MEMBER_PROFILES)
                .sort(([, a], [, b]) => b.totalReactions - a.totalReactions)
                .map(([id, profile]) => (
                  <div key={id} className="flex items-center gap-2">
                    <Avatar memberId={id} size="xs" />
                    <span className="text-xs text-zinc-400 flex-1">{MEMBERS[id].name}</span>
                    <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${(profile.totalReactions / 20) * 100}%`,
                          backgroundColor: MEMBERS[id].color,
                        }}
                      />
                    </div>
                    <span className="text-[10px] text-zinc-600 font-mono w-5 text-right">{profile.totalReactions}</span>
                  </div>
                ))}
            </div>
          </div>

          {/* Risk Concentration */}
          <div className="bg-zinc-900 border border-amber-500/20 rounded-lg p-4">
            <h3 className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-2">Risk Concentration Alert</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              3 of 6 active thesis clusters depend on central bank policy direction (BOJ, RBI, Fed).
              A coordinated hawkish surprise would impact 60% of active views.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
