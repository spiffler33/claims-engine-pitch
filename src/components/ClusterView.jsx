import { CLUSTERS, CLAIMS, TAXONOMY_TAGS, MEMBERS } from '../data/mockData'
import { AvatarStack } from './Avatar'

export default function ClusterView({ onSelectClaim }) {
  return (
    <div className="animate-fadeIn">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CLUSTERS.map(cluster => (
          <ClusterCard key={cluster.id} cluster={cluster} onSelectClaim={onSelectClaim} />
        ))}
      </div>
    </div>
  )
}

function ClusterCard({ cluster, onSelectClaim }) {
  const claims = cluster.claimIds.map(id => CLAIMS.find(c => c.id === id)).filter(Boolean)
  const heatWidth = `${cluster.heat * 100}%`
  const heatColor = cluster.heat > 0.8 ? 'bg-red-500' : cluster.heat > 0.6 ? 'bg-amber-500' : 'bg-zinc-600'

  // Count total reactions across cluster
  const totalReactions = claims.reduce((sum, c) => {
    return sum + c.reactions.agree.length + c.reactions.disagree.length + c.reactions.challenge.length + c.reactions.watch.length
  }, 0)

  // Unique disagreers across cluster
  const disagreers = [...new Set(claims.flatMap(c => c.reactions.disagree))]
  const hasContention = disagreers.length > 0

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 hover:border-zinc-700 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-zinc-200 mb-1">{cluster.name}</h3>
          <p className="text-xs text-zinc-500">{cluster.theme}</p>
        </div>
        {hasContention && (
          <span className="text-[10px] px-1.5 py-0.5 bg-red-500/10 text-red-400 rounded font-medium shrink-0 ml-2">
            Contested
          </span>
        )}
      </div>

      {/* Heat bar */}
      <div className="mb-3">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] text-zinc-600">Activity heat</span>
          <span className="text-[10px] text-zinc-500 font-mono">{totalReactions} reactions</span>
        </div>
        <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
          <div className={`h-full ${heatColor} rounded-full transition-all`} style={{ width: heatWidth }} />
        </div>
      </div>

      {/* Claims in cluster */}
      <div className="space-y-1.5 mb-3">
        {claims.map(claim => {
          const tag = TAXONOMY_TAGS[claim.taxonomy]
          return (
            <div
              key={claim.id}
              onClick={() => onSelectClaim(claim.id)}
              className="flex items-center gap-2 p-2 rounded-md bg-zinc-800/40 hover:bg-zinc-800 cursor-pointer transition-colors"
            >
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: tag.color }}
              />
              <span className="text-xs text-zinc-300 truncate flex-1">{claim.text}</span>
              <div className="flex items-center gap-1 shrink-0 text-[10px]">
                {claim.reactions.agree.length > 0 && <span className="text-green-400">👍{claim.reactions.agree.length}</span>}
                {claim.reactions.disagree.length > 0 && <span className="text-red-400">👎{claim.reactions.disagree.length}</span>}
              </div>
            </div>
          )
        })}
      </div>

      {/* Members engaged */}
      <div className="flex items-center justify-between">
        <AvatarStack memberIds={cluster.members} size="xs" />
        <span className="text-[10px] text-zinc-600">{claims.length} claims</span>
      </div>
    </div>
  )
}
