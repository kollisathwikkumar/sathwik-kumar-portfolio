"use client";

import React from "react";
import { ArrowDown, Mail, FileText } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { CONTACT_DATA } from "@/data/portfolio";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

const HERO_ICON_BTN_CLASS =
  "inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/35 bg-white/15 text-white backdrop-blur-sm shadow-[0_4px_0_#001A99] hover:bg-[#CCFF00] hover:text-[#141414] hover:border-[#CCFF00] hover:translate-y-[1px] hover:shadow-[0_3px_0_#001A99] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer";

const ArrowGreenLeft = ({ reduced }: { reduced: boolean | null }) => (
  <svg
    viewBox="0 0 100 100"
    className="w-full h-full text-[#CCFF00] stroke-current overflow-visible"
    fill="none"
    strokeWidth="6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <motion.path
      d="M10,90 C 10,40 40,20 60,50 C 70,65 80,75 95,70"
      initial={reduced ? false : { pathLength: 0, opacity: 0 }}
      animate={
        reduced
          ? { pathLength: 1, opacity: 1 }
          : { pathLength: [0.2, 1, 1, 0.2], opacity: 1 }
      }
      transition={
        reduced
          ? { duration: 0 }
          : {
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.35, 0.8, 1],
            }
      }
    />
    <motion.path
      d="M80,55 L95,70 L85,85"
      initial={reduced ? false : { pathLength: 0, opacity: 0 }}
      animate={
        reduced
          ? { pathLength: 1, opacity: 1 }
          : { scale: [0.9, 1.12, 0.95, 1], opacity: 1, pathLength: 1 }
      }
      transition={
        reduced
          ? { duration: 0 }
          : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
      }
    />
  </svg>
);

const ArrowGreenRight = ({ reduced }: { reduced: boolean | null }) => (
  <svg
    viewBox="0 0 100 100"
    className="w-full h-full text-[#CCFF00] stroke-current overflow-visible"
    fill="none"
    strokeWidth="6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <motion.path
      d="M90,10 C 80,60 60,80 40,60 C 20,40 40,20 60,30 C 80,40 70,70 50,80"
      initial={reduced ? false : { pathLength: 0, opacity: 0 }}
      animate={
        reduced
          ? { pathLength: 1, opacity: 1 }
          : { pathLength: [0.25, 1, 1, 0.25], opacity: 1 }
      }
      transition={
        reduced
          ? { duration: 0 }
          : {
              duration: 4.8,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.38, 0.82, 1],
            }
      }
    />
    <motion.path
      d="M65,75 L50,80 L55,65"
      initial={reduced ? false : { pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.4, ease: "easeOut" }}
    />
  </svg>
);

const SparkStar = ({
  color = "#CCFF00",
  reduced,
  delay = 0.4,
}: {
  color?: string;
  reduced: boolean | null;
  delay?: number;
}) => (
  <svg
    viewBox="0 0 64 64"
    className="w-full h-full overflow-visible"
    fill="none"
    stroke={color}
    strokeWidth="4.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <motion.path
      d="M32 6 L36 26 L56 32 L36 38 L32 58 L28 38 L8 32 L28 26 Z"
      initial={reduced ? false : { pathLength: 0, scale: 0.7, opacity: 0 }}
      animate={{ pathLength: 1, scale: 1, opacity: 1 }}
      transition={{ duration: 0.65, delay, ease: "easeOut" }}
    />
  </svg>
);

const SquiggleWave = ({
  color = "#FFFFFF",
  reduced,
  delay = 0.45,
}: {
  color?: string;
  reduced: boolean | null;
  delay?: number;
}) => (
  <svg
    viewBox="0 0 140 48"
    className="w-full h-full overflow-visible"
    fill="none"
    stroke={color}
    strokeWidth="5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <motion.path
      d="M6 26 Q 22 6, 38 26 T 70 26 T 102 26 T 134 24"
      strokeDasharray={reduced ? undefined : "18 10"}
      initial={reduced ? false : { pathLength: 0, opacity: 0 }}
      animate={
        reduced
          ? { pathLength: 1, opacity: 0.9 }
          : { pathLength: 1, opacity: 0.95, strokeDashoffset: [0, -56] }
      }
      transition={
        reduced
          ? { duration: 0 }
          : {
              pathLength: { duration: 0.75, delay, ease: "easeOut" },
              opacity: { duration: 0.4, delay },
              strokeDashoffset: { duration: 2.2, repeat: Infinity, ease: "linear" },
            }
      }
    />
  </svg>
);

const CurlyLoop = ({
  color = "#CCFF00",
  reduced,
  delay = 0.35,
}: {
  color?: string;
  reduced: boolean | null;
  delay?: number;
}) => (
  <svg
    viewBox="0 0 120 90"
    className="w-full h-full overflow-visible"
    fill="none"
    stroke={color}
    strokeWidth="5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <motion.path
      d="M12 72 C 30 22, 74 16, 70 46 C 67 66, 42 56, 54 34 C 66 12, 98 20, 108 42"
      initial={reduced ? false : { pathLength: 0, opacity: 0 }}
      animate={
        reduced
          ? { pathLength: 1, opacity: 1 }
          : { pathLength: [0.15, 1, 1, 0.15], opacity: 1 }
      }
      transition={
        reduced
          ? { duration: 0 }
          : {
              duration: 4.2,
              delay,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.4, 0.8, 1],
            }
      }
    />
  </svg>
);

