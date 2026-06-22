import { Metadata } from "next";
import PaymentSuccessClient from "./client";

export const metadata: Metadata = {
  title: "Payment Successful | Golafly Academy",
  description: "Your payment for Golafly Academy has been successfully processed.",
};

export default function PaymentSuccessPage() {
  return <PaymentSuccessClient />;
}
