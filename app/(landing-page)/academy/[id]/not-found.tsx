import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

export default function AcademyNotFound() {
  return (
    <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center px-6">
      <div className="max-w-lg w-full text-center">
        {/* Icon */}
        <div className="flex items-center justify-center w-20 h-20 rounded-[24px] bg-[#a3ff00]/10 border border-[#a3ff00]/20 mx-auto mb-8">
          <SearchX size={36} className="text-[#a3ff00]" strokeWidth={1.5} />
        </div>

        {/* Label */}
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#76B900] dark:text-[#a3ff00] mb-4">
          Academy Not Found
        </p>

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-[#1A1C19] dark:text-white uppercase mb-6 leading-[0.95]">
          This Academy <br />
          <span className="text-[#a3ff00]">Doesn&apos;t Exist</span>
        </h1>

        {/* Description */}
        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-10 max-w-sm mx-auto">
          The academy you&apos;re looking for either doesn&apos;t exist or has been removed.
          Browse our available academies below.
        </p>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-10">
          <div className="flex-1 h-px bg-black/5 dark:bg-white/5" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
            What you can do
          </span>
          <div className="flex-1 h-px bg-black/5 dark:bg-white/5" />
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/academy"
            className="flex items-center gap-2 bg-[#a3ff00] text-black px-8 py-4 rounded-full font-black uppercase text-sm tracking-widest hover:scale-105 active:scale-95 transition-transform shadow-lg shadow-[#a3ff00]/20"
          >
            Browse All Academies
          </Link>
          <Link
            href="/"
            className="flex items-center gap-2 text-gray-500 dark:text-gray-400 font-bold text-sm uppercase tracking-widest hover:text-[#a3ff00] transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
