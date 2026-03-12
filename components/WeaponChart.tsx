"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import type { WeaponStat } from "@/lib/steam";

const WEAPON_LABELS: Record<string, string> = {
  ak47: "AK-47",
  m4a1: "M4A1-S",
  awp: "AWP",
  deagle: "Desert Eagle",
  aug: "AUG",
  sg556: "SG 553",
  famas: "FAMAS",
  galilar: "Galil AR",
  mac10: "MAC-10",
  mp9: "MP9",
  ump45: "UMP-45",
  p90: "P90",
  negev: "Negev",
  nova: "Nova",
  hkp2000: "P2000",
  p250: "P250",
  tec9: "Tec-9",
  cz75a: "CZ75-Auto",
  fiveseven: "Five-SeveN",
  elite: "Dual Berettas",
  g3sg1: "G3SG1",
  scar20: "SCAR-20",
  ssg08: "SSG 08",
  bizon: "PP-Bizon",
  m249: "M249",
  xm1014: "XM1014",
  sawedoff: "Sawed-Off",
  mag7: "MAG-7",
};

interface Props {
  weapons: WeaponStat[];
}

export default function WeaponChart({ weapons }: Props) {
  const top10 = weapons.slice(0, 10).map((w) => ({
    name: WEAPON_LABELS[w.weapon] ?? w.weapon,
    kills: w.kills,
    hs: w.headshots,
    accuracy: w.accuracy,
  }));

  return (
    <div className="bg-cs2-card border border-cs2-border rounded-xl p-5">
      <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-400 mb-4">
        Top Weapons by Kills
      </h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={top10} layout="vertical" margin={{ left: 10, right: 30 }}>
          <XAxis type="number" tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis
            type="category"
            dataKey="name"
            tick={{ fill: "#cbd5e1", fontSize: 12 }}
            width={100}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{ background: "#1A2535", border: "1px solid #2A3A50", borderRadius: 8 }}
            labelStyle={{ color: "#f1f5f9" }}
            itemStyle={{ color: "#F0A500" }}
            formatter={(value: number, name: string) => [
              value,
              name === "kills" ? "Kills" : name,
            ]}
          />
          <Bar dataKey="kills" radius={[0, 4, 4, 0]}>
            {top10.map((_, i) => (
              <Cell key={i} fill={i === 0 ? "#F0A500" : "#3B5270"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
