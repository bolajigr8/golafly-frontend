/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import {
  Search,
  Eye,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import CustomTable from "@/components/shared/CustomTable";
import { useGetTransactions } from "@/hooks/use-transactions";
import { BaseListSheet } from "@/components/shared/BaseListSheet";
import type { Transaction } from "@/services/transactions";
import { FetchLoadingAndEmptyState } from "@/components/shared/FetchLoadinAndEmptyState";
import { CustomTableSkeleton } from "@/components/shared/CustomTableSkeleton";
import CustomTableEmptyState from "@/components/shared/CustomTableEmptyState";
import { Card, CardContent } from "@/components/ui/card";
import { ReusableTab } from "@/components/shared/ReusableTab";
import TransactionDetailSheet from "./transaction-detail-sheet";

export default function TransactionsOverview() {
  const { data: txResponse, isLoading } = useGetTransactions();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  // Detail sheet state
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const headers = ["Customer", "Product", "Amount", "Status", "Date", "Actions"];

  const headerKeyMap = {
    Customer: "customer_cell",
    Product: "product_cell",
    Amount: "amount_cell",
    Status: "status_cell",
    Date: "date_cell",
    Actions: "actions_cell",
  };

  const transactions = txResponse?.data || [];

  const filteredTransactions = transactions.filter((tx: Transaction) => {
    const matchesSearch =
      tx.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || tx.payment_status === statusFilter;
    const matchesType =
      typeFilter === "all" || tx.product_type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const statusColors: Record<string, string> = {
    paid: "bg-dash-green/10 text-dash-green border-dash-green/20",
    pending: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
    failed: "bg-dash-red/10 text-dash-red border-dash-red/20",
    cancelled: "bg-gray-500/10 text-gray-400 border-gray-500/20",
  };

  const getProductName = (tx: Transaction) => {
    if (tx.paid_for?.program) return tx.paid_for.program.title;
    if (tx.paid_for?.academy) return tx.paid_for.academy.name;
    return "N/A";
  };

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  const tableData = filteredTransactions.map((row: Transaction) => ({
    id: row.id,
    customer_cell: (
      <div>
        <div className="font-medium text-dash-text text-sm">{row.full_name}</div>
        <div className="text-[11px] text-dash-text-dim">{row.email}</div>
      </div>
    ),
    product_cell: (
      <div>
        <div className="text-dash-text text-sm font-medium truncate max-w-[180px]">
          {getProductName(row)}
        </div>
        <div className="text-[10px] text-dash-text-dim uppercase tracking-wider">
          {row.product_type}
        </div>
      </div>
    ),
    amount_cell: (
      <div className="text-dash-text text-sm font-semibold">
        {row.currency} {parseFloat(row.amount).toLocaleString()}
      </div>
    ),
    status_cell: (
      <span
        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${statusColors[row.payment_status] || statusColors.pending}`}
      >
        {row.payment_status}
      </span>
    ),
    date_cell: (
      <div className="flex flex-col text-xs">
        <span className="text-dash-text-muted">
          {row.paid_at ? formatDate(row.paid_at) : "Not paid"}
        </span>
        <span className="text-dash-text-dim text-[10px]">
          Created {formatDate(row.created_at)}
        </span>
      </div>
    ),
    actions_cell: (
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => {
            setSelectedTx(row);
            setIsDetailOpen(true);
          }}
          className="size-8 text-dash-text-dim hover:text-dash-text hover:bg-dash-surface"
        >
          <Eye className="size-4" />
        </Button>
      </div>
    ),
  }));

  const filterButtonClass = (active: boolean) =>
    `px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider rounded-sm border transition-all ${
      active
        ? "bg-dash-gold/10 text-dash-gold border-dash-gold/30"
        : "bg-transparent text-dash-text-dim border-dash-border hover:text-dash-text hover:border-dash-text-dim"
    }`;

  return (
    <Card className="pt-[25px] border pb-[18px] shadow-none rounded-[2px] px-[16px] md:px-[40px]">
      <ReusableTab
        label="Transactions"
        textClassName=" mt-[15px] mb-[16px]"
      />

      {/* Filters Row */}
      <div className="flex flex-col gap-4 mb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-dash-text-dim" />
            <Input
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-dash-surface border-dash-border text-dash-text placeholder:text-dash-text-dim focus-visible:ring-dash-gold/50"
            />
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] text-dash-text-dim uppercase tracking-wider mr-1">Status:</span>
          {["all", "paid", "pending", "failed"].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={filterButtonClass(statusFilter === s)}
            >
              {s}
            </button>
          ))}
          <span className="text-dash-border mx-2">|</span>
          <span className="text-[10px] text-dash-text-dim uppercase tracking-wider mr-1">Type:</span>
          {["all", "program", "academy", "offer"].map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={filterButtonClass(typeFilter === t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <CardContent className="p-0 mt-[12px]">
        <FetchLoadingAndEmptyState
          isLoading={isLoading}
          contentClassName="block"
          numberOfSkeleton={1}
          data={transactions?.length ?? 0}
          emptyState={<CustomTableEmptyState headers={headers} />}
          skeleton={<CustomTableSkeleton headers={headers} rows={4} />}
        >
          <CustomTable
            headers={headers}
            headerKeyMap={headerKeyMap}
            data={tableData}
            className={isLoading ? "opacity-50 pointer-events-none" : ""}
          />
        </FetchLoadingAndEmptyState>
      </CardContent>

      {/* Detail Sheet */}
      <TransactionDetailSheet
        transaction={selectedTx}
        isOpen={isDetailOpen}
        onClose={() => {
          setIsDetailOpen(false);
          setSelectedTx(null);
        }}
      />
    </Card>
  );
}