const CodeBracketsDoodle = ({
  color = "#FFFFFF",
  reduced,
  delay = 0.5,
}: {
  color?: string;
  reduced: boolean | null;
  delay?: number;
}) => (
  <svg
    viewBox="0 0 100 72"
    className="w-full h-full overflow-visible"
    fill="none"
    stroke={color}
    strokeWidth="5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <motion.path
      d="M32 14 L14 36 L32 58"
      initial={reduced ? false : { pathLength: 0, opacity: 0 }}
      animate={reduced ? { pathLength: 1, opacity: 0.9 } : { pathLength: 1, opacity: 0.95, x: [0, -4, 0] }}
      transition={
        reduced
          ? { duration: 0 }
          : {
              pathLength: { duration: 0.5, delay },
              x: { duration: 2.0, repeat: Infinity, ease: "easeInOut" },
            }
      }
    />
    <motion.path
      d="M58 10 L42 62"
      initial={reduced ? false : { pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 0.95 }}
      transition={{ duration: 0.45, delay: delay + 0.1, ease: "easeOut" }}
    />
    <motion.path
      d="M68 14 L86 36 L68 58"
      initial={reduced ? false : { pathLength: 0, opacity: 0 }}
      animate={reduced ? { pathLength: 1, opacity: 0.9 } : { pathLength: 1, opacity: 0.95, x: [0, 4, 0] }}
      transition={
        reduced
          ? { duration: 0 }
          : {
              pathLength: { duration: 0.5, delay: delay + 0.2 },
              x: { duration: 2.0, repeat: Infinity, ease: "easeInOut" },
            }
      }
    />
  </svg>
);

const OrbitRingDoodle = ({
  color = "#CCFF00",
  reduced,
}: {
  color?: string;
  reduced: boolean | null;
}) => (
  <svg
    viewBox="0 0 90 90"
    className="w-full h-full overflow-visible"
    fill="none"
    stroke={color}
    strokeWidth="3.5"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <motion.ellipse
      cx="45"
      cy="45"
      rx="34"
      ry="15"
      strokeDasharray="10 8"
      animate={
        reduced
          ? undefined
          : { strokeDashoffset: [0, -36], rotate: [-20, 20, -20] }
      }
      transition={
        reduced
          ? undefined
          : {
              strokeDashoffset: { duration: 2.0, repeat: Infinity, ease: "linear" },
              rotate: { duration: 4.4, repeat: Infinity, ease: "easeInOut" },
            }
      }
      style={{ transformOrigin: "45px 45px" }}
    />
    <motion.ellipse
      cx="45"
      cy="45"
      rx="24"
      ry="10"
      stroke="#FFFFFF"
      strokeWidth="2.5"
      strokeDasharray="5 7"
      animate={
        reduced
          ? undefined
          : { strokeDashoffset: [0, 24], rotate: [24, -18, 24] }
      }
      transition={
        reduced
          ? undefined
          : {
              strokeDashoffset: { duration: 1.8, repeat: Infinity, ease: "linear" },
              rotate: { duration: 3.8, repeat: Infinity, ease: "easeInOut" },
            }
      }
      style={{ transformOrigin: "45px 45px" }}
    />
  </svg>
);

const ZigZagBolt = ({
  color = "#CCFF00",
  reduced,
}: {
  color?: string;
  reduced: boolean | null;
}) => (
  <svg
    viewBox="0 0 80 80"
    className="w-full h-full overflow-visible"
    fill="none"
    stroke={color}
    strokeWidth="5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <motion.path
      d="M14 60 L34 36 L26 30 L52 12 L42 36 L58 42 L28 68"
      initial={reduced ? false : { pathLength: 0.2, opacity: 0.4 }}
      animate={
        reduced
          ? { pathLength: 1, opacity: 1 }
          : { pathLength: [0.2, 1, 1, 0.2], opacity: [0.7, 1, 1, 0.7] }
      }
      transition={
        reduced
          ? { duration: 0 }
          : {
              duration: 3.2,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.4, 0.8, 1],
            }
      }
    />
  </svg>
);

