import type { CS2Stats } from "@/lib/steam";

interface Insight {
  level: "tip" | "warn" | "good";
  title: string;
  detail: string;
}

function generateInsights(stats: CS2Stats): Insight[] {
  const insights: Insight[] = [];
  const kd = stats.deaths > 0 ? stats.kills / stats.deaths : stats.kills;
  const hsPercent = stats.kills > 0 ? (stats.headshots / stats.kills) * 100 : 0;
  const accuracy = stats.shotsTotal > 0 ? (stats.shotsHit / stats.shotsTotal) * 100 : 0;
  const winRate = stats.roundsPlayed > 0 ? (stats.wins / stats.roundsPlayed) * 100 : 0;

  // K/D insights
  if (kd < 0.8) {
    insights.push({
      level: "warn",
      title: "K/D below 0.8",
      detail: "Focus on survival first — play slower, use cover, and avoid peeking multiple angles at once.",
    });
  } else if (kd >= 1.3) {
    insights.push({
      level: "good",
      title: `Strong K/D: ${kd.toFixed(2)}`,
      detail: "You're winning most gunfights. Focus on clutch play and utility usage to push your rating higher.",
    });
  } else {
    insights.push({
      level: "tip",
      title: `K/D: ${kd.toFixed(2)} — room to grow`,
      detail: "Work on pre-aiming common spots and avoid over-peeking. Every death avoided is free ELO.",
    });
  }

  // Headshot insights
  if (hsPercent < 30) {
    insights.push({
      level: "warn",
      title: `Low headshot rate: ${hsPercent.toFixed(0)}%`,
      detail: "Your crosshair placement may be too low. Practice aim_botz and keep your crosshair at head height.",
    });
  } else if (hsPercent > 55) {
    insights.push({
      level: "good",
      title: `Great headshot rate: ${hsPercent.toFixed(0)}%`,
      detail: "You have solid crosshair placement. Make sure you're not spraying randomly — controlled bursts will keep this high.",
    });
  }

  // Accuracy
  if (accuracy < 15) {
    insights.push({
      level: "warn",
      title: `Low accuracy: ${accuracy.toFixed(0)}%`,
      detail: "Spray control is a major area of improvement. Practice recoil patterns for AK-47 and M4A1-S on a training map.",
    });
  }

  // Win rate
  if (winRate < 45) {
    insights.push({
      level: "warn",
      title: `Win rate below 45%: ${winRate.toFixed(0)}%`,
      detail: "Try to play in a team and communicate. Solo queuing at peak hours often leads to harder matchups.",
    });
  } else if (winRate > 55) {
    insights.push({
      level: "good",
      title: `Win rate ${winRate.toFixed(0)}%`,
      detail: "You're consistently contributing to wins. Keep playing your best maps and avoid tilting on rough sessions.",
    });
  }

  // Worst map
  const worstMap = stats.mapStats
    .filter((m) => m.rounds >= 10)
    .sort((a, b) => a.wins / a.rounds - b.wins / b.rounds)[0];

  if (worstMap) {
    const wr = Math.round((worstMap.wins / worstMap.rounds) * 100);
    if (wr < 45) {
      insights.push({
        level: "tip",
        title: `Struggling on ${worstMap.map.charAt(0).toUpperCase() + worstMap.map.slice(1)}: ${wr}% win rate`,
        detail: `Consider banning ${worstMap.map} in competitive matchmaking until you've studied the map's key positions.`,
      });
    }
  }

  return insights;
}

const levelStyles = {
  good: { border: "border-green-500/30", bg: "bg-green-500/5", dot: "bg-green-400", text: "text-green-400" },
  warn: { border: "border-red-500/30", bg: "bg-red-500/5", dot: "bg-red-400", text: "text-red-400" },
  tip: { border: "border-cs2-orange/30", bg: "bg-cs2-orange/5", dot: "bg-cs2-orange", text: "text-cs2-orange" },
};

interface Props {
  stats: CS2Stats;
}

export default function InsightsPanel({ stats }: Props) {
  const insights = generateInsights(stats);

  return (
    <div className="bg-cs2-card border border-cs2-border rounded-xl p-5">
      <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-400 mb-4">
        Improvement Insights
      </h3>
      <div className="space-y-3">
        {insights.map((insight, i) => {
          const style = levelStyles[insight.level];
          return (
            <div key={i} className={`rounded-lg border p-3 ${style.border} ${style.bg}`}>
              <div className="flex items-center gap-2 mb-1">
                <span className={`w-2 h-2 rounded-full flex-shrink-0 ${style.dot}`} />
                <span className={`text-sm font-semibold ${style.text}`}>{insight.title}</span>
              </div>
              <p className="text-xs text-slate-400 pl-4">{insight.detail}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
