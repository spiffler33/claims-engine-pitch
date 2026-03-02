import { useState } from 'react'
import PitchTab from './components/PitchTab'
import WebViewTab from './components/WebViewTab'

export default function App() {
  const [tab, setTab] = useState('pitch')

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Top bar */}
      <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <div className="flex items-center gap-3">
            <span className="text-lg font-semibold tracking-tight">Claims Engine</span>
            <span className="text-xs text-zinc-500 font-mono hidden sm:inline">v0.1 — internal</span>
          </div>
          <nav className="flex gap-1">
            <button
              onClick={() => setTab('pitch')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                tab === 'pitch'
                  ? 'bg-zinc-800 text-zinc-100'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
              }`}
            >
              The Pitch
            </button>
            <button
              onClick={() => setTab('webview')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                tab === 'webview'
                  ? 'bg-zinc-800 text-zinc-100'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
              }`}
            >
              The Web View
            </button>
          </nav>
        </div>
      </header>

      {/* Content */}
      <main>
        {tab === 'pitch' ? <PitchTab /> : <WebViewTab />}
      </main>
    </div>
  )
}
