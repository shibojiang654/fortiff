"use client";

import { motion, useReducedMotion } from "framer-motion";

const hearts = Array.from({ length: 26 }, (_, index) => ({
  id: index,
  left: `${4 + (index * 3.7) % 92}%`,
  size: 10 + (index % 6) * 3,
  delay: (index % 9) * 0.45,
  duration: 10 + (index % 8) * 1.2,
  sway: (index % 5) * 14 + 8,
  symbol: index % 4 === 0 ? "\u2661" : index % 3 === 0 ? "\u2665" : "\u2764",
}));

const sparkles = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  left: `${6 + (index * 5.2) % 88}%`,
  top: `${8 + (index * 7.9) % 84}%`,
  size: 7 + (index % 3) * 2,
  delay: index * 0.2,
}));

export function BackgroundHearts() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[radial-gradient(circle_at_18%_16%,#ffd4e2_0%,#ffe7ea_33%,#fff3ef_64%,#fff8f2_100%)]">
      <div className="absolute -left-28 top-6 h-72 w-72 rounded-full bg-[#f8abc2]/45 blur-3xl" />
      <div className="absolute -right-16 bottom-2 h-80 w-80 rounded-full bg-[#ffd5c6]/42 blur-3xl" />
      <div className="absolute left-[22%] top-[38%] h-52 w-52 rounded-full bg-[#ffc8d8]/24 blur-3xl" />

      <div className="absolute inset-0 opacity-35 [background:radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.55)_0_1px,transparent_2px)] [background-size:32px_32px]" />

      {!reduceMotion
        ? hearts.map((heart) => (
            <motion.span
              key={heart.id}
              className="absolute text-[#ed6d93]/40"
              style={{ left: heart.left, fontSize: heart.size }}
              initial={{ y: "108vh", opacity: 0 }}
              animate={{
                y: "-14vh",
                x: [0, heart.sway, -heart.sway * 0.75, 0],
                opacity: [0, 0.68, 0.5, 0],
              }}
              transition={{
                delay: heart.delay,
                duration: heart.duration,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {heart.symbol}
            </motion.span>
          ))
        : null}

      {!reduceMotion
        ? sparkles.map((sparkle) => (
            <motion.span
              key={sparkle.id}
              className="absolute text-[#ffffff]/65"
              style={{ left: sparkle.left, top: sparkle.top, fontSize: sparkle.size }}
              initial={{ opacity: 0.2, scale: 0.9 }}
              animate={{ opacity: [0.18, 0.65, 0.2], scale: [0.9, 1.25, 0.95] }}
              transition={{ delay: sparkle.delay, duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            >
              {"\u2726"}
            </motion.span>
          ))
        : null}
    </div>
  );
}
