import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";

interface CustomTableSkeletonProps {
  headers: string[];
  rows?: number;
  className?: string;
  enableSelection?: boolean;
}

export const CustomTableSkeleton: React.FC<CustomTableSkeletonProps> = ({
  headers,
  rows = 5,
  className,
  enableSelection = false,
}) => {
  return (
    <div className={`overflow-x-auto ${className || ""}`}>
      <Table className="w-full">
        <TableHeader>
          <TableRow className="border-b border-dash-border bg-dash-surface/60 hover:bg-dash-surface/60">
            {enableSelection && (
              <TableHead className="w-12 py-3 px-4 h-auto">
                <Skeleton className="h-4 w-4 bg-dash-bg/50 rounded" />
              </TableHead>
            )}
            {headers.map((header) => (
              <TableHead
                key={header}
                className="text-xs font-semibold text-dash-text-dim uppercase tracking-wider py-3 px-4 h-auto"
              >
                <Skeleton className="h-3 w-20 bg-dash-bg/50 rounded" />
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <TableRow
              key={rowIndex}
              className={`border-b border-dash-border text-dash-text text-sm transition-colors ${
                rowIndex % 2 === 0 ? "bg-transparent" : "bg-dash-surface/20"
              }`}
            >
              {enableSelection && (
                <TableCell className="w-12 py-3 px-4">
                  <Skeleton className="h-4 w-4 bg-dash-surface/50 rounded" />
                </TableCell>
              )}
              {headers.map((header, colIndex) => (
                <TableCell
                  key={colIndex}
                  className="py-3 px-4 text-dash-text-muted"
                >
                  <Skeleton className="h-4 w-24 bg-dash-surface/50 rounded" />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
