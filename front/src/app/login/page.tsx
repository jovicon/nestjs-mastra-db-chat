'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/auth-context';

type Mode = 'landing' | 'signin' | 'signup';

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>('landing');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) router.replace('/');
  }, [user, router]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'signin') {
        await login(email, password);
      } else {
        await register(email, password, name || undefined);
      }
      router.replace('/');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid-bg min-h-screen bg-[#0a0a0a] flex flex-col">
      {/* Nav */}
      <header className="border-b border-[#1a1a1a] bg-[#0a0a0a]/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-2 h-2 rounded-full bg-green-500 green-pulse" />
            <span className="text-white font-bold tracking-tight text-sm">SportBet<span className="text-green-500">AI</span></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#444] text-xs font-mono">v1.0</span>
            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-16">

        {/* Landing hero */}
        {mode === 'landing' && (
          <div className="max-w-3xl w-full flex flex-col items-center text-center gap-10">
            {/* Badge */}
            <div className="flex items-center gap-2 bg-[#0f1f0f] border border-green-900/50 rounded-full px-4 py-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 green-pulse" />
              <span className="text-green-400 text-xs font-mono tracking-wider uppercase">AI-Powered Betting Intelligence</span>
            </div>

            {/* Headline */}
            <div className="flex flex-col gap-4">
              <h1 className="text-5xl sm:text-6xl font-bold text-white leading-[1.1] tracking-tight">
                Your edge in<br />
                <span className="text-green-500">sports betting</span>
              </h1>
              <p className="text-[#666] text-lg max-w-xl mx-auto leading-relaxed">
                AI-driven analysis, real-time statistics, and intelligent predictions —
                all in one place. Stop guessing, start winning.
              </p>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 w-full max-w-lg">
              {[
                { value: '94%', label: 'Prediction accuracy' },
                { value: '500+', label: 'Matches analyzed' },
                { value: '24/7', label: 'Live updates' },
              ].map(s => (
                <div key={s.label} className="bg-[#111] border border-[#1e1e1e] rounded-xl p-4 flex flex-col gap-1">
                  <span className="text-green-400 font-bold text-2xl font-mono">{s.value}</span>
                  <span className="text-[#555] text-xs">{s.label}</span>
                </div>
              ))}
            </div>

            {/* Feature pills */}
            <div className="flex flex-wrap justify-center gap-2">
              {[
                '⚡ Real-time odds',
                '📊 Deep stats',
                '🤖 AI predictions',
                '🏆 Multi-league',
                '🔒 Secure',
              ].map(f => (
                <span
                  key={f}
                  className="bg-[#111] border border-[#1e1e1e] text-[#777] text-xs px-3 py-1.5 rounded-full"
                >
                  {f}
                </span>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-sm">
              <button
                onClick={() => setMode('signup')}
                className="w-full bg-green-600 hover:bg-green-500 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors duration-150"
              >
                Get started free
              </button>
              <button
                onClick={() => setMode('signin')}
                className="w-full bg-[#111] hover:bg-[#1a1a1a] border border-[#2a2a2a] text-[#ccc] hover:text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors duration-150"
              >
                Sign in
              </button>
            </div>

            {/* Bottom note */}
            <p className="text-[#444] text-xs">
              No credit card required · Free forever on the basic plan
            </p>
          </div>
        )}

        {/* Auth form */}
        {mode !== 'landing' && (
          <div className="w-full max-w-sm flex flex-col gap-6">
            {/* Back */}
            <button
              onClick={() => { setMode('landing'); setError(''); }}
              className="flex items-center gap-2 text-[#555] hover:text-[#999] text-sm transition-colors w-fit"
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>

            {/* Card */}
            <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-8 flex flex-col gap-6">
              {/* Header */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-6 h-6 rounded-lg bg-green-600 flex items-center justify-center">
                    <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2.5}>
                      {mode === 'signin'
                        ? <path strokeLinecap="round" strokeLinejoin="round" d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3" />
                        : <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                      }
                    </svg>
                  </div>
                  <span className="text-white font-bold text-lg">
                    {mode === 'signin' ? 'Welcome back' : 'Create account'}
                  </span>
                </div>
                <p className="text-[#555] text-sm">
                  {mode === 'signin'
                    ? 'Sign in to access your betting dashboard'
                    : 'Join SportBetAI and start winning smarter'}
                </p>
              </div>

              {/* Form */}
              <form onSubmit={submit} className="flex flex-col gap-4">
                {mode === 'signup' && (
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[#666] text-xs font-mono uppercase tracking-wider">Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="Your name"
                      className="bg-[#0d0d0d] border border-[#2a2a2a] focus:border-green-800 outline-none text-[#ededed] text-sm px-4 py-3 rounded-xl transition-colors placeholder:text-[#333]"
                    />
                  </div>
                )}

                <div className="flex flex-col gap-1.5">
                  <label className="text-[#666] text-xs font-mono uppercase tracking-wider">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className="bg-[#0d0d0d] border border-[#2a2a2a] focus:border-green-800 outline-none text-[#ededed] text-sm px-4 py-3 rounded-xl transition-colors placeholder:text-[#333]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[#666] text-xs font-mono uppercase tracking-wider">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    minLength={8}
                    className="bg-[#0d0d0d] border border-[#2a2a2a] focus:border-green-800 outline-none text-[#ededed] text-sm px-4 py-3 rounded-xl transition-colors placeholder:text-[#333]"
                  />
                </div>

                {error && (
                  <div className="bg-red-950/50 border border-red-900/50 text-red-400 text-sm px-4 py-3 rounded-xl">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="bg-green-600 hover:bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors duration-150 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      {mode === 'signin' ? 'Signing in…' : 'Creating account…'}
                    </>
                  ) : mode === 'signin' ? 'Sign in' : 'Create account'}
                </button>
              </form>

              {/* Switch mode */}
              <p className="text-[#555] text-sm text-center">
                {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
                <button
                  onClick={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); setError(''); }}
                  className="text-green-500 hover:text-green-400 font-medium transition-colors"
                >
                  {mode === 'signin' ? 'Sign up' : 'Sign in'}
                </button>
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#1a1a1a] py-4">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <span className="text-[#333] text-xs font-mono">SportBetAI © 2025</span>
          <span className="text-[#333] text-xs">Bet responsibly</span>
        </div>
      </footer>
    </div>
  );
}
