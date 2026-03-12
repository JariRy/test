"use client";

import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { MapStat } from "@/lib/steam";

interface Props {
  maps: MapStat[];
}

export default function MapRadar({ maps }: Props) {
  const data = maps.map((m) => ({
    map: m.map.charAt(0).toUpperCase() + m.map.slice(1),
    winRate: m.rounds > 0 ? Math.round((m.wins / m.rounds) * 100) : 0,
    rounds: m.rounds,
  }));

  return (
    <div className="bg-cs2-card border border-cs2-border rounded-xl p-5">
      <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-400 mb-4">
        Map Win Rates
      </h3>
      {data.length === 0 ? (
        <p className="text-slate-500 text-sm text-center py-16">No map data available</p>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <RadarChart data={data} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
            <PolarGrid stroke="#2A3A50" />
            <PolarAngleAxis dataKey="map" tick={{ fill: "#94a3b8", fontSize: 12 }} />
            <Tooltip
              contentStyle={{ background: "#1A2535", border: "1px solid #2A3A50", borderRadius: 8 }}
              labelStyle={{ color: "#f1f5f9" }}
              formatter={(value: number, _name: string, props: { payload?: { rounds: number } }) => [
                `${value}% (${props.payload?.rounds ?? 0} rounds)`,
                "Win Rate",
              ]}
            />
            <Radar
              dataKey="winRate"
              stroke="#F0A500"
              fill="#F0A500"
              fillOpacity={0.15}
              dot={{ fill: "#F0A500", r: 3 }}
            />
          </RadarChart>
        </ResponsiveContainer>
      )}
      <div className="grid grid-cols-2 gap-2 mt-3">
        {data.map((m) => (
          <div key={m.map} className="flex justify-between text-xs text-slate-400">
            <span>{m.map}</span>
            <span className={m.winRate >= 50 ? "text-green-400" : "text-red-400"}>
              {m.winRate}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
