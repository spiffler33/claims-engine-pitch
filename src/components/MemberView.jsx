import { MEMBERS, MEMBER_PROFILES, CLAIMS, TAXONOMY_TAGS } from '../data/mockData'
import Avatar from './Avatar'

export default function MemberView({ onSelectMember, selectedMember, onSelectClaim }) {
  if (selectedMember) {
    return <MemberDetail memberId={selectedMember} onSelectClaim={onSelectClaim} />
  }

  return (
    <div className="animate-fadeIn grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {Object.entries(MEMBERS).map(([id, member]) => (
        <MemberCard key={id} memberId={id} member={member} onClick={() => onSelectMember(id)} />
      ))}
    </div>
  )
}

function MemberCard({ memberId, member, onClick }) {
  const profile = MEMBER_PROFILES[memberId]

  // Domain chart — simple bar chart
  const maxDomain = Math.max(...Object.values(profile.domains))

  return (
    <div
      onClick={onClick}
      className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 cursor-pointer hover:border-zinc-700 transition-colors"
    >
      <div className="flex items-center gap-3 mb-4">
        <Avatar memberId={memberId} size="lg" />
        <div>
          <div className="text-sm font-semibold text-zinc-200">{member.name}</div>
          <div className="text-xs text-zinc-500">{profile.claimsAuthored} claims authored · {profile.totalReactions} reactions</div>
        </div>
      </div>

      {/* Domain bars */}
      <div className="space-y-1.5 mb-4">
        {Object.entries(profile.domains)
          .filter(([, v]) => v > 0)
          .sort(([, a], [, b]) => b - a)
          .slice(0, 4)
          .map(([domain, count]) => {
            const tag = TAXONOMY_TAGS[domain]
            const width = `${(count / maxDomain) * 100}%`
            return (
              <div key={domain} className="flex items-center gap-2">
                <span className="text-[10px] text-zinc-500 w-20 shrink-0 text-right">{tag?.label || domain}</span>
                <div className="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width, backgroundColor: tag?.color || '#666' }}
                  />
                </div>
                <span className="text-[10px] text-zinc-600 w-4">{count}</span>
              </div>
            )
          })}
      </div>

      {/* Stats row */}
      <div className="flex items-center justify-between text-[10px] text-zinc-500">
        <span>Agreement rate: <span className="text-zinc-300 font-mono">{Math.round(profile.agreementRate * 100)}%</span></span>
        <span>Watchlist: {profile.watchlist.length}</span>
      </div>
    </div>
  )
}

function MemberDetail({ memberId, onSelectClaim }) {
  const member = MEMBERS[memberId]
  const profile = MEMBER_PROFILES[memberId]
  const maxDomain = Math.max(...Object.values(profile.domains))
  const watchlistClaims = profile.watchlist.map(id => CLAIMS.find(c => c.id === id)).filter(Boolean)
  const authoredClaims = CLAIMS.filter(c => c.author === memberId)

  return (
    <div className="animate-fadeIn max-w-4xl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Avatar memberId={memberId} size="lg" />
        <div>
          <h2 className="text-xl font-semibold text-zinc-100">{member.name}</h2>
          <div className="text-xs text-zinc-500 mt-0.5">
            {profile.claimsAuthored} claims authored · {profile.totalReactions} total reactions · {Math.round(profile.agreementRate * 100)}% agreement rate
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Domain engagement */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Domain Engagement</h3>
            <div className="space-y-2">
              {Object.entries(profile.domains)
                .sort(([, a], [, b]) => b - a)
                .map(([domain, count]) => {
                  const tag = TAXONOMY_TAGS[domain]
                  const width = `${(count / maxDomain) * 100}%`
                  return (
                    <div key={domain} className="flex items-center gap-2">
                      <span className="text-xs text-zinc-400 w-28 shrink-0 text-right">{tag?.label || domain}</span>
                      <div className="flex-1 h-3 bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{ width, backgroundColor: tag?.color || '#666' }}
                        />
                      </div>
                      <span className="text-xs text-zinc-500 font-mono w-5">{count}</span>
                    </div>
                  )
                })}
            </div>
          </div>

          {/* Authored claims */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Authored Claims</h3>
            <div className="space-y-2">
              {authoredClaims.map(claim => {
                const tag = TAXONOMY_TAGS[claim.taxonomy]
                return (
                  <div
                    key={claim.id}
                    onClick={() => onSelectClaim(claim.id)}
                    className="flex items-center gap-2 p-2.5 rounded-md bg-zinc-800/40 hover:bg-zinc-800 cursor-pointer transition-colors"
                  >
                    <span
                      className="px-1.5 py-0.5 text-[9px] font-medium rounded uppercase shrink-0"
                      style={{ backgroundColor: tag.color + '18', color: tag.color }}
                    >
                      {tag.label}
                    </span>
                    <span className="text-xs text-zinc-300 truncate flex-1">{claim.text}</span>
                    <span className="text-[10px] text-zinc-600 shrink-0">
                      👍{claim.reactions.agree.length} 👎{claim.reactions.disagree.length}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Recent activity */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Recent Activity</h3>
            <div className="space-y-2">
              {profile.recentActivity.map((act, i) => {
                const claim = CLAIMS.find(c => c.id === act.claimId)
                const actionColors = {
                  authored: 'text-blue-400',
                  agreed: 'text-green-400',
                  disagreed: 'text-red-400',
                  challenged: 'text-amber-400',
                }
                return (
                  <div key={i} className="flex items-start gap-2 text-xs">
                    <span className="text-zinc-600 font-mono shrink-0 w-20">{act.date}</span>
                    <span className={`capitalize shrink-0 w-16 ${actionColors[act.action]}`}>{act.action}</span>
                    <span
                      className="text-zinc-400 truncate cursor-pointer hover:text-zinc-200"
                      onClick={() => onSelectClaim(act.claimId)}
                    >
                      {claim?.text || `Claim #${act.claimId}`}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Top themes */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Top Themes</h3>
            <div className="space-y-1.5">
              {profile.topThemes.map((theme, i) => (
                <div key={theme} className="flex items-center gap-2 text-xs">
                  <span className="text-zinc-600">{i + 1}.</span>
                  <span className="text-zinc-300">{theme}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Watchlist */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Active Watchlist</h3>
            <div className="space-y-1.5">
              {watchlistClaims.map(claim => (
                <div
                  key={claim.id}
                  onClick={() => onSelectClaim(claim.id)}
                  className="text-xs text-zinc-400 hover:text-zinc-200 cursor-pointer truncate py-1"
                >
                  👀 {claim.text}
                </div>
              ))}
            </div>
          </div>

          {/* Agreement rate visual */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Agreement Rate</h3>
            <div className="relative h-3 bg-zinc-800 rounded-full overflow-hidden mb-1">
              <div
                className="h-full bg-green-500 rounded-full"
                style={{ width: `${profile.agreementRate * 100}%` }}
              />
            </div>
            <div className="text-xs text-zinc-500">
              Agrees with group consensus <span className="text-zinc-300 font-mono">{Math.round(profile.agreementRate * 100)}%</span> of the time
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
