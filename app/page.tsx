"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const RECENT_KEY = "cs2_recent_searches";

export default function HomePage() {
  const router = useRouter();
  const [input, setInput] = useState("");
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(RECENT_KEY);
      if (stored) setRecent(JSON.parse(stored));
    } catch {
      // ignore
    }
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const val = input.trim();
    if (!val) return;
    router.push(`/player/${encodeURIComponent(val)}`);
  }

  function handleRecentClick(id: string) {
    router.push(`/player/${encodeURIComponent(id)}`);
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8">
      {/* Hero */}
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-extrabold text-white tracking-tight">
          CS2 Performance Analyzer
        </h1>
        <p className="text-slate-400 text-lg">
          Enter your Steam ID or profile URL to see your stats, charts, and improvement tips.
        </p>
      </div>

      {/* Search form */}
      <form onSubmit={handleSubmit} className="w-full max-w-xl flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Steam ID, vanity URL, or steamcommunity.com/id/..."
          className="flex-1 bg-cs2-card border border-cs2-border rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cs2-orange transition-colors text-sm"
        />
        <button
          type="submit"
          className="bg-cs2-orange hover:bg-amber-400 transition-colors text-black font-bold px-6 py-3 rounded-xl text-sm whitespace-nowrap"
        >
          Analyze
        </button>
      </form>

      {/* Examples */}
      <div className="text-xs text-slate-500 text-center space-y-1">
        <p>Accepted formats:</p>
        <p className="font-mono bg-cs2-card border border-cs2-border px-3 py-1 rounded-lg">
          76561198000000000 &nbsp;·&nbsp; steamcommunity.com/id/username &nbsp;·&nbsp; username
        </p>
      </div>

      {/* Recent searches */}
      {recent.length > 0 && (
        <div className="w-full max-w-xl">
          <p className="text-xs text-slate-500 uppercase tracking-widest mb-2">Recent</p>
          <div className="flex flex-wrap gap-2">
            {recent.map((id) => (
              <button
                key={id}
                onClick={() => handleRecentClick(id)}
                className="bg-cs2-card border border-cs2-border hover:border-cs2-orange text-slate-300 text-xs px-3 py-1.5 rounded-lg transition-colors"
              >
                {id}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Setup note */}
      <div className="w-full max-w-xl bg-cs2-card border border-cs2-border rounded-xl p-4 text-sm text-slate-400 space-y-1">
        <p className="font-semibold text-slate-300">Setup required</p>
        <p>
          Copy <code className="text-cs2-orange">.env.local.example</code> to{" "}
          <code className="text-cs2-orange">.env.local</code> and add your{" "}
          <a
            href="https://steamcommunity.com/dev/apikey"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cs2-orange hover:underline"
          >
            Steam API key
          </a>
          . Your Steam profile must be set to <strong>Public</strong>.
        </p>
      </div>
    </div>
  );
}