const SpiralSpringDoodle = ({
  color = "#FFFFFF",
  reduced,
}: {
  color?: string;
  reduced: boolean | null;
}) => (
  <svg
    viewBox="0 0 70 110"
    className="w-full h-full overflow-visible"
    fill="none"
    stroke={color}
    strokeWidth="4.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <motion.path
      d="M16 14 C 52 12, 54 34, 18 36 C 4 38, 4 22, 22 24 C 54 26, 54 54, 18 56 C 4 58, 4 42, 22 44 C 54 46, 54 74, 18 76 C 10 78, 18 96, 48 96"
      strokeDasharray={reduced ? undefined : "12 6"}
      animate={
        reduced
          ? { opacity: 0.9 }
          : { strokeDashoffset: [0, -36], scaleY: [0.9, 1.12, 0.9] }
      }
      transition={
        reduced
          ? { duration: 0 }
          : {
              strokeDashoffset: { duration: 2.2, repeat: Infinity, ease: "linear" },
              scaleY: { duration: 2.6, repeat: Infinity, ease: "easeInOut" },
            }
      }
      style={{ transformOrigin: "35px 55px" }}
    />
  </svg>
);

const TriangleDoodle = ({
  color = "#CCFF00",
  reduced,
}: {
  color?: string;
  reduced: boolean | null;
}) => (
  <svg
    viewBox="0 0 60 60"
    className="w-full h-full overflow-visible"
    fill="none"
    stroke={color}
    strokeWidth="4.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <motion.polygon
      points="30,8 52,48 8,48"
      strokeDasharray={reduced ? undefined : "14 6"}
      animate={reduced ? undefined : { strokeDashoffset: [0, -40] }}
      transition={
        reduced ? undefined : { duration: 2.6, repeat: Infinity, ease: "linear" }
      }
    />
  </svg>
);

const DiamondDoodle = ({
  color = "#FFFFFF",
  reduced,
}: {
  color?: string;
  reduced: boolean | null;
}) => (
  <svg
    viewBox="0 0 60 60"
    className="w-full h-full overflow-visible"
    fill="none"
    stroke={color}
    strokeWidth="4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polygon points="30,6 54,30 30,54 6,30" />
    <motion.circle
      cx="30"
      cy="30"
      r="4.5"
      fill="#CCFF00"
      stroke="none"
      animate={reduced ? undefined : { scale: [0.8, 1.5, 0.8] }}
      transition={
        reduced ? undefined : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
      }
      style={{ transformOrigin: "30px 30px" }}
    />
  </svg>
);

const SlashDoodle = ({
  color = "#CCFF00",
  reduced,
}: {
  color?: string;
  reduced: boolean | null;
}) => (
  <svg
    viewBox="0 0 60 50"
    className="w-full h-full overflow-visible"
    fill="none"
    stroke={color}
    strokeWidth="5"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <motion.line
      x1="20"
      y1="42"
      x2="34"
      y2="8"
      animate={reduced ? undefined : { y: [0, -5, 0] }}
      transition={
        reduced ? undefined : { duration: 2.0, repeat: Infinity, ease: "easeInOut" }
      }
    />
    <motion.line
      x1="36"
      y1="42"
      x2="50"
      y2="8"
      animate={reduced ? undefined : { y: [0, 5, 0] }}
      transition={
        reduced ? undefined : { duration: 2.0, repeat: Infinity, ease: "easeInOut" }
      }
    />
  </svg>
);

const EXTRUDE_SHADOW =
  "1px 1px 0 #001A99, 2px 2px 0 #001A99, 3px 3px 0 #001A99, 4px 4px 0 #001A99, 5px 5px 0 #001A99, 6px 6px 0 #001A99, 7px 7px 0 #001A99, 8px 8px 0 #001A99, 9px 9px 0 #001A99, 10px 10px 0 #001A99, 11px 11px 0 #001A99, 12px 12px 0 #001A99, 13px 13px 0 #001A99, 14px 14px 0 #001A99";

const CINEMATIC_EASE = [0.16, 1, 0.3, 1] as const;
const SHUTTER_EASE = [0.76, 0, 0.24, 1] as const;
const REVEAL_MASK_HIDDEN = "inset(110% -28px -28px -28px)";
const REVEAL_MASK_VISIBLE = "inset(-28px -28px -28px -28px)";

export interface HeroProps {
  lines?: [string, string, string];
  scrollLabel?: string;
  journeyLabel?: string;
  journeyHref?: string;
}

