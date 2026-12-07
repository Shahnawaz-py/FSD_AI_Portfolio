"use client";

import { useEffect } from "react";
import type LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/locomotive-scroll.css";

export default function SmoothScroll() {
  useEffect(() => {
    let locomotiveScroll: LocomotiveScroll | null = null;
    let isMounted = true;

    const initScroll = async () => {
      const LocomotiveScrollModule = (await import("locomotive-scroll")).default;
      if (!isMounted) return;

      locomotiveScroll = new LocomotiveScrollModule({
        lenisOptions: {
          lerp: 0.08,
          duration: 1.2,
          smoothWheel: true,
          wheelMultiplier: 0.9,
        },
      });
    };

    initScroll();

    return () => {
      isMounted = false;
      if (locomotiveScroll) {
        locomotiveScroll.destroy();
      }
    };
  }, []);

  return null;
}
