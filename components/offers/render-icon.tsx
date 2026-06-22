"use client";

import Image from "next/image";

export function RenderIcon({ 
  value, 
  fallback = "⚽", 
  className = "size-full object-contain" 
}: { 
  value?: string | null; 
  fallback?: string;
  className?: string;
}) {
  if (!value) return <span className="text-[24px] lg:text-[28px]">{fallback}</span>;
  
  const isUrl = value.startsWith("http") || value.startsWith("/");
  
  if (isUrl) {
    return (
      <div className="relative size-full">
         <Image 
          src={value?.replace(/^http:\/\/localhost\//, "https://api.golafly.com/")} 
          alt="Icon" 
          fill 
          className={className}
        />
      </div>
    );
  }

  return <span className="text-[24px] lg:text-[28px]">{value}</span>;
}