export const Component = ({
  lines = ["KOLLI", "SATHWIK", "KUMAR"],
  scrollLabel = "Scroll to explore",
  journeyLabel = "Journey",
  journeyHref = "#identity",
}: HeroProps) => {
  const reduced = useReducedMotion();
  const [curtainDone, setCurtainDone] = React.useState(false);

  React.useEffect(() => {
    if (reduced) return;
    const timer = window.setTimeout(() => setCurtainDone(true), 900);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const doodleX = useSpring(mouseX, { stiffness: 150, damping: 16 });
  const doodleY = useSpring(mouseY, { stiffness: 150, damping: 16 });
  const farX = useMotionValue(0);
  const farY = useMotionValue(0);
  const farDoodleX = useSpring(farX, { stiffness: 110, damping: 20 });
  const farDoodleY = useSpring(farY, { stiffness: 110, damping: 20 });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx * 54);
    mouseY.set(ny * 42);
    farX.set(nx * -26);
    farY.set(ny * -20);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    farX.set(0);
    farY.set(0);
  };

  return (
    <section
      id="top"
      aria-label="Header"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="min-h-[100svh] bg-[#0038FF] flex flex-col justify-center font-sans selection:bg-[#CCFF00] selection:text-black relative overflow-hidden w-full"
    >
      {/* Cinematic split-shutter reveal overlay (auto-unmounts after opening) */}
      {!reduced && !curtainDone && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-40 overflow-hidden"
        >
          <motion.div
            initial={{ y: "0%" }}
            animate={{ y: "-100%" }}
            transition={{ duration: 0.7, delay: 0.06, ease: SHUTTER_EASE }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[#001A99] border-b border-[#CCFF00]/75 shadow-[0_8px_32px_rgba(0,10,60,0.45)]"
          />
          <motion.div
            initial={{ y: "0%" }}
            animate={{ y: "100%" }}
            transition={{ duration: 0.7, delay: 0.06, ease: SHUTTER_EASE }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#001A99] border-t border-[#CCFF00]/75 shadow-[0_-8px_32px_rgba(0,10,60,0.45)]"
          />
          <motion.div
            initial={{ scaleX: 0, opacity: 0.95 }}
            animate={{ scaleX: 1, opacity: 0 }}
            transition={{ duration: 0.55, ease: CINEMATIC_EASE }}
            className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] origin-center bg-gradient-to-r from-transparent via-[#CCFF00] to-transparent"
          />
        </div>
      )}

      {/* Animated Background Grid */}
      <motion.div
        aria-hidden="true"
        initial={reduced ? false : { opacity: 0 }}
        animate={
          reduced
            ? undefined
            : { opacity: 1, backgroundPosition: ["0px 0px", "64px 64px"] }
        }
        transition={
          reduced
            ? undefined
            : {
                opacity: { duration: 0.8, delay: 0.15, ease: "easeOut" },
                backgroundPosition: { duration: 16, repeat: Infinity, ease: "linear" },
              }
        }
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff18_1px,transparent_1px),linear-gradient(to_bottom,#ffffff18_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0"
      />

      {/* Soft ambient radial spotlight */}
      <motion.div
        aria-hidden="true"
        initial={reduced ? false : { scale: 0.55, opacity: 0 }}
        animate={
          reduced
            ? undefined
            : { scale: [1, 1.12, 1], opacity: [0.35, 0.58, 0.35] }
        }
        transition={
          reduced
            ? undefined
            : { duration: 6, delay: 0.12, repeat: Infinity, ease: "easeInOut" }
        }
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[78vw] max-w-[900px] aspect-square rounded-full bg-[radial-gradient(circle,rgba(204,255,0,0.16)_0%,rgba(0,26,153,0)_68%)] z-0"
      />

      {/* Living Hand-Drawn Doodles Layer */}
      <motion.div
        aria-hidden="true"
        initial={reduced ? false : { opacity: 0, scale: 0.94 }}
        animate={reduced ? undefined : { opacity: 1, scale: 1 }}
        transition={
          reduced
            ? undefined
            : { duration: 0.75, delay: 0.32, ease: CINEMATIC_EASE }
        }
        style={reduced ? undefined : { x: doodleX, y: doodleY }}
        className="pointer-events-none absolute inset-0 max-w-[1440px] mx-auto z-10"
      >
        {/* Top-left curly loop: figure-8 drift + redraw */}
        <motion.div
          animate={
            reduced
              ? undefined
              : {
                  x: [0, 18, 0, -14, 0],
                  y: [0, -18, -6, -20, 0],
                  rotate: [-10, 14, -8, 10, -10],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 4.4, repeat: Infinity, ease: "easeInOut" }
          }
          className="absolute top-[10%] left-[6%] sm:left-[10%] w-16 h-12 sm:w-24 sm:h-18"
        >
          <CurlyLoop color="#CCFF00" reduced={reduced} delay={0.2} />
        </motion.div>

        {/* Upper-left small spark: full spin + bounce */}
        <motion.div
          animate={
            reduced
              ? undefined
              : {
                  scale: [0.85, 1.32, 0.9, 1.22, 0.85],
                  rotate: [0, 180, 360],
                  y: [0, -14, 4, -10, 0],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 5.0, repeat: Infinity, ease: "easeInOut" }
          }
          className="absolute top-[22%] left-[12%] sm:left-[17%] w-7 h-7 sm:w-10 sm:h-10"
        >
          <SparkStar color="#FFFFFF" reduced={reduced} delay={0.35} />
        </motion.div>

        {/* Top-right swirling arrow: swoop + bounce */}
        <motion.div
          animate={
            reduced
              ? undefined
              : {
                  x: [0, -14, 6, 0],
                  y: [0, -20, 8, 0],
                  rotate: [-8, 12, -4, -8],
                  scale: [1, 1.08, 0.96, 1],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.2 }
          }
          className="absolute top-[8%] right-[6%] sm:right-[11%] w-16 h-16 sm:w-28 sm:h-28"
        >
          <ArrowGreenRight reduced={reduced} />
        </motion.div>

        {/* Upper-mid subtle orbit ring */}
        <motion.div
          animate={
            reduced
              ? undefined
              : { y: [0, -14, 6, 0], x: [0, 10, -8, 0] }
          }
          transition={
            reduced
              ? undefined
              : { duration: 4.6, repeat: Infinity, ease: "easeInOut" }
          }
          className="hidden sm:block absolute top-[12%] left-[38%] w-16 h-16"
        >
          <OrbitRingDoodle color="#CCFF00" reduced={reduced} />
        </motion.div>

        {/* Mid-right code brackets doodle: lively bounce & tilt */}
        <motion.div
          animate={
            reduced
              ? undefined
              : {
                  x: [0, 12, -8, 0],
                  y: [0, -18, 10, 0],
                  rotate: [-10, 14, -10],
                  scale: [1, 1.12, 0.95, 1],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: 0.4 }
          }
          className="hidden md:block absolute top-[45%] right-[5%] lg:right-[8%] w-20 h-14"
        >
          <CodeBracketsDoodle color="#FFFFFF" reduced={reduced} delay={0.4} />
        </motion.div>

        {/* Mid-left squiggle wave: flowing dash + float */}
        <motion.div
          animate={
            reduced
              ? undefined
              : {
                  x: [0, 16, -10, 0],
                  y: [0, -12, 8, 0],
                  rotate: [-14, 8, -14],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
          }
          className="hidden md:block absolute top-[46%] left-[4%] lg:left-[7%] w-24 h-8"
        >
          <SquiggleWave color="#CCFF00" reduced={reduced} delay={0.35} />
        </motion.div>

        {/* Bottom-left curved arrow: energetic swoop */}
        <motion.div
          animate={
            reduced
              ? undefined
              : {
                  x: [0, 12, -8, 0],
                  y: [0, -18, 6, 0],
                  rotate: [-6, 10, -6],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 3.9, repeat: Infinity, ease: "easeInOut", delay: 0.25 }
          }
          className="absolute bottom-[14%] left-[5%] sm:left-[10%] w-16 h-16 sm:w-28 sm:h-28"
        >
          <ArrowGreenLeft reduced={reduced} />
        </motion.div>

        {/* Bottom-right large spark + squiggle */}
        <motion.div
          animate={
            reduced
              ? undefined
              : {
                  scale: [0.9, 1.32, 0.95, 1.25, 0.9],
                  rotate: [0, -180, -360],
                  y: [0, -14, 6, 0],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 5.4, repeat: Infinity, ease: "easeInOut", delay: 0.3 }
          }
          className="absolute bottom-[16%] right-[8%] sm:right-[14%] w-9 h-9 sm:w-12 sm:h-12"
        >
          <SparkStar color="#CCFF00" reduced={reduced} delay={0.45} />
        </motion.div>

        <motion.div
          animate={
            reduced
              ? undefined
              : {
                  x: [0, -14, 10, 0],
                  y: [0, 10, -8, 0],
                  rotate: [8, -10, 8],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 4.0, repeat: Infinity, ease: "easeInOut", delay: 0.6 }
          }
          className="absolute bottom-[10%] right-[16%] sm:right-[22%] w-20 sm:w-28 h-7"
        >
          <SquiggleWave color="#FFFFFF" reduced={reduced} delay={0.5} />
        </motion.div>

        {/* Orbiting geometric dots & spinning plus marks */}
        <motion.span
          animate={
            reduced
              ? undefined
              : {
                  opacity: [0.45, 1, 0.45],
                  scale: [0.9, 1.5, 0.9],
                  x: [0, 14, -10, 0],
                  y: [0, -12, 6, 0],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
          }
          className="absolute top-[15%] left-[54%] w-3 h-3 rounded-full bg-[#CCFF00]"
        />
        <motion.span
          animate={
            reduced
              ? undefined
              : {
                  opacity: [0.35, 1, 0.35],
                  scale: [0.85, 1.45, 0.85],
                  x: [0, -12, 12, 0],
                  y: [0, 10, -10, 0],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: 0.8 }
          }
          className="absolute bottom-[22%] left-[28%] w-2.5 h-2.5 rounded-full bg-white"
        />
        <motion.span
          animate={
            reduced
              ? undefined
              : {
                  opacity: [0.45, 1, 0.45],
                  rotate: [0, 180, 360],
                  scale: [0.9, 1.35, 0.9],
                  y: [0, -12, 0],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 4.0, repeat: Infinity, ease: "easeInOut" }
          }
          className="absolute top-[30%] right-[22%] font-mono text-xl sm:text-2xl font-bold text-[#CCFF00]"
        >
          +
        </motion.span>
        <motion.span
          animate={
            reduced
              ? undefined
              : {
                  opacity: [0.4, 0.95, 0.4],
                  rotate: [0, -180, -360],
                  scale: [0.9, 1.3, 0.9],
                  x: [0, 10, -8, 0],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
          }
          className="absolute bottom-[28%] left-[14%] font-mono text-lg sm:text-xl font-bold text-white"
        >
          +
        </motion.span>

        {/* Additional kinetic geometric & technical doodles */}
        {/* Upper-left zigzag lightning bolt */}
        <motion.div
          animate={
            reduced
              ? undefined
              : {
                  x: [0, 10, -8, 0],
                  y: [0, -14, 8, 0],
                  rotate: [-12, 14, -12],
                  scale: [0.95, 1.12, 0.95],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: 0.15 }
          }
          className="hidden sm:block absolute top-[20%] right-[14%] w-12 h-12"
        >
          <ZigZagBolt color="#CCFF00" reduced={reduced} />
        </motion.div>

        {/* Lower-right vertical spiral spring */}
        <motion.div
          animate={
            reduced
              ? undefined
              : {
                  x: [0, -10, 8, 0],
                  y: [0, -16, 10, 0],
                  rotate: [8, -10, 8],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 4.1, repeat: Infinity, ease: "easeInOut", delay: 0.45 }
          }
          className="hidden md:block absolute bottom-[30%] right-[6%] lg:right-[9%] w-12 h-18"
        >
          <SpiralSpringDoodle color="#FFFFFF" reduced={reduced} />
        </motion.div>

        {/* Mid-left technical // slashes */}
        <motion.div
          animate={
            reduced
              ? undefined
              : {
                  x: [0, 14, -6, 0],
                  y: [0, -10, 12, 0],
                  rotate: [-6, 12, -6],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 3.7, repeat: Infinity, ease: "easeInOut", delay: 0.3 }
          }
          className="hidden md:block absolute top-[32%] left-[6%] lg:left-[9%] w-11 h-9"
        >
          <SlashDoodle color="#CCFF00" reduced={reduced} />
        </motion.div>

        {/* Lower-left rotating diamond */}
        <motion.div
          animate={
            reduced
              ? undefined
              : {
                  rotate: [0, 180, 360],
                  scale: [0.88, 1.18, 0.88],
                  y: [0, -14, 6, 0],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 6.2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }
          }
          className="hidden sm:block absolute bottom-[33%] left-[5%] lg:left-[8%] w-10 h-10"
        >
          <DiamondDoodle color="#FFFFFF" reduced={reduced} />
        </motion.div>

        {/* Upper-center spinning triangle */}
        <motion.div
          animate={
            reduced
              ? undefined
              : {
                  rotate: [0, -180, -360],
                  x: [0, 16, -12, 0],
                  y: [0, 10, -10, 0],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 5.8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
          }
          className="absolute top-[11%] right-[26%] sm:right-[30%] w-8 h-8 sm:w-10 sm:h-10"
        >
          <TriangleDoodle color="#CCFF00" reduced={reduced} />
        </motion.div>

        {/* Bottom-left-center floating diamond on mobile & desktop */}
        <motion.div
          animate={
            reduced
              ? undefined
              : {
                  rotate: [0, 90, 180, 270, 360],
                  scale: [0.85, 1.15, 0.85],
                  x: [0, -10, 10, 0],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 5.2, repeat: Infinity, ease: "easeInOut" }
          }
          className="absolute bottom-[18%] left-[38%] sm:left-[32%] w-7 h-7 sm:w-9 sm:h-9"
        >
          <DiamondDoodle color="#CCFF00" reduced={reduced} />
        </motion.div>

        {/* Top-left-mid extra spark */}
        <motion.div
          animate={
            reduced
              ? undefined
              : {
                  scale: [0.75, 1.25, 0.85, 1.2, 0.75],
                  rotate: [0, -180, -360],
                  y: [0, 10, -8, 0],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 4.4, repeat: Infinity, ease: "easeInOut", delay: 0.7 }
          }
          className="hidden sm:block absolute top-[14%] left-[25%] w-7 h-7"
        >
          <SparkStar color="#CCFF00" reduced={reduced} delay={0.3} />
        </motion.div>
      </motion.div>

      {/* Secondary Counter-Parallax Ambient Ring & Dot Layer */}
      <motion.div
        aria-hidden="true"
        initial={reduced ? false : { opacity: 0 }}
        animate={reduced ? undefined : { opacity: 1 }}
        transition={reduced ? undefined : { duration: 0.7, delay: 0.4 }}
        style={reduced ? undefined : { x: farDoodleX, y: farDoodleY }}
        className="pointer-events-none absolute inset-0 max-w-[1440px] mx-auto z-10"
      >
        <motion.span
          animate={
            reduced
              ? undefined
              : {
                  scale: [0.8, 1.4, 0.8],
                  opacity: [0.35, 0.85, 0.35],
                  x: [0, -18, 12, 0],
                  y: [0, 12, -14, 0],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 5.0, repeat: Infinity, ease: "easeInOut" }
          }
          className="absolute top-[25%] left-[26%] sm:left-[28%] w-4 h-4 rounded-full border-2 border-white/75"
        />
        <motion.span
          animate={
            reduced
              ? undefined
              : {
                  scale: [0.9, 1.45, 0.9],
                  opacity: [0.4, 0.9, 0.4],
                  x: [0, 16, -10, 0],
                  y: [0, -14, 12, 0],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }
          }
          className="absolute bottom-[24%] right-[30%] w-4 h-4 rounded-full border-2 border-[#CCFF00]/80"
        />
        <motion.span
          animate={
            reduced
              ? undefined
              : {
                  rotate: [0, 180, 360],
                  scale: [0.9, 1.35, 0.9],
                  opacity: [0.45, 0.95, 0.45],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }
          }
          className="absolute top-[74%] left-[22%] font-mono text-base sm:text-lg font-bold text-[#CCFF00]"
        >
          ×
        </motion.span>
        <motion.span
          animate={
            reduced
              ? undefined
              : {
                  rotate: [0, -180, -360],
                  scale: [0.9, 1.3, 0.9],
                  opacity: [0.4, 0.9, 0.4],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.9 }
          }
          className="hidden sm:block absolute top-[20%] right-[36%] font-mono text-lg font-bold text-white/90"
        >
          ×
        </motion.span>
      </motion.div>

      {/* Hero Centerpiece */}
      <div className="relative z-20 py-16 px-4 flex flex-col items-center justify-center w-full max-w-[1440px] mx-auto">
        <div className="relative w-full max-w-5xl mx-auto flex flex-col items-center justify-center text-center">
          <h1 className="w-full flex flex-col items-center relative z-10 space-y-2 md:space-y-4 m-0 p-0">
            {/* Line 1: Masked sweep + lift */}
            <motion.span
              initial={
                reduced
                  ? false
                  : {
                      opacity: 0,
                      x: -36,
                      y: 44,
                      scale: 1.06,
                      clipPath: REVEAL_MASK_HIDDEN,
                    }
              }
              animate={
                reduced
                  ? { opacity: 1, x: 0 }
                  : {
                      opacity: 1,
                      x: 0,
                      y: [0, -6, 0],
                      scale: 1,
                      clipPath: REVEAL_MASK_VISIBLE,
                    }
              }
              transition={
                reduced
                  ? { duration: 0 }
                  : {
                      opacity: { duration: 0.55, delay: 0.18, ease: CINEMATIC_EASE },
                      x: { duration: 0.7, delay: 0.18, ease: CINEMATIC_EASE },
                      scale: { duration: 0.72, delay: 0.18, ease: CINEMATIC_EASE },
                      clipPath: { duration: 0.72, delay: 0.18, ease: CINEMATIC_EASE },
                      y: { duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.9 },
                    }
              }
              className="w-full flex justify-start pl-[8%] md:pl-[22%] relative z-30"
            >
              <span
                className="text-[clamp(3.25rem,11vw,148px)] font-black leading-[0.85] tracking-tighter text-[#CCFF00] m-0 p-0 uppercase"
                style={{
                  fontFamily: '"Arial Black", Impact, sans-serif',
                  textShadow: EXTRUDE_SHADOW,
                }}
              >
                {lines[0]}
              </span>
            </motion.span>

            {/* Line 2: Center monumental iris rise */}
            <motion.span
              initial={
                reduced
                  ? false
                  : {
                      opacity: 0,
                      y: 52,
                      scale: 1.08,
                      clipPath: REVEAL_MASK_HIDDEN,
                    }
              }
              animate={
                reduced
                  ? { opacity: 1, scale: 1 }
                  : {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      clipPath: REVEAL_MASK_VISIBLE,
                    }
              }
              transition={{ duration: 0.76, delay: 0.3, ease: CINEMATIC_EASE }}
              className="w-full flex justify-center relative z-20"
            >
              <span
                className="text-[clamp(3.5rem,13vw,184px)] font-black leading-[0.85] tracking-tighter text-white m-0 p-0 uppercase"
                style={{
                  fontFamily: '"Arial Black", Impact, sans-serif',
                  textShadow: EXTRUDE_SHADOW,
                }}
              >
                {lines[1]}
              </span>
            </motion.span>

            {/* Line 3: Masked sweep + float */}
            <motion.span
              initial={
                reduced
                  ? false
                  : {
                      opacity: 0,
                      x: 36,
                      y: 44,
                      scale: 1.06,
                      clipPath: REVEAL_MASK_HIDDEN,
                    }
              }
              animate={
                reduced
                  ? { opacity: 1, x: 0 }
                  : {
                      opacity: 1,
                      x: 0,
                      y: [0, 6, 0],
                      scale: 1,
                      clipPath: REVEAL_MASK_VISIBLE,
                    }
              }
              transition={
                reduced
                  ? { duration: 0 }
                  : {
                      opacity: { duration: 0.55, delay: 0.42, ease: CINEMATIC_EASE },
                      x: { duration: 0.7, delay: 0.42, ease: CINEMATIC_EASE },
                      scale: { duration: 0.72, delay: 0.42, ease: CINEMATIC_EASE },
                      clipPath: { duration: 0.72, delay: 0.42, ease: CINEMATIC_EASE },
                      y: { duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 1.15 },
                    }
              }
              className="w-full flex justify-end pr-[8%] md:pr-[20%] relative z-10"
            >
              <span
                className="text-[clamp(3.25rem,11vw,148px)] font-black leading-[0.85] tracking-tighter text-white m-0 p-0 uppercase"
                style={{
                  fontFamily: '"Arial Black", Impact, sans-serif',
                  textShadow: EXTRUDE_SHADOW,
                }}
              >
                {lines[2]}
              </span>
            </motion.span>
          </h1>

          {/* Staggered Quick Actions + Scroll to explore cue + Journey button */}
          <div className="mt-7 md:mt-9 flex flex-col items-center gap-6">
            <div
              className="flex flex-wrap items-center justify-center gap-3 sm:gap-4"
              aria-label="Quick links"
            >
              {[
                {
                  key: "mail",
                  label: "Mail",
                  icon: <Mail className="h-[18px] w-[18px] sm:h-5 sm:w-5" aria-hidden="true" />,
                  onClick: () => window.dispatchEvent(new CustomEvent("portfolio:open-mail")),
                },
                {
                  key: "resume",
                  label: "Resume",
                  icon: <FileText className="h-[18px] w-[18px] sm:h-5 sm:w-5" aria-hidden="true" />,
                  onClick: () => window.dispatchEvent(new CustomEvent("portfolio:open-resume")),
                },
                {
                  key: "linkedin",
                  label: "LinkedIn",
                  href: CONTACT_DATA.linkedin,
                  icon: <LinkedInIcon className="h-[18px] w-[18px] sm:h-5 sm:w-5" aria-hidden="true" />,
                },
                {
                  key: "github",
                  label: "GitHub",
                  href: CONTACT_DATA.github,
                  icon: <GitHubIcon className="h-[18px] w-[18px] sm:h-5 sm:w-5" aria-hidden="true" />,
                },
                {
                  key: "instagram",
                  label: "Instagram",
                  href: CONTACT_DATA.instagram,
                  icon: <InstagramIcon className="h-[18px] w-[18px] sm:h-5 sm:w-5" aria-hidden="true" />,
                },
              ].map((item, idx) => (
                <motion.div
                  key={item.key}
                  initial={reduced ? false : { opacity: 0, y: 16, scale: 0.78 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={
                    reduced
                      ? { duration: 0 }
                      : {
                          duration: 0.45,
                          delay: 0.56 + idx * 0.055,
                          ease: CINEMATIC_EASE,
                        }
                  }
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      title={item.label}
                      className={HERO_ICON_BTN_CLASS}
                    >
                      {item.icon}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={item.onClick}
                      aria-label={item.label}
                      title={item.label}
                      className={HERO_ICON_BTN_CLASS}
                    >
                      {item.icon}
                    </button>
                  )}
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col items-center gap-4">
              <motion.div
                initial={
                  reduced
                    ? false
                    : { opacity: 0, clipPath: "inset(0 100% 0 0)" }
                }
                animate={
                  reduced
                    ? { opacity: 1 }
                    : { opacity: 1, clipPath: "inset(0 0% 0 0)" }
                }
                transition={{ duration: 0.55, delay: 0.8, ease: CINEMATIC_EASE }}
                className="flex flex-col items-center"
              >
                <p
                  className="font-mono text-xs sm:text-sm font-bold tracking-[0.26em] uppercase text-[#CCFF00]"
                  style={{ textShadow: "2px 2px 0 #001A99" }}
                >
                  {scrollLabel}
                </p>
                <div className="mt-1.5 w-28 sm:w-36 h-3.5">
                  <SquiggleWave color="#CCFF00" reduced={reduced} delay={0.88} />
                </div>
              </motion.div>

              <motion.a
                href={journeyHref}
                initial={reduced ? false : { opacity: 0, y: 14, scale: 0.88 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.92, ease: CINEMATIC_EASE }}
                onClick={(e) => {
                  if (journeyHref.startsWith("#")) {
                    const target = document.getElementById(journeyHref.slice(1));
                    if (target) {
                      e.preventDefault();
                      target.scrollIntoView({ behavior: "smooth", block: "start" });
                    }
                  }
                }}
                className="group relative overflow-hidden inline-flex items-center gap-2 rounded-full bg-[#CCFF00] px-6 py-2.5 font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#141414] shadow-[0_5px_0_#001A99] hover:translate-y-[2px] hover:shadow-[0_3px_0_#001A99] active:translate-y-[5px] active:shadow-none transition-all cursor-pointer"
              >
                {!reduced && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ x: "-130%" }}
                    animate={{ x: "230%" }}
                    transition={{ duration: 0.7, delay: 1.25, ease: "easeInOut" }}
                    className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent"
                  />
                )}
                <span>{journeyLabel}</span>
                <motion.span
                  aria-hidden="true"
                  animate={reduced ? undefined : { y: [0, 3, 0] }}
                  transition={
                    reduced
                      ? undefined
                      : { duration: 1.4, repeat: Infinity, ease: "easeInOut" }
                  }
                  className="inline-flex"
                >
                  <ArrowDown className="h-4 w-4" />
                </motion.span>
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
