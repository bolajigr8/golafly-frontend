"use client";

import React from "react";
import { useGetProgramsAdmin } from "@/hooks/use-programs-admin";
import { useGetProgramCategoriesAdmin } from "@/hooks/useGetProgramCategoriesAdmin";
import { Package, Layers, CheckCircle2, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProgramOverview() {
  const { data: programsResponse } = useGetProgramsAdmin();
  const { data: categoriesResponse } = useGetProgramCategoriesAdmin();

  const totalPrograms = programsResponse?.data?.length || 0;
  const totalCategories = categoriesResponse?.data?.length || 0;
  const activePrograms = programsResponse?.data?.filter(p => p.status).length || 0;
  const inactivePrograms = totalPrograms - activePrograms;

  const stats = [
    {
      title: "Total Programs",
      value: totalPrograms,
      icon: Package,
      color: "text-dash-gold",
      bg: "bg-dash-gold/10",
    },
    {
      title: "Categories",
      value: totalCategories,
      icon: Layers,
      color: "text-dash-blue",
      bg: "bg-dash-blue/10",
    },
    {
      title: "Active Programs",
      value: activePrograms,
      icon: CheckCircle2,
      color: "text-dash-green",
      bg: "bg-dash-green/10",
    },
    {
      title: "Inactive",
      value: inactivePrograms,
      icon: AlertCircle,
      color: "text-dash-red",
      bg: "bg-dash-red/10",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="bg-dash-surface border-dash-border">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-xs font-medium text-dash-text-muted uppercase tracking-wider">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.bg}`}>
                <stat.icon className={`size-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-dash-text">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-dash-surface border-dash-border">
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-dash-text">Recent Programs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {programsResponse?.data?.slice(0, 5).map((program) => (
                <div key={program.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="size-8 rounded bg-dash-bg-secondary border border-dash-border flex items-center justify-center">
                      <Package className="size-4 text-dash-text-dim" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-dash-text">{program.title}</div>
                      <div className="text-xs text-dash-text-dim lowercase tracking-tight">{program.slug}</div>
                    </div>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${program.status ? 'bg-dash-green/10 text-dash-green' : 'bg-dash-red/10 text-dash-red'}`}>
                    {program.status ? 'Active' : 'Inactive'}
                  </span>
                </div>
              ))}
              {(!programsResponse?.data || programsResponse.data.length === 0) && (
                <p className="text-xs text-dash-text-dim italic">No programs found.</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-dash-surface border-dash-border">
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-dash-text">Category Distribution</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
              {categoriesResponse?.data?.slice(0, 5).map((cat) => (
                <div key={cat.id} className="flex items-center justify-between">
                  <div className="text-sm text-dash-text">{cat.name}</div>
                  <div className="text-xs text-dash-text-dim">{cat.status ? 'Online' : 'Offline'}</div>
                </div>
              ))}
              {(!categoriesResponse?.data || categoriesResponse.data.length === 0) && (
                <p className="text-xs text-dash-text-dim italic">No categories found.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
