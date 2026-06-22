import { MoreHorizontal } from "lucide-react";

export function ProgramDistribution() {
  const segments = [
    { label: "Tourism", value: "€72k", color: "bg-dash-gold", pct: 58 },
    { label: "Marketing", value: "€35k", color: "bg-dash-blue", pct: 28 },
    { label: "Player Mgmt", value: "€17k", color: "bg-dash-green", pct: 14 },
  ];

  const radius = 60;
  const cx = 80;
  const cy = 80;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="bg-dash-surface border border-dash-border rounded-xl p-5 w-full lg:w-85 shrink-0">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-dash-text">By Program</h3>
      </div>

      <div className="flex justify-center mb-4">
        <div className="relative size-40">
          <svg viewBox="0 0 160 160" className="size-full -rotate-90">
            {segments.map((seg) => {
              const strokeLen = (seg.pct / 100) * circumference;
              const currentOffset = offset;
              offset += strokeLen;
              const colorMap: Record<string, string> = {
                "bg-dash-gold": "#d4a94a",
                "bg-dash-blue": "#3b82f6",
                "bg-dash-green": "#10b981",
              };
              return (
                <circle
                  key={seg.label}
                  cx={cx}
                  cy={cy}
                  r={radius}
                  fill="none"
                  stroke={colorMap[seg.color]}
                  strokeWidth="18"
                  strokeDasharray={`${strokeLen} ${circumference - strokeLen}`}
                  strokeDashoffset={-currentOffset}
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl text-dash-text">58%</span>
            <span className="text-[11px] text-dash-text-dim">Tourism</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-0.5">
        {segments.map((seg) => (
          <div key={seg.label} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={`size-2 rounded ${seg.color}`} />
              <span className="text-[11px] text-dash-text">{seg.label}</span>
            </div>
            <span className="text-[11px] text-dash-text">{seg.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
