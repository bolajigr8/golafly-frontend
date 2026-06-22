import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface CustomTableEmptyStateProps {
  headers: string[];
  emptyMessage?: string;
  enableSelection?: boolean;
}

const CustomTableEmptyState: React.FC<CustomTableEmptyStateProps> = ({
  headers,
  emptyMessage = "No data available.",
  enableSelection = false,
}) => {
  return (
    <div className="overflow-x-auto">
      <Table className="w-full">
        <TableHeader>
          <TableRow className="border-b border-dash-border bg-dash-surface/60 hover:bg-dash-surface/60">
            {enableSelection && <TableHead className="w-12 py-3 px-4 h-auto" />}
            {headers.map((header) => (
              <TableHead
                key={header}
                className="text-xs font-semibold text-dash-text-dim uppercase tracking-wider py-3 px-4 h-auto"
              >
                {header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow className="border-b border-dash-border bg-transparent hover:bg-transparent">
            <TableCell
              colSpan={headers.length + (enableSelection ? 1 : 0)}
              className="py-12 px-4 text-center"
            >
              <div className="flex flex-col items-center justify-center gap-2">
                <p className="text-sm font-medium text-dash-text">
                  {emptyMessage}
                </p>
                <p className="text-xs text-dash-text-dim">
                  No records to display
                </p>
              </div>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
};

export default CustomTableEmptyState;
