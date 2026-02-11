"use client";

import { motion, useReducedMotion } from "framer-motion";
import { type ReactNode } from "react";

type ScrollSectionProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function ScrollSection({ title, subtitle, children }: ScrollSectionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      className="relative z-10 mx-auto my-10 w-[min(92vw,52rem)] overflow-hidden rounded-[2rem] border border-[#efc5cf]/75 bg-[#fff7f3]/95 p-6 shadow-[0_18px_45px_rgba(128,53,72,0.16)] backdrop-blur-sm sm:p-10"
      initial={reduceMotion ? false : { opacity: 0, y: 40 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ type: "spring", stiffness: 110, damping: 20 }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(255,255,255,0.5),transparent_40%)]" />
      <h3 className="relative font-title text-3xl text-[#7f3748] sm:text-4xl">{title}</h3>
      {subtitle ? <p className="relative mt-3 font-body text-[#79535b]">{subtitle}</p> : null}
      <div className="relative mt-6">{children}</div>
    </motion.section>
  );
}