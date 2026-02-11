"use client";

import { motion, useReducedMotion } from "framer-motion";

const lines = [
  "and now without further adoooooo,",
  "still scrolling....",
  "um where are we scrolling to??",
  "just kidding! I just have one question now baby,",
];

export function TrollScroll() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative z-10 mt-8">
      {lines.map((line, index) => (
        <motion.div
          key={line}
          className="mx-auto flex min-h-[72vh] w-[min(92vw,56rem)] items-center justify-center text-center"
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.52 }}
          transition={{ duration: 0.55, delay: 0.08 }}
        >
          <p
            className={`font-title text-4xl leading-tight text-[#8f3a52] sm:text-5xl ${
              index === lines.length - 1 ? "text-[#b33f62]" : ""
            }`}
          >
            {line}
          </p>
        </motion.div>
      ))}
    </section>
  );
}
