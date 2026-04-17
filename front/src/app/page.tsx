'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Chat from './components/Chat';
import { useAuth } from '../context/auth-context';

export default function Home() {
  const { user, token, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.replace('/login');
  }, [loading, user, router]);

  if (loading || !user || !token) {
    return (
      <div className="grid-bg min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="flex items-center gap-3 text-[#555]">
          <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <span className="text-sm font-mono">Loading…</span>
        </div>
      </div>
    );
  }

  return (
    <div className="grid-bg min-h-screen bg-[#0a0a0a] flex flex-col">
      {/* Top nav */}
      <header className="border-b border-[#1a1a1a] bg-[#0a0a0a]/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-500 green-pulse" />
            <span className="text-white font-bold tracking-tight text-sm">
              SportBet<span className="text-green-500">AI</span>
            </span>
            <span className="text-[#333] text-sm">·</span>
            <span className="text-[#555] text-xs font-mono">betting agent</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[#444] text-xs font-mono hidden sm:block">
              {user.name ?? user.email}
            </span>
            <button
              onClick={logout}
              className="text-[#444] hover:text-[#999] text-xs font-mono transition-colors"
            >
              sign out
            </button>
            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 flex flex-col max-w-5xl w-full mx-auto px-6 py-6 min-h-0">
        <Chat token={token} />
      </main>
    </div>
  );
}
