export function ApplicationTrends() {
  const periods = ["7D", "30D", "90D"];

  return (
    <div className="bg-dash-surface border border-dash-border rounded-xl p-5 flex-1">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-dash-text">
          Application Trends
        </h3>
        <div className="flex gap-2 text-[11px]">
          {periods.map((p, i) => (
            <span
              key={p}
              className={i === 0 ? "text-dash-text" : "text-dash-text-dim"}
            >
              {p}
            </span>
          ))}
        </div>
      </div>

      <div className="h-55 relative">
        <svg
          viewBox="0 0 673 220"
          fill="none"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          {/* Grid lines use currentColor so they read from the parent's text colour */}
          <line x1="0" y1="220" x2="673" y2="220" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" className="text-dash-border" />
          <line x1="0" y1="147" x2="673" y2="147" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" className="text-dash-border" />
          <line x1="0" y1="73"  x2="673" y2="73"  stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" className="text-dash-border" />

          <defs>
            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#d4a94a" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#d4a94a" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 180 Q67 170 134 155 T268 120 T402 80 T536 50 T673 30 L673 220 L0 220Z"
            fill="url(#areaGrad)"
          />

          <path
            d="M0 180 Q67 170 134 155 T268 120 T402 80 T536 50 T673 30"
            stroke="#d4a94a"
            strokeWidth="2"
            fill="none"
          />

          {/* Dot fill uses currentColor so it matches the card background in both themes */}
          <circle cx="200" cy="140" r="5" fill="currentColor" stroke="#d4a94a" strokeWidth="2" className="text-dash-surface" />
          <circle cx="335" cy="110" r="5" fill="currentColor" stroke="#d4a94a" strokeWidth="2" className="text-dash-surface" />
          <circle cx="536" cy="50"  r="5" fill="currentColor" stroke="#d4a94a" strokeWidth="2" className="text-dash-surface" />
        </svg>
      </div>

      <div className="flex justify-between text-[11px] text-dash-text-dim mt-2">
        <span>Jan 01</span>
        <span>Jan 08</span>
        <span>Jan 15</span>
        <span>Jan 22</span>
        <span>Jan 29</span>
      </div>
    </div>
  );
}
