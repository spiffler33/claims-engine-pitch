import { CLAIMS, MEMBERS, TAXONOMY_TAGS } from '../data/mockData'
import Sparkline from './Sparkline'
import Avatar from './Avatar'

export default function ClaimDetail({ claimId, onSelectClaim, onBack }) {
  const claim = CLAIMS.find(c => c.id === claimId)
  if (!claim) return <div className="text-zinc-500">Claim not found.</div>

  const tag = TAXONOMY_TAGS[claim.taxonomy]
  const author = MEMBERS[claim.author]
  const linkedClaims = claim.linkedClaims?.map(id => CLAIMS.find(c => c.id === id)).filter(Boolean) || []

  const stalenessColors = { fresh: 'text-green-400', aging: 'text-amber-400', stale: 'text-red-400' }

  return (
    <div className="animate-fadeIn max-w-4xl">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span
            className="px-2 py-0.5 text-[11px] font-medium rounded uppercase tracking-wider"
            style={{ backgroundColor: tag.color + '18', color: tag.color }}
          >
            {tag.label}
          </span>
          <span className={`text-xs ${stalenessColors[claim.staleness]} capitalize`}>
            ● {claim.staleness}
          </span>
          {claim.catalystDate && (
            <span className="text-xs text-zinc-500 font-mono ml-1">
              ⏱ {claim.catalystLabel} — {claim.catalystDate}
            </span>
          )}
        </div>

        <h2 className="text-xl font-semibold text-zinc-100 leading-snug mb-3">
          {claim.text}
        </h2>

        <div className="flex items-center gap-3 text-xs text-zinc-500">
          <Avatar memberId={claim.author} size="sm" />
          <span className="text-zinc-300">{author.name}</span>
          <span className="text-zinc-700">·</span>
          <span>{claim.source.type === 'original' ? 'Original claim' : claim.source.title}</span>
          <span className="text-zinc-700">·</span>
          <span>{claim.date}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Reactions summary */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Reactions</h3>
            <div className="space-y-3">
              <ReactionRow label="Agree" emoji="👍" members={claim.reactions.agree} color="text-green-400" />
              <ReactionRow label="Disagree" emoji="👎" members={claim.reactions.disagree} color="text-red-400" />
              <ReactionRow label="Challenge" emoji="❓" members={claim.reactions.challenge} color="text-amber-400" />
              <ReactionRow label="Watch" emoji="👀" members={claim.reactions.watch} color="text-violet-400" />
            </div>
          </div>

          {/* Evidence chain */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Evidence Chain</h3>
            <div className="space-y-3">
              {claim.evidence.map((ev, i) => {
                const evAuthor = MEMBERS[ev.author]
                const typeColors = {
                  supporting: 'border-green-500/30 bg-green-500/5',
                  counter: 'border-red-500/30 bg-red-500/5',
                  challenge: 'border-amber-500/30 bg-amber-500/5',
                }
                const typeLabels = {
                  supporting: { text: 'Supporting', color: 'text-green-400' },
                  counter: { text: 'Counter', color: 'text-red-400' },
                  challenge: { text: 'Challenge', color: 'text-amber-400' },
                }
                const tl = typeLabels[ev.type]
                return (
                  <div key={i} className={`border-l-2 pl-3 py-2 ${typeColors[ev.type]}`}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-[10px] font-medium uppercase tracking-wider ${tl.color}`}>
                        {tl.text}
                      </span>
                      <span className="text-zinc-700">·</span>
                      <Avatar memberId={ev.author} size="xs" />
                      <span className="text-[11px] text-zinc-400">{evAuthor.name}</span>
                    </div>
                    <p className="text-sm text-zinc-300 leading-relaxed">{ev.text}</p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Linked claims */}
          {linkedClaims.length > 0 && (
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
              <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Linked Claims</h3>
              <div className="space-y-2">
                {linkedClaims.map(lc => {
                  const lcTag = TAXONOMY_TAGS[lc.taxonomy]
                  return (
                    <div
                      key={lc.id}
                      onClick={() => onSelectClaim(lc.id)}
                      className="flex items-center gap-3 p-2.5 rounded-md bg-zinc-800/50 hover:bg-zinc-800 cursor-pointer transition-colors"
                    >
                      <span
                        className="px-1.5 py-0.5 text-[9px] font-medium rounded uppercase"
                        style={{ backgroundColor: lcTag.color + '18', color: lcTag.color }}
                      >
                        {lcTag.label}
                      </span>
                      <span className="text-sm text-zinc-300 truncate flex-1">{lc.text}</span>
                      <span className="text-[10px] text-zinc-600 shrink-0">#{lc.id}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Asset & sparkline */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Referenced Asset</h3>
            <div className="text-lg font-mono text-zinc-200 mb-2">{claim.asset}</div>
            <Sparkline data={claim.sparkline} width={200} height={48} />
            <div className="text-[10px] text-zinc-600 mt-1">Price since claim date ({claim.date})</div>
          </div>

          {/* Kill criteria */}
          {claim.killCriteria && (
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
              <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Kill Criteria</h3>
              <p className="text-sm text-zinc-300 leading-relaxed">{claim.killCriteria}</p>
            </div>
          )}

          {/* Catalyst */}
          {claim.catalystDate && (
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
              <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Catalyst</h3>
              <div className="text-sm text-zinc-300">{claim.catalystLabel}</div>
              <div className="text-xs text-zinc-500 font-mono mt-1">{claim.catalystDate}</div>
              <DaysUntil date={claim.catalystDate} />
            </div>
          )}

          {/* Conviction timeline (simplified) */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Conviction History</h3>
            <div className="space-y-2 text-xs">
              <TimelineEntry date={claim.date} text={`${author.name} authored claim`} />
              {claim.reactions.agree.slice(0, 2).map(m => (
                <TimelineEntry
                  key={`a-${m}`}
                  date={claim.date}
                  text={`${MEMBERS[m].name} agreed`}
                  dotColor="bg-green-500"
                />
              ))}
              {claim.reactions.disagree.slice(0, 1).map(m => (
                <TimelineEntry
                  key={`d-${m}`}
                  date={claim.lastActivity}
                  text={`${MEMBERS[m].name} disagreed`}
                  dotColor="bg-red-500"
                />
              ))}
              {claim.reactions.challenge.slice(0, 1).map(m => (
                <TimelineEntry
                  key={`c-${m}`}
                  date={claim.lastActivity}
                  text={`${MEMBERS[m].name} challenged`}
                  dotColor="bg-amber-500"
                />
              ))}
              <TimelineEntry date={claim.lastActivity} text="Last activity" dotColor="bg-zinc-500" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ReactionRow({ label, emoji, members, color }) {
  if (members.length === 0) return null
  return (
    <div className="flex items-center gap-3">
      <span className={`text-sm ${color} w-6`}>{emoji}</span>
      <div className="flex items-center gap-1.5">
        {members.map(m => (
          <div key={m} className="flex items-center gap-1">
            <Avatar memberId={m} size="xs" />
            <span className="text-xs text-zinc-400">{MEMBERS[m].name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function TimelineEntry({ date, text, dotColor = 'bg-blue-500' }) {
  return (
    <div className="flex items-center gap-2">
      <div className={`w-1.5 h-1.5 rounded-full ${dotColor} shrink-0`} />
      <span className="text-zinc-500 font-mono shrink-0 w-20">{date}</span>
      <span className="text-zinc-400">{text}</span>
    </div>
  )
}

function DaysUntil({ date }) {
  const target = new Date(date)
  const now = new Date('2026-03-02')
  const days = Math.ceil((target - now) / 86400000)
  if (days <= 0) return <div className="text-xs text-red-400 mt-1">Past due</div>
  return <div className="text-xs text-amber-400 mt-1">{days} days away</div>
}
