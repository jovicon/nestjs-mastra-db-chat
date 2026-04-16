import Chat from './components/Chat';

export default function Home() {
  return (
    <div className="grid-bg min-h-screen bg-[#0a0a0a] flex flex-col">
      {/* Top nav */}
      <header className="border-b border-[#1a1a1a] bg-[#0a0a0a]/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-500 green-pulse" />
            <span className="text-white font-semibold tracking-tight text-sm">LaLiga DB Chat</span>
            <span className="text-[#333] text-sm">·</span>
            <span className="text-[#555] text-xs font-mono">2024/25</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#444] text-xs font-mono">claude-haiku</span>
            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 flex flex-col max-w-5xl w-full mx-auto px-6 py-6 min-h-0">
        <Chat />
      </main>
    </div>
  );
}
