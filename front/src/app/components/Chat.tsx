'use client';

import { useState, useRef, useEffect, FormEvent } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  isStreaming?: boolean;
}

const examples = [
  { icon: '⚽', text: '¿Quién es el máximo goleador?' },
  { icon: '🏆', text: 'Top 5 de la clasificación' },
  { icon: '📅', text: 'Partidos de la jornada 1' },
  { icon: '🎯', text: '¿Cuántos puntos tiene el Barcelona?' },
  { icon: '📊', text: 'Equipos con más victorias' },
  { icon: '🌍', text: 'Jugadores por nacionalidad' },
];

function UserMessage({ content }: { content: string }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[75%] rounded-2xl rounded-tr-sm px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] text-[#ededed] text-sm leading-relaxed">
        {content}
      </div>
    </div>
  );
}

function AssistantMessage({ content, isStreaming }: { content: string; isStreaming?: boolean }) {
  return (
    <div className="flex justify-start gap-3">
      {/* Avatar */}
      <div className="w-7 h-7 rounded-full bg-[#0f1f0f] border border-green-900 flex items-center justify-center flex-shrink-0 mt-0.5">
        <div className="w-2 h-2 rounded-full bg-green-500" />
      </div>
      <div className="min-w-0 flex-1 text-sm leading-relaxed text-[#ccc]">
        {content ? (
          <div className={isStreaming ? 'cursor' : ''}>
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                p: ({ children }) => <p className="mb-3 last:mb-0 leading-relaxed">{children}</p>,
                h1: ({ children }) => <h1 className="text-xl font-bold text-white mb-3 mt-4 first:mt-0">{children}</h1>,
                h2: ({ children }) => <h2 className="text-lg font-semibold text-white mb-2 mt-4 first:mt-0">{children}</h2>,
                h3: ({ children }) => <h3 className="text-base font-semibold text-[#e0e0e0] mb-2 mt-3 first:mt-0">{children}</h3>,
                ul: ({ children }) => <ul className="list-disc list-inside mb-3 space-y-1 text-[#bbb]">{children}</ul>,
                ol: ({ children }) => <ol className="list-decimal list-inside mb-3 space-y-1 text-[#bbb]">{children}</ol>,
                li: ({ children }) => <li className="leading-relaxed">{children}</li>,
                strong: ({ children }) => <strong className="text-white font-semibold">{children}</strong>,
                em: ({ children }) => <em className="text-[#aaa] italic">{children}</em>,
                code: ({ children, className }) => {
                  const isBlock = className?.includes('language-');
                  return isBlock ? (
                    <code className="block bg-[#0d0d0d] border border-[#222] rounded-lg px-4 py-3 text-green-400 text-xs font-mono overflow-x-auto my-3 whitespace-pre">
                      {children}
                    </code>
                  ) : (
                    <code className="bg-[#1a1a1a] border border-[#2a2a2a] rounded px-1.5 py-0.5 text-green-400 text-xs font-mono">
                      {children}
                    </code>
                  );
                },
                pre: ({ children }) => <pre className="my-3 overflow-x-auto">{children}</pre>,
                table: ({ children }) => (
                  <div className="overflow-x-auto my-4 rounded-lg border border-[#1e1e1e]">
                    <table className="w-full text-xs border-collapse">{children}</table>
                  </div>
                ),
                thead: ({ children }) => <thead className="bg-[#111]">{children}</thead>,
                tbody: ({ children }) => <tbody className="divide-y divide-[#1a1a1a]">{children}</tbody>,
                tr: ({ children }) => <tr className="hover:bg-[#0f1f0f] transition-colors">{children}</tr>,
                th: ({ children }) => (
                  <th className="px-4 py-2.5 text-left text-green-500 font-semibold font-mono border-b border-[#222] whitespace-nowrap">
                    {children}
                  </th>
                ),
                td: ({ children }) => (
                  <td className="px-4 py-2.5 text-[#aaa] whitespace-nowrap">{children}</td>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="border-l-2 border-green-800 pl-4 my-3 text-[#777] italic">{children}</blockquote>
                ),
                hr: () => <hr className="border-[#1e1e1e] my-4" />,
                a: ({ children, href }) => (
                  <a href={href} className="text-green-400 hover:text-green-300 underline underline-offset-2 transition-colors" target="_blank" rel="noreferrer">
                    {children}
                  </a>
                ),
              }}
            >
              {content}
            </ReactMarkdown>
          </div>
        ) : (
          <span className="flex items-center gap-1.5 text-[#555]">
            <span className="w-1.5 h-1.5 rounded-full bg-green-600 animate-bounce [animation-delay:-0.3s]" />
            <span className="w-1.5 h-1.5 rounded-full bg-green-600 animate-bounce [animation-delay:-0.15s]" />
            <span className="w-1.5 h-1.5 rounded-full bg-green-600 animate-bounce" />
          </span>
        )}
      </div>
    </div>
  );
}

