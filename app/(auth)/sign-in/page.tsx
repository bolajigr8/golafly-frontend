import { Suspense } from "react";
import { SignInClient } from "./client";

export const metadata = {
  title: "Sign in | GOLAFLY",
  description: "Sign in to your GOLAFLY admin account",
};

export default function SignInPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-dash-bg flex items-center justify-center text-dash-gold">Loading...</div>}>
      <SignInClient />
    </Suspense>
  );
}
