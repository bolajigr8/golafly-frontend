"use client";

import Link from "next/link";

export default function GetInTouch() {
  return (
    <section className="relative w-full bg-lp-bg py-[60px] lg:py-[80px]">
      <div className="w-full max-w-[1360px] mx-auto px-[20px] lg:px-[60px]">
        <div className="flex items-center justify-center">
          <Link href="/apply-now" className="btn-primary">
            GET IN TOUCH
          </Link>
        </div>
      </div>
    </section>
  );
}
