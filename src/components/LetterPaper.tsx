"use client";

import { motion, useReducedMotion } from "framer-motion";
import { closingLine, letterBody, letterTitle } from "@/content/letter";

export function LetterPaper({ isVisible }: { isVisible: boolean }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      className="relative z-10 mx-auto mt-4 w-[min(90vw,44rem)] rounded-[2rem] border border-[#f1c9d1]/70 bg-[#fff8f4] p-6 shadow-[0_18px_45px_rgba(132,56,76,0.18)] sm:p-10"
      initial={reduceMotion ? false : { opacity: 0, y: 26 }}
      animate={
        isVisible
          ? { opacity: 1, y: 0 }
          : reduceMotion
            ? { opacity: 1 }
            : { opacity: 0.6, y: 10 }
      }
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.65),transparent_45%)]" />

      <h2 className="relative z-10 mb-6 font-letter text-4xl text-[#7f3a47] sm:text-5xl">{letterTitle}</h2>

      <div className="relative z-10 space-y-4 text-[1.03rem] leading-8 text-[#5b3a3d] sm:text-lg">
        {letterBody.map((paragraph, index) => (
          <motion.p
            key={paragraph}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0 }}
            transition={{ delay: reduceMotion ? 0 : index * 0.22 + 0.18, duration: 0.55 }}
            className="font-body"
          >
            {paragraph}
          </motion.p>
        ))}
      </div>

      <motion.p
        className="relative z-10 mt-8 font-letter text-3xl text-[#8d4a57]"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: reduceMotion ? 0 : 0.85 }}
      >
        {closingLine}
      </motion.p>
    </motion.section>
  );
}