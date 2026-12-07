"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, useSpring, AnimatePresence } from "framer-motion";

interface NavItem {
  label: string;
  id: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", id: "top" },
  { label: "About", id: "identity" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "arsenal" },
  { label: "Education", id: "education" },
  { label: "Contact", id: "contact" },
];

/**
 * 3D Adaptive Navigation Pill
 * Floating bottom navigation with hover/tap expansion and smooth section scrolling.
 */
export const PillBase: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("top");
  const [expanded, setExpanded] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const transitionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const interactiveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const itemsInteractiveRef = useRef<boolean>(false);

  const pillWidth = useSpring(140, { stiffness: 220, damping: 25, mass: 1 });
  const pillShift = useSpring(0, { stiffness: 220, damping: 25, mass: 1 });

  const getExpandedWidth = useCallback(() => {
    if (typeof window === "undefined") return 640;
    return Math.min(640, Math.max(300, window.innerWidth - 16));
  }, []);

  const expandPill = useCallback(() => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    if (interactiveTimeoutRef.current) {
      clearTimeout(interactiveTimeoutRef.current);
    }
    itemsInteractiveRef.current = false;
    interactiveTimeoutRef.current = setTimeout(() => {
      itemsInteractiveRef.current = true;
    }, 120);
    setExpanded(true);
    pillWidth.set(getExpandedWidth());
  }, [getExpandedWidth, pillWidth]);

  const scheduleCollapse = useCallback(
    (delay = 600) => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
      hoverTimeoutRef.current = setTimeout(() => {
        itemsInteractiveRef.current = false;
        setExpanded(false);
        pillWidth.set(140);
      }, delay);
    },
    [pillWidth]
  );

  useEffect(() => {
    if (pathname.startsWith("/projects") || pathname.startsWith("/education")) {
      return;
    }
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      let current = "top";
      for (const item of NAV_ITEMS) {
        if (item.id.startsWith("/")) continue;
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
      if (transitionTimeoutRef.current) clearTimeout(transitionTimeoutRef.current);
      if (interactiveTimeoutRef.current) clearTimeout(interactiveTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.closest("nav")?.contains(e.target as Node)
      ) {
        scheduleCollapse(0);
      }
    };
    const handleResize = () => {
      pillWidth.set(getExpandedWidth());
    };
    document.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("resize", handleResize);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("resize", handleResize);
    };
  }, [expanded, getExpandedWidth, pillWidth, scheduleCollapse]);

  const handleMouseEnter = () => {
    expandPill();
  };

  const handleMouseLeave = () => {
    scheduleCollapse(600);
  };

  const handleCollapsedTap = () => {
    if (!expanded) {
      expandPill();
    }
  };

  const handleSectionClick = (sectionId: string) => {
    if (!itemsInteractiveRef.current) {
      return;
    }
    setIsTransitioning(true);
    setActiveSection(sectionId);
    scheduleCollapse(120);

    if (sectionId.startsWith("/")) {
      router.push(sectionId);
    } else {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        router.push(sectionId === "top" ? "/" : `/#${sectionId}`);
      }
    }

    if (transitionTimeoutRef.current) {
      clearTimeout(transitionTimeoutRef.current);
    }
    transitionTimeoutRef.current = setTimeout(() => {
      setIsTransitioning(false);
    }, 400);
  };

  const activeItem = NAV_ITEMS.find((item) => item.id === activeSection) ?? NAV_ITEMS[0];

  return (
    <motion.nav
      aria-label="Primary navigation"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleCollapsedTap}
      className="relative rounded-full max-w-[calc(100vw-16px)]"
      style={{
        width: pillWidth,
        height: "56px",
        background:
          "linear-gradient(135deg, rgba(255, 255, 255, 0.48) 0%, rgba(255, 255, 255, 0.24) 48%, rgba(232, 242, 255, 0.42) 100%)",
        backdropFilter: "blur(24px) saturate(190%) brightness(1.06)",
        WebkitBackdropFilter: "blur(24px) saturate(190%) brightness(1.06)",
        border: "1px solid rgba(255, 255, 255, 0.62)",
        boxShadow: expanded
          ? `
            0 14px 36px -6px rgba(0, 18, 72, 0.22),
            0 4px 14px rgba(0, 0, 0, 0.08),
            inset 0 1.5px 1.5px rgba(255, 255, 255, 0.92),
            inset 0 -1.5px 2px rgba(255, 255, 255, 0.45),
            inset 1px 0 2px rgba(255, 255, 255, 0.50),
            inset -1px 0 2px rgba(255, 255, 255, 0.50)
          `
          : isTransitioning
            ? `
            0 12px 32px -6px rgba(0, 18, 72, 0.24),
            0 4px 12px rgba(0, 0, 0, 0.08),
            inset 0 1.5px 1.5px rgba(255, 255, 255, 0.95),
            inset 0 -1.5px 2px rgba(255, 255, 255, 0.48),
            inset 0 0 18px rgba(255, 255, 255, 0.28)
          `
            : `
            0 10px 28px -6px rgba(0, 18, 72, 0.20),
            0 3px 10px rgba(0, 0, 0, 0.07),
            inset 0 1.5px 1.5px rgba(255, 255, 255, 0.90),
            inset 0 -1.5px 2px rgba(255, 255, 255, 0.42),
            inset 1px 0 2px rgba(255, 255, 255, 0.45),
            inset -1px 0 2px rgba(255, 255, 255, 0.45)
          `,
        x: pillShift,
        overflow: "hidden",
        transition: "box-shadow 0.3s ease-out, background 0.3s ease-out",
      }}
    >
      {/* Top specular glass rim */}
      <div
        className="absolute inset-x-3 top-0 rounded-t-full pointer-events-none"
        style={{
          height: "1.5px",
          background:
            "linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.95) 20%, rgba(255, 255, 255, 1) 50%, rgba(255, 255, 255, 0.95) 80%, rgba(255, 255, 255, 0) 100%)",
        }}
      />

      {/* Top curved glass refraction sheen */}
      <div
        className="absolute inset-x-1 top-0 rounded-full pointer-events-none"
        style={{
          height: "52%",
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.48) 0%, rgba(255, 255, 255, 0.14) 55%, rgba(255, 255, 255, 0) 100%)",
        }}
      />

      {/* Subtle diagonal specular lens reflection */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background:
            "linear-gradient(125deg, rgba(255, 255, 255, 0.36) 0%, rgba(255, 255, 255, 0.08) 38%, rgba(200, 224, 255, 0.08) 68%, rgba(255, 255, 255, 0.24) 100%)",
        }}
      />

      {/* Soft specular highlight streak */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          left: expanded ? "14%" : "18%",
          top: "14%",
          width: expanded ? "150px" : "64px",
          height: "12px",
          background:
            "radial-gradient(ellipse at center, rgba(255, 255, 255, 0.78) 0%, rgba(255, 255, 255, 0.22) 55%, rgba(255, 255, 255, 0) 100%)",
          filter: "blur(3px)",
          transform: "rotate(-8deg)",
          transition: "all 0.3s ease",
        }}
      />

      {/* Bottom Fresnel glass bounce */}
      <div
        className="absolute inset-x-4 bottom-0 rounded-b-full pointer-events-none"
        style={{
          height: "24%",
          background:
            "linear-gradient(0deg, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0) 100%)",
        }}
      />

      {/* Navigation items container */}
      <div
        ref={containerRef}
        className="relative z-10 h-full flex items-center justify-center px-2 sm:px-5"
        style={{
          fontFamily:
            'Inter, -apple-system, BlinkMacSystemFont, "SF Pro", Poppins, sans-serif',
        }}
      >
        {!expanded && (
          <button
            type="button"
            onClick={expandPill}
            aria-label={`Open navigation menu (current section: ${activeItem.label})`}
            className="flex items-center justify-center w-full h-full cursor-pointer bg-transparent border-none outline-none"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={activeItem.id}
                initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                transition={{
                  duration: 0.35,
                  ease: [0.4, 0.0, 0.2, 1],
                }}
                style={{
                  fontSize: "15px",
                  fontWeight: 650,
                  color: "#0B1224",
                  letterSpacing: "0.3px",
                  whiteSpace: "nowrap",
                  fontFamily:
                    'Inter, -apple-system, BlinkMacSystemFont, "SF Pro Display", Poppins, sans-serif',
                  WebkitFontSmoothing: "antialiased",
                  MozOsxFontSmoothing: "grayscale",
                  textShadow: "0 1px 0 rgba(255, 255, 255, 0.55)",
                }}
              >
                {activeItem.label}
              </motion.span>
            </AnimatePresence>
          </button>
        )}

        {expanded && (
          <div className="flex items-center justify-evenly w-full gap-0 sm:gap-1">
            {NAV_ITEMS.map((item, index) => {
              const isActive = item.id === activeSection;

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{
                    delay: index * 0.05,
                    duration: 0.22,
                    ease: "easeOut",
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSectionClick(item.id);
                  }}
                  className="relative cursor-pointer transition-all duration-200 rounded-full px-1.5 py-1.5 sm:px-3.5 sm:py-2 text-[10.5px] sm:text-[14px] tracking-normal sm:tracking-[0.02em]"
                  style={{
                    fontWeight: isActive ? 650 : 520,
                    color: isActive ? "#0B1224" : "rgba(11, 18, 36, 0.72)",
                    textDecoration: "none",
                    background: isActive
                      ? "rgba(255, 255, 255, 0.58)"
                      : "transparent",
                    boxShadow: isActive
                      ? "inset 0 1px 1px rgba(255, 255, 255, 0.92), 0 2px 8px rgba(0, 18, 72, 0.10)"
                      : "none",
                    border: "none",
                    outline: "none",
                    whiteSpace: "nowrap",
                    fontFamily:
                      'Inter, -apple-system, BlinkMacSystemFont, "SF Pro Display", Poppins, sans-serif',
                    WebkitFontSmoothing: "antialiased",
                    MozOsxFontSmoothing: "grayscale",
                    textShadow: "0 1px 0 rgba(255, 255, 255, 0.45)",
                  }}
                >
                  {item.label}
                </motion.button>
              );
            })}
          </div>
        )}
      </div>
    </motion.nav>
  );
};
