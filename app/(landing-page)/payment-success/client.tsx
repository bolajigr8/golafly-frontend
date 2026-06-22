"use client";

import { useEffect, useRef } from "react";
import PaymentResult from "@/components/payment/payment-result";

export default function PaymentSuccessClient() {
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;

    const raw = sessionStorage.getItem("golafly_payment_data");
    if (!raw) return;

    let data: unknown;
    try {
      data = JSON.parse(raw);
    } catch {
      return;
    }

    sessionStorage.removeItem("golafly_payment_data");

    fetch("/api/hubspot/payment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).catch(() => {
      // silent — payment already went through, don't surface tracking errors to the user
    });
  }, []);

  return (
    <section className="bg-lp-bg min-h-[80vh] py-20">
      <PaymentResult
        type="success"
        title="Payment Successful!"
        message="Thank you. Your payment has been confirmed."
        actionText="Back to Home"
        actionHref="/"
      />
    </section>
  );
}
