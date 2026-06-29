import { useEffect, useRef, useState } from 'react';

export const useMouseVectors = (containerRef: React.RefObject<HTMLDivElement | null>) => {
  const mouseRef = useRef({ x: 300, y: 300 });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Calculate mouse position relative to container
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [containerRef]);

  // Return helper to calculate pupil offsets from a center coordinate (cx, cy)
  const getPupilOffset = (cx: number, cy: number, maxDistance: number = 6) => {
    if (!isClient) return { px: 0, py: 0 };
    const dx = mouseRef.current.x - cx;
    const dy = mouseRef.current.y - cy;
    const angle = Math.atan2(dy, dx);
    const distance = Math.min(maxDistance, Math.hypot(dx, dy) * 0.08);
    return {
      px: Math.cos(angle) * distance,
      py: Math.sin(angle) * distance,
    };
  };

  return {
    mouseRef,
    getPupilOffset,
  };
};
