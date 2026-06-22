import { Metadata } from "next";
import PaymentCancelledClient from "./client";

export const metadata: Metadata = {
  title: "Payment Cancelled | Golafly Academy",
  description: "The payment for your Golafly Academy application was cancelled.",
};

export default function PaymentCancelledPage() {
  return <PaymentCancelledClient />;
}
