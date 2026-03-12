"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import type { CS2Stats } from "@/lib/steam";

interface Props {
  stats: CS2Stats;
}

export default function KillBreakdownChart({ stats }: Props) {
  const bodyKills = stats.kills - stats.headshots;
  const data = [
    { name: "Headshots", value: stats.headshots, color: "#F0A500" },
    { name: "Body / Other", value: bodyKills, color: "#3B5270" },
  ];

  return (
    <div className="bg-cs2-card border border-cs2-border rounded-xl p-5">
      <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-400 mb-4">
        Kill Breakdown
      </h3>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ background: "#1A2535", border: "1px solid #2A3A50", borderRadius: 8 }}
            formatter={(value: number) => [value.toLocaleString(), ""]}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            formatter={(value) => (
              <span style={{ color: "#94a3b8", fontSize: 12 }}>{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
      <p className="text-center text-2xl font-bold text-cs2-orange mt-1">
        {stats.kills > 0 ? Math.round((stats.headshots / stats.kills) * 100) : 0}%
        <span className="text-sm font-normal text-slate-400 ml-1">headshot rate</span>
      </p>
    </div>
  );
}
