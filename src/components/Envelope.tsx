"use client";

import { motion, type MotionProps, useReducedMotion } from "framer-motion";
import { memo } from "react";

type EnvelopeProps = {
  isOpen: boolean;
};

function EnvelopeComponent({ isOpen }: EnvelopeProps) {
  const reduceMotion = useReducedMotion();

  const flapTransition: MotionProps["transition"] = {
    type: "spring",
    stiffness: 160,
    damping: 20,
    mass: 0.8,
    delay: isOpen && !reduceMotion ? 0.12 : 0,
  };

  const letterTransition: MotionProps["transition"] = {
    type: "spring",
    stiffness: 130,
    damping: 18,
    mass: 0.9,
    delay: isOpen && !reduceMotion ? 0.36 : 0,
  };

  return (
    <div className="relative mx-auto h-60 w-80 max-w-[90vw] [perspective:1400px] sm:h-64 sm:w-[27rem]">
      <div className="absolute inset-x-0 bottom-0 h-44">
        <div className="absolute inset-0 rounded-[1.65rem] bg-gradient-to-b from-[#f6a4b8] to-[#de5b7d] shadow-[0_26px_55px_rgba(120,35,60,0.34)]" />
        <div className="absolute inset-0 rounded-[1.65rem] ring-1 ring-[#ffd7df]/50" />

        <motion.div
          className="absolute inset-x-7 bottom-4 z-50 h-36 rounded-[1.4rem] border border-[#f3ccd5] bg-gradient-to-br from-[#fffdf7] to-[#ffe9ee] shadow-[0_20px_40px_rgba(130,48,71,0.2)]"
          initial={false}
          animate={{
            y: isOpen ? -96 : 20,
            opacity: isOpen ? 1 : 0,
            rotate: isOpen ? 0 : 0.5,
          }}
          transition={letterTransition}
        >
          <div className="mx-auto mt-6 h-2 w-24 rounded-full bg-[#eebeca]/70" />
          <div className="mx-auto mt-3 h-1.5 w-32 rounded-full bg-[#efcad3]/60" />
          <div className="mx-auto mt-3 h-1.5 w-20 rounded-full bg-[#efcad3]/45" />
        </motion.div>

        <div className="absolute inset-0 z-20 overflow-hidden rounded-[1.65rem]">
          <div className="absolute inset-x-0 bottom-0 h-36 [clip-path:polygon(0_0,50%_64%,100%_0,100%_100%,0_100%)] bg-[#ffd6df]/58" />
          <div className="absolute inset-0 [clip-path:polygon(0_0,50%_57%,100%_0,100%_100%,0_100%)] bg-[#f9bfd0]/34" />
          <div className="absolute inset-x-0 bottom-0 h-2 bg-[#dc5b7d]/45" />
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-12 rounded-t-[1.65rem] bg-gradient-to-b from-white/20 to-transparent" />

        <motion.div
          className="absolute inset-x-2 top-0 z-40 h-24 origin-top"
          initial={false}
          animate={{ rotateX: isOpen ? -172 : 0 }}
          transition={flapTransition}
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="absolute inset-0 overflow-hidden rounded-t-[1.25rem]">
            <div className="absolute inset-0 [clip-path:polygon(2%_0,98%_0,50%_100%)] bg-gradient-to-br from-[#f7a6bc] to-[#dc5a7c] shadow-[0_8px_18px_rgba(140,47,71,0.26)]" />
          </div>
          <div className="absolute inset-x-6 top-[2px] h-px bg-white/55" />
        </motion.div>
      </div>
    </div>
  );
}

export const Envelope = memo(EnvelopeComponent);