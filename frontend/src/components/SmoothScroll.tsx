"use client";

import { useEffect } from "react";
import type LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/locomotive-scroll.css";

export default function SmoothScroll() {
  useEffect(() => {
    let locomotiveScroll: LocomotiveScroll | null = null;
    let isMounted = true;
    let observer: MutationObserver | null = null;

    const syncModalLock = () => {
      if (!locomotiveScroll) return;
      if (document.documentElement.dataset.modalOpen === "true") {
        locomotiveScroll.stop();
      } else {
        locomotiveScroll.start();
      }
    };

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

      syncModalLock();
      observer = new MutationObserver(syncModalLock);
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-modal-open"],
      });
    };

    initScroll();

    return () => {
      isMounted = false;
      if (observer) observer.disconnect();
      if (locomotiveScroll) {
        locomotiveScroll.destroy();
      }
    };
  }, []);

  return null;
}