export default function Chat({ token }: { token: string }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = async (e: FormEvent | null, overrideMessage?: string) => {
    e?.preventDefault();
    const userMessage = (overrideMessage ?? input).trim();
    if (!userMessage || isLoading) return;

    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const res = await fetch('http://localhost:4000/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ message: userMessage }),
      });

      const reader = res.body?.getReader();
      if (!reader) throw new Error('No reader');

      const decoder = new TextDecoder();
      let assistantText = '';
      setMessages((prev) => [...prev, { role: 'assistant', content: '', isStreaming: true }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        for (const line of chunk.split('\n\n')) {
          if (!line.startsWith('data: ')) continue;
          const data = line.slice(6).trim();
          if (data === '[DONE]') break;
          try {
            const parsed = JSON.parse(data);
            if (parsed.type === 'text') {
              assistantText += parsed.value;
              setMessages((prev) => {
                const updated = [...prev];
                updated[updated.length - 1] = { role: 'assistant', content: assistantText, isStreaming: true };
                return updated;
              });
            }
          } catch {}
        }
      }

      // Mark streaming done
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = { role: 'assistant', content: assistantText, isStreaming: false };
        return updated;
      });
    } catch {
      setMessages((prev) => [...prev, { role: 'assistant', content: 'Error al conectar con el servidor.', isStreaming: false }]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const isEmpty = messages.length === 0;

  return (
    <div className="flex flex-col h-full min-h-0 flex-1">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto min-h-0">
        {isEmpty ? (
          /* Hero / empty state */
          <div className="flex flex-col items-center justify-center h-full gap-10 py-12">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-900 bg-green-950/30 text-green-400 text-xs font-mono mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                PostgreSQL · TypeORM · Claude Haiku
              </div>
              <h1 className="text-4xl font-bold text-white tracking-tight">
                Habla con la base de datos
              </h1>
              <p className="text-[#555] text-sm max-w-sm">
                Haz preguntas en español sobre equipos, jugadores y partidos de La Liga 2024/25
              </p>
            </div>

            {/* Example cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 w-full max-w-2xl">
              {examples.map((ex, i) => (
                <button
                  key={i}
                  onClick={() => handleSubmit(null, ex.text)}
                  className="group flex items-start gap-2.5 p-3.5 rounded-xl border border-[#1e1e1e] bg-[#111] hover:border-green-900 hover:bg-[#0f1a0f] transition-all duration-200 text-left"
                >
                  <span className="text-base">{ex.icon}</span>
                  <span className="text-[#888] text-xs leading-snug group-hover:text-[#aaa] transition-colors">
                    {ex.text}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6 py-4 max-w-3xl mx-auto w-full">
            {messages.map((msg, i) =>
              msg.role === 'user'
                ? <UserMessage key={i} content={msg.content} />
                : <AssistantMessage key={i} content={msg.content} isStreaming={msg.isStreaming} />
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input bar */}
      <div className="pt-4 max-w-3xl mx-auto w-full">
        <form
          onSubmit={handleSubmit}
          className="relative flex items-center gap-2 p-1.5 rounded-2xl border border-[#1e1e1e] bg-[#111] focus-within:border-green-900 transition-colors"
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pregunta sobre La Liga 2024/25..."
            disabled={isLoading}
            className="flex-1 bg-transparent px-3 py-2.5 text-sm text-[#ededed] placeholder-[#444] outline-none disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-green-600 hover:bg-green-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-white text-xs font-semibold"
          >
            {isLoading ? (
              <>
                <span className="w-3 h-3 border border-white/30 border-t-white rounded-full animate-spin" />
                <span>Consultando</span>
              </>
            ) : (
              <>
                <span>Enviar</span>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </>
            )}
          </button>
        </form>
        <p className="text-center text-[#333] text-[10px] mt-2 font-mono">
          Powered by Claude Haiku · PostgreSQL · NestJS
        </p>
      </div>
    </div>
  );
}
