import React from "react";
import { Metadata } from "next";
import PrivacyClient from "./client";

export const metadata: Metadata = {
  title: "Privacy Policy | Golafly",
  description:
    "At Golafly, we are committed to protecting your personal data and respecting your privacy. Please read this Privacy Policy to understand how we collect, use, and safeguard your information.",
};

export default function PrivacyPage() {
  return <PrivacyClient />;
}
