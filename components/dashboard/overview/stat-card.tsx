
export interface StatCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  change?: { value: string; positive: boolean };
  note?: string;
}

export function StatCard({ label, value, icon, change, note }: StatCardProps) {
  return (
    <div className="bg-dash-surface border border-dash-border rounded-xl p-5 flex flex-col gap-2">
      <div className="flex items-start justify-between">
        <span className="text-[13px] text-dash-text-muted">{label}</span>
        <div
          className="size-9 rounded-full border border-dash-border flex items-center justify-center"
          style={{
            backgroundImage:
              "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.02) 100%)",
          }}
        >
          {icon}
        </div>
      </div>
      <span className="text-[32px] font-semibold text-dash-text tracking-tight leading-12">
        {value}
      </span>
   
    </div>
  );
}
