"use client";

import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";

/* eslint-disable @typescript-eslint/no-explicit-any */

type TableRowData = Record<
  string,
  React.ReactNode | string | number | null | object
>;

interface CustomTableProps<T extends TableRowData = TableRowData> {
  headers: string[];
  data?: T[];
  headerKeyMap: Record<string, string>;
  enableSelection?: boolean;
  selectedRows?: Set<string | number>;
  onSelectRow?: (id: string | number, isSelected: boolean) => void;
  onSelectAllRows?: (isSelected: boolean) => void;
  getId?: (row: T) => string | number;
  className?: string;
}

// Helper to get nested values
const getNestedValue = (obj: any, path: string): any => {
  const parts = path.split(".");
  let current: any = obj;
  for (const part of parts) {
    if (current === null || typeof current !== "object" || !(part in current))
      return undefined;
    current = current[part];
  }
  return current;
};

/**
 * Type guard to check if a value is a React element with props.children.
 */
const hasChildren = (
  value: any,
): value is React.ReactElement<{ children?: any }> =>
  React.isValidElement(value) && value.props !== undefined;

/**
 * Recursively extracts text content from a string, number, or React element.
 */
export const extractText = (value: any): string => {
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }

  if (hasChildren(value)) {
    const { children } = value.props;

    if (typeof children === "string" || typeof children === "number") {
      return String(children);
    }

    if (Array.isArray(children)) {
      return children.map(extractText).join(" ");
    }

    return extractText(children);
  }

  return "";
};

/**
 * Checks whether the given value resembles a currency string.
 */
export const isCurrencyLike = (value: any): boolean => {
  const text = extractText(value).trim();

  if (!text) return false;

  // Remove known currency symbols (₦, $, €, etc.)
  const cleaned = text.replace(/^[₦$€£¥₹]/, "").trim();

  const sign = cleaned.startsWith("-") ? "-" : "";
  const rest = sign ? cleaned.slice(1).trim() : cleaned;

  // Matches: "1,000", "1000.00", "USD 1,000.00"
  const match = rest.match(/^([A-Z]{3})?\s?(\d{1,3}(,\d{3})*|\d+)(\.\d+)?$/);

  if (!match) return false;

  const numericPart = match[2]?.replace(/,/g, "");
  if (numericPart === undefined || numericPart === "") return false;

  return !isNaN(Number((sign || "") + numericPart));
};

/**
 * Checks if a column is currency-like based on sample data.
 */
const isCurrencyColumn = (
  keyPath: string,
  data: TableRowData[] = [],
): boolean => {
  const sampleSize = Math.min(data.length, 5);
  let currencyLikeCount = 0;

  for (let i = 0; i < sampleSize; i++) {
    const val = getNestedValue(data[i], keyPath);
    if (isCurrencyLike(val)) {
      currencyLikeCount++;
    }
  }

  return currencyLikeCount >= Math.ceil(sampleSize / 2);
};

const CustomTable = <T extends TableRowData>({
  headers,
  data,
  headerKeyMap,
  enableSelection = false,
  selectedRows,
  onSelectRow,
  onSelectAllRows,
  getId,
  className,
}: CustomTableProps<T>) => {
  const allRowsSelected =
    enableSelection &&
    data &&
    data.length > 0 &&
    selectedRows?.size === data.length;

  const isIndeterminate =
    enableSelection &&
    data &&
    data.length > 0 &&
    selectedRows &&
    selectedRows.size > 0 &&
    selectedRows.size < data.length;

  const renderTableRows = data?.map((row, rowIndex) => {
    const typedRow: T = row;
    const rowId =
      enableSelection && getId
        ? getId(typedRow)
        : (row as any).id?.toString() || rowIndex;
    const isRowSelected = enableSelection && selectedRows?.has(rowId);

    return (
      <TableRow
        key={rowId}
        className={`border-b border-dash-border text-dash-text text-sm transition-colors hover:bg-dash-surface/40 ${
          isRowSelected
            ? "bg-dash-gold-bg"
            : rowIndex % 2 === 0
              ? "bg-transparent"
              : "bg-dash-surface/20"
        }`}
      >
        {enableSelection && (
          <TableCell className="w-12 py-3 px-4">
            <Checkbox
              checked={isRowSelected}
              onCheckedChange={(checked) => onSelectRow?.(rowId, !!checked)}
            />
          </TableCell>
        )}
        {headers.map((header) => {
          const keyPath = headerKeyMap[header];
          const cellValue = getNestedValue(typedRow, keyPath);
          const isCostCode = header
            .toLowerCase()
            .replace(/[_\s-]/g, "")
            .includes("costcode");
          const alignRight = !isCostCode && isCurrencyColumn(keyPath, data);

          return (
            <TableCell
              key={`${rowId}-${header}`}
              className={`py-3 px-4 text-dash-text-muted overflow-hidden ${alignRight ? "text-right" : ""}`}
            >
              <div className="truncate">
                {cellValue !== undefined ? cellValue : "-"}
              </div>
            </TableCell>
          );
        })}
      </TableRow>
    );
  });

  return (
    <div className={`overflow-x-auto ${className || ""}`}>
      <Table className="w-full">
        <TableHeader>
          <TableRow className="border-b border-dash-border bg-dash-surface/60 hover:bg-dash-surface/60">
            {enableSelection && (
              <TableHead className="w-12 py-3 px-4 h-auto">
                <Checkbox
                  checked={isIndeterminate ? "indeterminate" : allRowsSelected}
                  onCheckedChange={(checked) => onSelectAllRows?.(!!checked)}
                />
              </TableHead>
            )}
            {headers.map((header) => {
              const keyPath = headerKeyMap[header];
              const isCostCode = header
                .toLowerCase()
                .replace(/[_\s-]/g, "")
                .includes("costcode");
              const alignRight = !isCostCode && isCurrencyColumn(keyPath, data);

              return (
                <TableHead
                  key={header}
                  className={`text-xs font-semibold text-dash-text-dim uppercase tracking-wider py-3 px-4 h-auto ${alignRight ? "text-right" : ""}`}
                >
                  {header}
                </TableHead>
              );
            })}
          </TableRow>
        </TableHeader>
        <TableBody>{renderTableRows}</TableBody>
      </Table>
    </div>
  );
};

export default CustomTable;
