export function MapVisualization() {
  const countries = [
    { flag: "🇪🇸", count: 89, pct: 89 },
    { flag: "🇬🇧", count: 67, pct: 67 },
    { flag: "🇩🇪", count: 52, pct: 52 },
  ];

  return (
    <div className="bg-dash-surface border border-dash-border rounded-xl overflow-hidden w-full lg:w-85 shrink-0 h-75 relative">
      {/* Map background placeholder */}
      <div className="absolute inset-0 bg-dash-surface opacity-60">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(212,169,74,0.15)_0%,transparent_70%)]" />
      </div>

      {/* Top Countries overlay */}
      <div className="absolute bottom-4 left-4 bg-dash-bg/80 backdrop-blur-sm border border-dash-border rounded-lg p-3">
        <h4 className="text-[11px] font-semibold text-dash-text mb-2">
          Top Countries
        </h4>
        <div className="flex flex-col gap-1">
          {countries.map((c) => (
            <div key={c.flag} className="flex items-center gap-2">
              <span className="w-5 text-[11px]">{c.flag}</span>
              <div className="w-25 h-1 rounded-full bg-dash-bg/10">
                <div
                  className="h-full rounded-full bg-dash-gold"
                  style={{ width: `${c.pct}%` }}
                />
              </div>
              <span className="text-[11px] text-dash-text-dim font-mono">
                {c.count}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
