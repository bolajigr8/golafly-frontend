"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/* ── Section wrapper ─────────────────────────────────────────────── */
export function LegalSection({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-28"
    >
      <div className="flex items-baseline gap-4 pb-4 mb-6 border-b border-black/10 dark:border-white/10">
        <span className="font-mono text-[11px] tracking-[0.25em] text-[#76B900] dark:text-[#a3ff00] font-bold pt-1">
          {number}
        </span>
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#1A1C19] dark:text-white">
          {title}
        </h2>
      </div>
      <div className="space-y-5 text-[15px] leading-relaxed text-gray-600 dark:text-gray-400">
        {children}
      </div>
    </motion.section>
  );
}

/* ── Sub-heading inside a section (4.1 Pricing etc.) ─────────────── */
export function LegalSubheading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mt-6 mb-2 text-base font-bold text-[#1A1C19] dark:text-white">
      {children}
    </h3>
  );
}

/* ── Lime-checkmark list ─────────────────────────────────────────── */
export function LegalList({
  items,
  className,
}: {
  items: React.ReactNode[];
  className?: string;
}) {
  return (
    <ul className={cn("space-y-2.5", className)}>
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-3">
          <Check
            size={14}
            strokeWidth={2.5}
            className="mt-1 shrink-0 text-[#76B900] dark:text-[#a3ff00]"
          />
          <span className="flex-1">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* ── Sub-list (nested) ───────────────────────────────────────────── */
export function LegalSubList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="mt-2 ml-7 space-y-1.5 list-disc marker:text-[#76B900] dark:marker:text-[#a3ff00]">
      {items.map((item, idx) => (
        <li key={idx} className="pl-1">
          {item}
        </li>
      ))}
    </ul>
  );
}

/* ── Highlighted callout card ────────────────────────────────────── */
export function LegalCallout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-4 rounded-2xl border border-black/5 dark:border-white/5 bg-[#F1F3EE] dark:bg-[#0D0D0D] p-6">
      {children}
    </div>
  );
}

/* ── Contact card ────────────────────────────────────────────────── */
export function LegalContactCard({
  email = "contact@golafly.com",
  website = "https://www.golafly.com",
}: {
  email?: string;
  website?: string;
}) {
  return (
    <div className="mt-4 rounded-2xl border border-[#a3ff00]/20 bg-[#a3ff00]/[0.04] dark:bg-[#a3ff00]/[0.06] p-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-[#a3ff00]" />
        <span className="font-mono text-[10px] uppercase tracking-[0.28em] font-bold text-[#76B900] dark:text-[#a3ff00]">
          Golafly Support Team
        </span>
      </div>
      <div className="space-y-2 text-[13px]">
        <p className="flex gap-2 items-center">
          <span className="font-bold text-[#1A1C19] dark:text-white">Email</span>
          <span className="text-gray-400">·</span>
          <a
            href={`mailto:${email}`}
            className="text-[#76B900] dark:text-[#a3ff00] hover:underline"
          >
            {email}
          </a>
        </p>
        <p className="flex gap-2 items-center">
          <span className="font-bold text-[#1A1C19] dark:text-white">Website</span>
          <span className="text-gray-400">·</span>
          <a
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#76B900] dark:text-[#a3ff00] hover:underline"
          >
            {website.replace(/^https?:\/\//, "")}
          </a>
        </p>
      </div>
    </div>
  );
}

/* ── Inline link ─────────────────────────────────────────────────── */
export function LegalLink({
  href,
  children,
  external,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="text-[#76B900] dark:text-[#a3ff00] hover:underline font-medium"
      >
        {children}
      </a>
    );
  }
  return (
    <Link
      href={href}
      className="text-[#76B900] dark:text-[#a3ff00] hover:underline font-medium"
    >
      {children}
    </Link>
  );
}
