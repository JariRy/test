interface StatsCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  highlight?: boolean;
}

export default function StatsCard({ label, value, subtext, highlight }: StatsCardProps) {
  return (
    <div
      className={`rounded-xl p-4 border ${
        highlight
          ? "bg-cs2-orange/10 border-cs2-orange/40"
          : "bg-cs2-card border-cs2-border"
      }`}
    >
      <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1">
        {label}
      </p>
      <p
        className={`text-3xl font-bold ${
          highlight ? "text-cs2-orange" : "text-white"
        }`}
      >
        {value}
      </p>
      {subtext && (
        <p className="text-xs text-slate-500 mt-1">{subtext}</p>
      )}
    </div>
  );
}
