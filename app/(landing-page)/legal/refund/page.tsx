import React from "react";
import { Metadata } from "next";
import RefundClient from "./client";

export const metadata: Metadata = {
  title: "Refund Policy | Golafly",
  description:
    "Please read this refund policy carefully to understand the conditions regarding purchases on Golafly.",
};

export default function RefundPage() {
  return <RefundClient />;
}
