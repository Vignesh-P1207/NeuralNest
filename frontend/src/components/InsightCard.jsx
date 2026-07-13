import React from 'react';
import { Feather } from 'lucide-react';

export default function InsightCard({ pattern }) {
  if (!pattern) return null;
  
  return (
    <div className="relative mx-[18px] gradient-border-gold-magenta-cyan my-2 z-10">
      <div className="gradient-border-inner px-[13px] py-[11px] flex gap-[9px] items-start">
        <Feather className="text-gold w-4 h-4 mt-[1px] flex-shrink-0" />
        <p className="font-cormorant italic text-[#F0EBFF] text-[15px] leading-relaxed m-0">
          {pattern}
        </p>
      </div>
    </div>
  );
}
