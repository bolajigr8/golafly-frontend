import { Suspense } from "react";
import type { Metadata } from "next";
import RegisterSuccessClient from "./client";

export const metadata: Metadata = {
  title: "Registration Successful | Golafly",
  description: "Your player registration has been successfully submitted.",
};

export default function RegisterSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#050505] flex items-center justify-center text-[#C89C3A]">
          Loading…
        </div>
      }
    >
      <RegisterSuccessClient />
    </Suspense>
  );
}
