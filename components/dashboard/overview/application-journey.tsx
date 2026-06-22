export function ApplicationJourney() {
  return (
    <div className="bg-dash-surface border border-dash-border rounded-xl p-6">
      <div className="flex items-start justify-between mb-1">
        <div>
          <h3 className="text-base font-semibold text-dash-text">
            Application Journey
          </h3>
          <p className="text-[13px] text-dash-text-dim">
            Funnel efficiency from submission to conversion
          </p>
        </div>
        <span className="text-[11px] font-medium text-dash-gold">
          82% Final Conversion
        </span>
      </div>
      <div className="flex justify-between text-[11px] text-dash-text-muted mt-4 mb-1">
        <span className="w-[30%]">Submitted (348)</span>
        <span className="w-[25%]">Review (156)</span>
        <span className="w-[25%]">Approved (286)</span>
        <span className="w-[20%]">Converted (234)</span>
      </div>
      <div className="flex rounded-lg overflow-hidden h-10">
        <div className="w-[30%] bg-linear-to-r from-dash-amber to-amber-600" />
        <div className="w-[25%] bg-linear-to-r from-dash-blue to-blue-700" />
        <div className="w-[25%] bg-linear-to-r from-dash-green to-emerald-600" />
        <div className="w-[20%] bg-linear-to-r from-dash-gold to-amber-700" />
      </div>
    </div>
  );
}
