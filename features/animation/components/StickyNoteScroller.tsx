'use client';

import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const StickyNoteScroller: React.FC = () => {
  const [isClient, setIsClient] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Map scroll progress (0 to 1) to vertical position percentage (0% to 100%)
  const yPercent = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  if (!isClient) return null;

  return (
    <div className="fixed right-8 top-32 bottom-32 w-1.5 bg-[#111111]/10 border-l-[2px] border-[#111111] z-50 hidden lg:block">
      {/* Scroll indicator track */}
      <div className="relative w-full h-full">
        {/* Gliding Nappy Badge */}
        <motion.div
          style={{ top: yPercent }}
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-8 bg-[#6366F1] border-[2.5px] border-[#111111] rounded-md shadow-[2.5px_2.5px_0px_#111111] flex flex-col items-center justify-start pt-1 cursor-pointer transition-shadow hover:shadow-[4px_4px_0px_#111111]"
        >
          {/* Ears */}
          <div className="absolute -top-1.5 left-1 w-2.5 h-2 bg-[#6366F1] border-[1.5px] border-[#111111] rounded-t"></div>
          <div className="absolute -top-1.5 right-1 w-2.5 h-2 bg-[#6366F1] border-[1.5px] border-[#111111] rounded-t"></div>
          
          {/* Visor */}
          <div className="w-[24px] h-2 bg-[#111111] rounded-sm flex items-center justify-center gap-1.5">
            <div className="w-1 h-1 bg-white rounded-full"></div>
            <div className="w-1 h-1 bg-white rounded-full"></div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
