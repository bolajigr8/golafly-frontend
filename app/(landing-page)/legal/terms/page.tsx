import React from "react";
import { Metadata } from "next";
import TermsClient from "./client";

export const metadata: Metadata = {
  title: "Terms & Conditions | Golafly",
  description:
    "Please read these terms carefully before using Golafly. These Terms & Conditions govern your use of the Golafly platform, including our website, mobile applications, and services.",
};

export default function TermsPage() {
  return <TermsClient />;
}
