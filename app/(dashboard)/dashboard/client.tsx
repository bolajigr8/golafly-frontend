"use client";

import {
  FileText,
  Clock,
  CheckCircle,
  DollarSign,
  Globe,
  Trophy,
} from "lucide-react";
import {
  StatCard,
  type StatCardProps,
} from "@/components/dashboard/overview/stat-card";
import { ApplicationJourney } from "@/components/dashboard/overview/application-journey";
import { ApplicationTrends } from "@/components/dashboard/overview/application-trends";
import { ProgramDistribution } from "@/components/dashboard/overview/program-distribution";
import { RecentActivity } from "@/components/dashboard/overview/recent-activity";
import { MapVisualization } from "@/components/dashboard/overview/map-visualization";

const stats: StatCardProps[] = [
  {
    label: "Total Applications",
    value: "348",
    icon: <FileText className="size-4.5 text-dash-text-muted" />,
    change: { value: "12%", positive: true },
    note: "vs last month",
  },
  {
    label: "Pending Review",
    value: "42",
    icon: <Clock className="size-4.5 text-dash-text-muted" />,
    change: { value: "8%", positive: true },
    note: "bottleneck easing",
  },
  {
    label: "Approved",
    value: "286",
    icon: <CheckCircle className="size-4.5 text-dash-text-muted" />,
    change: { value: "18%", positive: true },
    note: "conversion rate",
  },
  {
    label: "Revenue",
    value: "€124,500",
    icon: <DollarSign className="size-4.5 text-dash-text-muted" />,
    change: { value: "24%", positive: true },
    note: "vs last month",
  },
  {
    label: "Countries",
    value: "42",
    icon: <Globe className="size-4.5 text-dash-text-muted" />,
    change: { value: "3", positive: true },
    note: "new markets",
  },
  {
    label: "Signed Players",
    value: "156",
    icon: <Trophy className="size-4.5 text-dash-text-muted" />,
    note: "Active roster",
  },
];

export default function DashboardClient() {
  return (
    <div className=" flex flex-col gap-6">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-semibold text-dash-text">Dashboard</h1>
        <p className="text-sm text-dash-text-muted mt-1">
          Overview of your platform performance and application metrics.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      {/* Application Journey Funnel */}
      <ApplicationJourney />

      {/* Charts Row: Trends + Distribution */}
      <div className="flex flex-col lg:flex-row gap-6">
        <RecentActivity />
        <ProgramDistribution />
      </div>

      {/* Bottom Row: Activity + Map */}
      {/* <div className="flex flex-col lg:flex-row gap-6">
        <ApplicationTrends />
      </div> */}
    </div>
  );
}
