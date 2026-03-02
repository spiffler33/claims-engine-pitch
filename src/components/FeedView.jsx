import { useState } from 'react'
import { CLAIMS, MEMBERS, TAXONOMY_TAGS } from '../data/mockData'
import Sparkline from './Sparkline'
import Avatar, { AvatarStack } from './Avatar'

const SORT_OPTIONS = [
  { id: 'relevance', label: 'Relevance' },
  { id: 'recent', label: 'Recent' },
  { id: 'controversial', label: 'Controversial' },
]

const FILTER_OPTIONS = [
  { id: 'all', label: 'All' },
  ...Object.entries(TAXONOMY_TAGS).map(([id, t]) => ({ id, label: t.label })),
]

export default function FeedView({ onSelectClaim }) {
  const [sort, setSort] = useState('relevance')
  const [filter, setFilter] = useState('all')

  const filtered = CLAIMS.filter(c => filter === 'all' || c.taxonomy === filter)

  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'recent') return new Date(b.lastActivity) - new Date(a.lastActivity)
    if (sort === 'controversial') {
      const controversy = (c) => c.reactions.disagree.length + c.reactions.challenge.length
      return controversy(b) - controversy(a)
    }
    // relevance: weight by total engagement + freshness
    const score = (c) => {
      const total = c.reactions.agree.length + c.reactions.disagree.length + c.reactions.challenge.length + c.reactions.watch.length
      const daysAgo = (Date.now() - new Date(c.lastActivity)) / 86400000
      return total * Math.exp(-daysAgo / 14)
    }
    return score(b) - score(a)
  })

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-4 mb-4">
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-zinc-500">Sort:</span>
          {SORT_OPTIONS.map(s => (
            <button
              key={s.id}
              onClick={() => setSort(s.id)}
              className={`px-2 py-1 text-xs rounded ${sort === s.id ? 'bg-zinc-700 text-zinc-200' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-zinc-500">Filter:</span>
          <div className="flex flex-wrap gap-1">
            {FILTER_OPTIONS.map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-2 py-1 text-xs rounded ${filter === f.id ? 'bg-zinc-700 text-zinc-200' : 'text-zinc-500 hover:text-zinc-300'}`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Claims list */}
      <div className="space-y-2">
        {sorted.map(claim => (
          <ClaimCard key={claim.id} claim={claim} onClick={() => onSelectClaim(claim.id)} />
        ))}
      </div>
    </div>
  )
}

function ClaimCard({ claim, onClick }) {
  const tag = TAXONOMY_TAGS[claim.taxonomy]
  const author = MEMBERS[claim.author]
  const totalReactions = claim.reactions.agree.length + claim.reactions.disagree.length + claim.reactions.challenge.length + claim.reactions.watch.length
  const allReactors = [...new Set([
    ...claim.reactions.agree,
    ...claim.reactions.disagree,
    ...claim.reactions.challenge,
    ...claim.reactions.watch,
  ])]

  const stalenessColor = {
    fresh: 'bg-green-500',
    aging: 'bg-amber-500',
    stale: 'bg-red-500',
  }

  return (
    <div
      onClick={onClick}
      className="group bg-zinc-900 border border-zinc-800 rounded-lg p-4 cursor-pointer hover:border-zinc-700 hover:bg-zinc-900/80 transition-all"
    >
      <div className="flex items-start gap-4">
        <div className="flex-1 min-w-0">
          {/* Top row: tag + staleness + source */}
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span
              className="px-1.5 py-0.5 text-[10px] font-medium rounded uppercase tracking-wider"
              style={{ backgroundColor: tag.color + '18', color: tag.color }}
            >
              {tag.label}
            </span>
            <div className="flex items-center gap-1.5">
              <div className={`w-1.5 h-1.5 rounded-full ${stalenessColor[claim.staleness]}`} />
              <span className="text-[10px] text-zinc-600 capitalize">{claim.staleness}</span>
            </div>
            {claim.catalystDate && (
              <span className="text-[10px] text-zinc-600 font-mono">
                ⏱ {claim.catalystLabel} · {claim.catalystDate}
              </span>
            )}
          </div>

          {/* Claim text */}
          <p className="text-sm text-zinc-200 leading-snug mb-2 group-hover:text-zinc-100">
            {claim.text}
          </p>

          {/* Source and author */}
          <div className="flex items-center gap-2 text-[11px] text-zinc-500 mb-3">
            <Avatar memberId={claim.author} size="xs" />
            <span>{author.name}</span>
            <span className="text-zinc-700">·</span>
            <span className="truncate max-w-[200px]">
              {claim.source.type === 'original' ? 'Original claim' : claim.source.title}
            </span>
            <span className="text-zinc-700">·</span>
            <span>{claim.date}</span>
          </div>

          {/* Reactions row */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 text-[11px]">
              <ReactionBadge emoji="👍" count={claim.reactions.agree.length} color="text-green-400" />
              <ReactionBadge emoji="👎" count={claim.reactions.disagree.length} color="text-red-400" />
              <ReactionBadge emoji="❓" count={claim.reactions.challenge.length} color="text-amber-400" />
              <ReactionBadge emoji="👀" count={claim.reactions.watch.length} color="text-violet-400" />
            </div>
            <div className="ml-auto flex items-center gap-3">
              <AvatarStack memberIds={allReactors} />
            </div>
          </div>
        </div>

        {/* Right side: sparkline + asset */}
        <div className="shrink-0 text-right hidden sm:block">
          <div className="text-[10px] text-zinc-500 font-mono mb-1">{claim.asset}</div>
          <Sparkline data={claim.sparkline} width={110} height={32} />
          <div className="text-[10px] text-zinc-600 mt-0.5">
            since {claim.date}
          </div>
        </div>
      </div>
    </div>
  )
}

function ReactionBadge({ emoji, count, color }) {
  if (count === 0) return null
  return (
    <span className={`${color} flex items-center gap-0.5`}>
      <span>{emoji}</span>
      <span>{count}</span>
    </span>
  )
}
