"use client";

import { BaseListSheet } from "@/components/shared/BaseListSheet";
import type { Transaction } from "@/services/transactions";
import {
  User,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  Calendar,
  Hash,
  Package,
  DollarSign,
  Clock,
  ExternalLink,
} from "lucide-react";

interface TransactionDetailSheetProps {
  transaction: Transaction | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function TransactionDetailSheet({
  transaction,
  isOpen,
  onClose,
}: TransactionDetailSheetProps) {
  if (!transaction) return null;

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "N/A";
    try {
      return new Date(dateStr).toLocaleString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateStr;
    }
  };

  const statusColors: Record<string, string> = {
    paid: "bg-dash-green/10 text-dash-green border-dash-green/20",
    pending: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
    failed: "bg-dash-red/10 text-dash-red border-dash-red/20",
    cancelled: "bg-gray-500/10 text-gray-400 border-gray-500/20",
  };

  const getProductName = () => {
    if (transaction.paid_for?.program) return transaction.paid_for.program.title;
    if (transaction.paid_for?.academy) return transaction.paid_for.academy.name;
    return "N/A";
  };

  const getProductDetails = () => {
    if (transaction.paid_for?.program) {
      const p = transaction.paid_for.program;
      return `${p.program_category?.name} › ${p.program_subcategory?.name}`;
    }
    if (transaction.paid_for?.academy) {
      const a = transaction.paid_for.academy;
      return `${a.city}, ${a.country_name}`;
    }
    return "";
  };

  const sectionLabel =
    "text-[10px] text-dash-text-dim uppercase tracking-wider font-bold mb-3";
  const rowClass =
    "flex items-start gap-3 py-2.5 border-b border-dash-border/50 last:border-0";
  const iconClass = "size-4 text-dash-text-dim mt-0.5 shrink-0";
  const labelClass = "text-[11px] text-dash-text-dim uppercase tracking-wider min-w-[100px]";
  const valueClass = "text-sm text-dash-text font-medium flex-1";

  return (
    <BaseListSheet
      isOpen={isOpen}
      onClose={onClose}
      headerLines={["Transaction Details", `#${transaction.id} — ${transaction.full_name}`]}
    >
      <div className="px-8 py-6 space-y-8">
        {/* Status Banner */}
        <div className="flex items-center justify-between p-4 bg-dash-surface/50 border border-dash-border/50 rounded-lg">
          <div>
            <div className="text-xs text-dash-text-dim uppercase tracking-wider mb-1">
              Payment Status
            </div>
            <span
              className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${statusColors[transaction.payment_status] || statusColors.pending}`}
            >
              {transaction.payment_status}
            </span>
          </div>
          <div className="text-right">
            <div className="text-xs text-dash-text-dim uppercase tracking-wider mb-1">
              Amount
            </div>
            <div className="text-xl text-dash-text font-bold">
              {transaction.currency} {parseFloat(transaction.amount).toLocaleString()}
            </div>
          </div>
        </div>

        {/* Customer Information */}
        <div>
          <h4 className={sectionLabel}>Customer Information</h4>
          <div className="bg-dash-surface/30 border border-dash-border/40 rounded-lg px-4">
            <div className={rowClass}>
              <User className={iconClass} />
              <span className={labelClass}>Name</span>
              <span className={valueClass}>{transaction.full_name}</span>
            </div>
            <div className={rowClass}>
              <Mail className={iconClass} />
              <span className={labelClass}>Email</span>
              <span className={valueClass}>{transaction.email}</span>
            </div>
            {transaction.phone && (
              <div className={rowClass}>
                <Phone className={iconClass} />
                <span className={labelClass}>Phone</span>
                <span className={valueClass}>{transaction.phone}</span>
              </div>
            )}
            {transaction.country && (
              <div className={rowClass}>
                <MapPin className={iconClass} />
                <span className={labelClass}>Country</span>
                <span className={valueClass}>{transaction.country}</span>
              </div>
            )}
            {transaction.guests && (
              <div className={rowClass}>
                <User className={iconClass} />
                <span className={labelClass}>Guests</span>
                <span className={valueClass}>{transaction.guests}</span>
              </div>
            )}
            {transaction.age && (
              <div className={rowClass}>
                <Hash className={iconClass} />
                <span className={labelClass}>Age</span>
                <span className={valueClass}>{transaction.age}</span>
              </div>
            )}
            {transaction.preferred_position && (
              <div className={rowClass}>
                <User className={iconClass} />
                <span className={labelClass}>Position</span>
                <span className={valueClass}>{transaction.preferred_position}</span>
              </div>
            )}
          </div>
        </div>

        {/* Product Information */}
        <div>
          <h4 className={sectionLabel}>Product Information</h4>
          <div className="bg-dash-surface/30 border border-dash-border/40 rounded-lg px-4">
            <div className={rowClass}>
              <Package className={iconClass} />
              <span className={labelClass}>Type</span>
              <span className={`${valueClass} uppercase text-[12px]`}>
                {transaction.product_type}
              </span>
            </div>
            <div className={rowClass}>
              <Package className={iconClass} />
              <span className={labelClass}>Product</span>
              <span className={valueClass}>{getProductName()}</span>
            </div>
            {getProductDetails() && (
              <div className={rowClass}>
                <MapPin className={iconClass} />
                <span className={labelClass}>Details</span>
                <span className={valueClass}>{getProductDetails()}</span>
              </div>
            )}
          </div>
        </div>

        {/* Payment Information */}
        <div>
          <h4 className={sectionLabel}>Payment Information</h4>
          <div className="bg-dash-surface/30 border border-dash-border/40 rounded-lg px-4">
            <div className={rowClass}>
              <CreditCard className={iconClass} />
              <span className={labelClass}>Method</span>
              <span className={valueClass}>{transaction.payment_method}</span>
            </div>
            <div className={rowClass}>
              <DollarSign className={iconClass} />
              <span className={labelClass}>Amount</span>
              <span className={valueClass}>
                {transaction.currency} {parseFloat(transaction.amount).toLocaleString()}{" "}
                <span className="text-dash-text-dim text-[10px]">
                  ({transaction.amount_minor} minor units)
                </span>
              </span>
            </div>
            {transaction.stripe_payment_intent_id && (
              <div className={rowClass}>
                <ExternalLink className={iconClass} />
                <span className={labelClass}>Stripe PI</span>
                <span className={`${valueClass} text-[12px] font-mono break-all`}>
                  {transaction.stripe_payment_intent_id}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Timestamps */}
        <div>
          <h4 className={sectionLabel}>Timeline</h4>
          <div className="bg-dash-surface/30 border border-dash-border/40 rounded-lg px-4">
            <div className={rowClass}>
              <Clock className={iconClass} />
              <span className={labelClass}>Created</span>
              <span className={valueClass}>{formatDate(transaction.created_at)}</span>
            </div>
            <div className={rowClass}>
              <Calendar className={iconClass} />
              <span className={labelClass}>Paid At</span>
              <span className={valueClass}>{formatDate(transaction.paid_at)}</span>
            </div>
            <div className={rowClass}>
              <Clock className={iconClass} />
              <span className={labelClass}>Updated</span>
              <span className={valueClass}>{formatDate(transaction.updated_at)}</span>
            </div>
          </div>
        </div>
      </div>
    </BaseListSheet>
  );
}
