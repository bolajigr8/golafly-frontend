import React, { Suspense } from "react";
import ApplyNowClient from "./client";
import ApplyNow from "@/components/apply-now/apply-now";

const ApplyNowPage = () => {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-dash-bg flex items-center justify-center text-dash-gold">
          Loading Application...
        </div>
      }
    >
      {/* <ApplyNow /> */}
      <ApplyNowClient />
    </Suspense>
  );
};

export default ApplyNowPage;
