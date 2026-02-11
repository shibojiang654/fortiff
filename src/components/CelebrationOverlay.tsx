"use client";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

type CelebrationOverlayProps = {
  open: boolean;
  onReplay: () => void;
};

const burstItems = Array.from({ length: 24 }, (_, idx) => idx);

export function CelebrationOverlay({ open, onReplay }: CelebrationOverlayProps) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#4f2230]/55 px-5 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {!reduceMotion && (
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {burstItems.map((item) => {
                const angle = (item / burstItems.length) * Math.PI * 2;
                const distance = 120 + (item % 3) * 34;
                return (
                  <motion.span
                    key={item}
                    className="absolute left-1/2 top-1/2 text-xl"
                    initial={{ x: 0, y: 0, scale: 0.2, opacity: 1 }}
                    animate={{
                      x: Math.cos(angle) * distance,
                      y: Math.sin(angle) * distance,
                      scale: 1.2,
                      opacity: 0,
                    }}
                    transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 0.5 }}
                  >
                    {item % 2 === 0 ? "?" : "?"}
                  </motion.span>
                );
              })}
            </div>
          )}

          <motion.div
            className="relative w-full max-w-md rounded-3xl border border-[#ffd8dd] bg-[#fff7f2] p-8 text-center shadow-[0_20px_50px_rgba(95,30,49,0.32)]"
            initial={{ y: 28, scale: 0.95, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
          >
            <p className="font-title text-4xl text-[#bc3f65] sm:text-5xl">YAY!!</p>
            <p className="mt-4 font-body text-lg text-[#734249]">You made my day.</p>
            <p className="mt-1 font-body text-[#7f4c54]">Now text me &quot;YES&quot;.</p>
            <a href="tel:" className="mt-2 block font-body text-sm text-[#a04a61] underline underline-offset-4">
              Or call me now
            </a>

            <button
              type="button"
              className="mt-6 rounded-full bg-[#e95d82] px-6 py-3 font-body text-white shadow-[0_8px_22px_rgba(192,72,106,0.4)] transition hover:brightness-105"
              onClick={onReplay}
            >
              Replay Story
            </button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
