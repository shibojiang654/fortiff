"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Envelope } from "@/components/Envelope";
import { recipientName } from "@/content/letter";

type EnvelopeSceneProps = {
  isOpen: boolean;
  onOpen: () => void;
};

export function EnvelopeScene({ isOpen, onOpen }: EnvelopeSceneProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 pb-8 pt-12 text-center sm:px-6">
      <motion.p
        className="mb-3 text-xs uppercase tracking-[0.25em] text-[#a35967]"
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      >
        For {recipientName}
      </motion.p>

      <motion.h1
        className="font-title text-4xl text-[#8a3d53] sm:text-5xl"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
      >
        A Letter For You
      </motion.h1>

      <motion.button
        type="button"
        aria-label="Open envelope"
        onClick={onOpen}
        className="relative mt-5 w-full max-w-[28rem] rounded-3xl p-2"
        whileTap={reduceMotion ? undefined : { scale: 0.98 }}
        animate={
          isOpen || reduceMotion
            ? undefined
            : {
                y: [0, -6, 0],
              }
        }
        transition={
          reduceMotion
            ? undefined
            : {
                repeat: Infinity,
                duration: 2.4,
                ease: "easeInOut",
              }
        }
      >
        <div className="absolute inset-0 -z-10 rounded-[2rem] bg-[radial-gradient(circle,#ffd2e0_0%,rgba(255,210,224,0)_70%)] blur-xl" />
        <motion.div
          animate={
            isOpen && !reduceMotion
              ? {
                  scale: [1, 1.06, 1.015],
                }
              : undefined
          }
          transition={{ duration: 0.75 }}
        >
          <Envelope isOpen={isOpen} />
        </motion.div>
      </motion.button>

      {isOpen ? (
        <motion.p
          className="mt-6 text-sm tracking-wide text-[#8f4f5e]"
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={reduceMotion ? undefined : { opacity: [0, 1, 1], y: [8, 0, 4] }}
          transition={{ delay: reduceMotion ? 0 : 0.75, duration: 0.45 }}
        >
          Scroll down
        </motion.p>
      ) : (
        <p className="mt-6 text-sm tracking-wide text-[#8f4f5e]">Tap to open</p>
      )}
    </section>
  );
}