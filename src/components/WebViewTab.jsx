import { useState } from 'react'
import FeedView from './FeedView'
import ClaimDetail from './ClaimDetail'
import ClusterView from './ClusterView'
import MemberView from './MemberView'
import DigestView from './DigestView'
import { CLAIMS } from '../data/mockData'

const VIEWS = [
  { id: 'feed', label: 'Feed' },
  { id: 'clusters', label: 'Clusters' },
  { id: 'members', label: 'Members' },
  { id: 'digest', label: 'Monthly Digest' },
]

export default function WebViewTab() {
  const [view, setView] = useState('feed')
  const [selectedClaimId, setSelectedClaimId] = useState(null)
  const [selectedMember, setSelectedMember] = useState(null)

  const openClaim = (id) => {
    setSelectedClaimId(id)
    setView('detail')
  }

  const openMember = (memberId) => {
    setSelectedMember(memberId)
    setView('member-detail')
  }

  const back = () => {
    if (view === 'detail') setView('feed')
    else if (view === 'member-detail') setView('members')
    setSelectedClaimId(null)
    setSelectedMember(null)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 animate-fadeIn">
      {/* Mockup banner */}
      <div className="mb-4 px-3 py-1.5 bg-amber-500/10 border border-amber-500/20 rounded-md text-xs text-amber-400 inline-block">
        Interactive mockup — all data is simulated
      </div>

      {/* Sub-nav */}
      <div className="flex items-center gap-1 mb-6 border-b border-zinc-800 pb-3">
        {(view === 'detail' || view === 'member-detail') && (
          <button onClick={back} className="mr-2 text-zinc-500 hover:text-zinc-300 text-sm">
            ← Back
          </button>
        )}
        {VIEWS.map(v => (
          <button
            key={v.id}
            onClick={() => { setView(v.id); setSelectedClaimId(null); setSelectedMember(null) }}
            className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
              (view === v.id || (v.id === 'feed' && view === 'detail') || (v.id === 'members' && view === 'member-detail'))
                ? 'bg-zinc-800 text-zinc-100'
                : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50'
            }`}
          >
            {v.label}
          </button>
        ))}
        <div className="ml-auto text-xs text-zinc-600 font-mono hidden sm:block">
          {CLAIMS.length} active claims · 5 members · 6 clusters
        </div>
      </div>

      {/* Views */}
      {view === 'feed' && <FeedView onSelectClaim={openClaim} />}
      {view === 'detail' && <ClaimDetail claimId={selectedClaimId} onSelectClaim={openClaim} onBack={back} />}
      {view === 'clusters' && <ClusterView onSelectClaim={openClaim} />}
      {view === 'members' && <MemberView onSelectMember={openMember} />}
      {view === 'member-detail' && <MemberView onSelectMember={openMember} selectedMember={selectedMember} onSelectClaim={openClaim} />}
      {view === 'digest' && <DigestView onSelectClaim={openClaim} />}
    </div>
  )
}
