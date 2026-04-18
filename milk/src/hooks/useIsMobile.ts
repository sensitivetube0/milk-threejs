import { useEffect, useState } from "react";

export function useIsMobile(breakpoint = 768) {
  // 1. We compute the actual value as the default state on load
  const [isMobile, setIsMobile] = useState(() => 
    window.matchMedia(`(max-width: ${breakpoint - 1}px)`).matches
  );
  
  useEffect(() => {
    const mediaQuery = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    
    // 2. Set listener on media query instead of tracking heavy scroll/resize events
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mediaQuery.addEventListener("change", handler);
    
    return () => mediaQuery.removeEventListener("change", handler);
  }, [breakpoint]);

  return isMobile;
}
