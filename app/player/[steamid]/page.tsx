"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import StatsCard from "@/components/StatsCard";
import WeaponChart from "@/components/WeaponChart";
import MapRadar from "@/components/MapRadar";
import InsightsPanel from "@/components/InsightsPanel";
import KillBreakdownChart from "@/components/KillBreakdownChart";
import type { CS2Stats, SteamProfile } from "@/lib/steam";

const RECENT_KEY = "cs2_recent_searches";

interface SteamData {
  profile: SteamProfile;
  stats: CS2Stats | null;
}

interface FaceitData {
  faceit: {
    nickname: string;
    avatar: string;
    elo: number | null;
    level: number | null;
    lifetime?: Record<string, string>;
  } | null;
}

function FaceitBadge({ level }: { level: number }) {
  const colors: Record<number, string> = {
    1: "#EBEBEB", 2: "#EBEBEB", 3: "#EBEBEB", 4: "#EBEBEB",
    5: "#FFA500", 6: "#FFA500", 7: "#FFA500", 8: "#FFA500",
    9: "#FF5500", 10: "#FF0000",
  };
  return (
    <span
      className="text-xs font-bold px-2 py-0.5 rounded-full"
      style={{ background: `${colors[level] ?? "#888"}22`, color: colors[level] ?? "#888", border: `1px solid ${colors[level] ?? "#888"}44` }}
    >
      FACEIT {level}
    </span>
  );
}

export default function PlayerPage() {
  const params = useParams();
  const router = useRouter();
  const rawId = decodeURIComponent(params.steamid as string);

  const [steamData, setSteamData] = useState<SteamData | null>(null);
  const [faceitData, setFaceitData] = useState<FaceitData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);

      const res = await fetch(`/api/steam/${encodeURIComponent(rawId)}`);
      const data = await res.json();

      if (cancelled) return;

      if (!res.ok) {
        setError(data.error ?? "An error occurred.");
        setLoading(false);
        return;
      }

      setSteamData(data);

      // Save to recent searches
      try {
        const stored = localStorage.getItem(RECENT_KEY);
        const recent: string[] = stored ? JSON.parse(stored) : [];
        const updated = [rawId, ...recent.filter((r) => r !== rawId)].slice(0, 5);
        localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }

      // Fetch FACEIT data in background
      if (data.profile?.steamid) {
        fetch(`/api/faceit/${data.profile.steamid}`)
          .then((r) => r.json())
          .then((fd) => { if (!cancelled) setFaceitData(fd); })
          .catch(() => {});
      }

      setLoading(false);
    }

    load();
    return () => { cancelled = true; };
  }, [rawId]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
        <div className="w-10 h-10 border-2 border-cs2-orange border-t-transparent rounded-full animate-spin" />
        <p className="text-slate-400 text-sm">Fetching Steam stats...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] gap-6 max-w-lg mx-auto text-center">
        <div className="bg-cs2-card border border-red-500/30 rounded-xl p-6 space-y-3">
          <p className="text-red-400 font-semibold">Could not load stats</p>
          <p className="text-slate-400 text-sm">{error}</p>
        </div>
        <button
          onClick={() => router.push("/")}
          className="text-cs2-orange hover:underline text-sm"
        >
          ← Try another player
        </button>
      </div>
    );
  }

  if (!steamData) return null;

  const { profile, stats } = steamData;
  const faceit = faceitData?.faceit ?? null;

  const kd = stats && stats.deaths > 0 ? (stats.kills / stats.deaths).toFixed(2) : "—";
  const hsPercent = stats && stats.kills > 0
    ? `${Math.round((stats.headshots / stats.kills) * 100)}%`
    : "—";
  const accuracy = stats && stats.shotsTotal > 0
    ? `${Math.round((stats.shotsHit / stats.shotsTotal) * 100)}%`
    : "—";
  const winRate = stats && stats.roundsPlayed > 0
    ? `${Math.round((stats.wins / stats.roundsPlayed) * 100)}%`
    : "—";
  const hours = stats ? Math.round(stats.timePlayed / 3600) : 0;

  return (
    <div className="space-y-6">
      {/* Back */}
      <button
        onClick={() => router.push("/")}
        className="text-slate-400 hover:text-white text-sm flex items-center gap-1 transition-colors"
      >
        ← Search another player
      </button>

      {/* Profile header */}
      <div className="bg-cs2-card border border-cs2-border rounded-xl p-6 flex items-center gap-5">
        <Image
          src={profile.avatarfull}
          alt={profile.personaname}
          width={72}
          height={72}
          className="rounded-xl"
          unoptimized
        />
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl font-extrabold text-white truncate">{profile.personaname}</h1>
          <div className="flex flex-wrap items-center gap-2 mt-1">
            <a
              href={profile.profileurl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-cs2-orange hover:underline"
            >
              Steam Profile ↗
            </a>
            {faceit?.level && <FaceitBadge level={faceit.level} />}
            {faceit?.elo && (
              <span className="text-xs text-slate-400">{faceit.elo} ELO</span>
            )}
          </div>
        </div>
        {hours > 0 && (
          <div className="text-right hidden sm:block">
            <p className="text-2xl font-bold text-cs2-orange">{hours.toLocaleString()}</p>
            <p className="text-xs text-slate-400">hours played</p>
          </div>
        )}
      </div>

      {!stats ? (
        <div className="bg-cs2-card border border-cs2-border rounded-xl p-6 text-center text-slate-400">
          <p>No detailed stats available for this profile.</p>
          <p className="text-sm mt-1 text-slate-500">
            The player may not have played CS2 yet or their stats are hidden.
          </p>
        </div>
      ) : (
        <>
          {/* Key stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatsCard label="K/D Ratio" value={kd} highlight />
            <StatsCard label="Headshot %" value={hsPercent} />
            <StatsCard label="Win Rate" value={winRate} />
            <StatsCard label="Accuracy" value={accuracy} />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatsCard label="Total Kills" value={stats.kills.toLocaleString()} />
            <StatsCard label="Total Deaths" value={stats.deaths.toLocaleString()} />
            <StatsCard label="MVPs" value={stats.mvpCount.toLocaleString()} />
            <StatsCard label="Hours Played" value={hours > 0 ? `${hours.toLocaleString()}h` : "—"} />
          </div>

          {/* Charts row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <WeaponChart weapons={stats.weaponStats} />
            <KillBreakdownChart stats={stats} />
          </div>

          <MapRadar maps={stats.mapStats} />

          {/* Insights */}
          <InsightsPanel stats={stats} />
        </>
      )}
    </div>
  );
}
