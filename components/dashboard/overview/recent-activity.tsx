import { TrendingUp } from "lucide-react";

export function RecentActivity() {
  const items = [
    {
      time: "2m ago",
      live: true,
      title: (
        <>
          Carlos Rodriguez applied for{" "}
          <span className="font-medium">Madrid Trials</span>
        </>
      ),
      subtitle: "🇪🇸 Spain • Age 19 • Midfielder",
      actions: ["View Profile", "Quick Approve"],
    },
    {
      time: "1h ago",
      live: false,
      title: "Barcelona FC Package viewed 12 times",
      subtitle: (
        <span className="flex items-center text-dash-green">
          <TrendingUp className="size-2.5 mr-0.5" />
          +40% vs yesterday
        </span>
      ),
    },
    {
      time: "3h ago",
      live: false,
      title: "Nike approved for Sports Marketing partnership",
      subtitle: "€50K budget • 6-month campaign",
      footer: "Approved by Jane Doe",
    },
  ];

  return (
    <div className="bg-dash-surface border border-dash-border rounded-xl p-5 flex-1">
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-semibold text-dash-text">
            Recent Activity
          </h3>
        </div>
        <span className="text-[11px] text-dash-gold cursor-pointer">
          View All
        </span>
      </div>

      <div className="flex flex-col">
        {items.map((item, i) => (
          <div
            key={i}
            className={`flex gap-4 py-3 ${i < items.length - 1 ? "border-b border-dash-border" : ""}`}
          >
            <div className="flex flex-col gap-0.5 flex-1">
              <span className="text-[13px] text-dash-text">{item.title}</span>
              <span className="text-[11px] text-dash-text-dim">
                {item.subtitle}
              </span>
              {item.actions && (
                <div className="flex gap-2 mt-1">
                  {item.actions.map((a) => (
                    <button
                      key={a}
                      className="border border-dash-border bg-dash-bg/5 text-[11px] text-dash-text-muted px-2 py-0.5 hover:bg-dash-bg/10 transition"
                    >
                      {a}
                    </button>
                  ))}
                </div>
              )}
              {item.footer && (
                <div className="flex items-center gap-2 mt-1">
                  <div className="size-4 rounded-lg bg-dash-text-dim" />
                  <span className="text-[11px] text-dash-text-dim">
                    {item.footer}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
