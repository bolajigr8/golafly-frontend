import React from "react";
import { Metadata } from "next";
import ApplyNowClient from "./client";

export const metadata: Metadata = {
  title: "Apply to Become a City Partner | Golafly",
  description:
    "Apply to become a Golafly City Partner and build football opportunities in your city. Join our global network of scouts, coaches, and football professionals.",
};

export default function ApplyNowPage() {
  return <ApplyNowClient />;
}
