"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { BackgroundHearts } from "@/components/BackgroundHearts";
import { DigitalBouquet } from "@/components/DigitalBouquet";
import { EnvelopeScene } from "@/components/EnvelopeScene";
import { LetterPaper } from "@/components/LetterPaper";
import { ScrollSection } from "@/components/ScrollSection";
import { TrollScroll } from "@/components/TrollScroll";
import { ValentineQuestion } from "@/components/ValentineQuestion";
import { storySections } from "@/content/story";
import { useRouter } from "next/navigation";

export function ValentinePage() {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);

  const openEnvelope = () => {
    setIsOpen(true);
    try {
      window.sessionStorage.setItem("valentine-music-playing", "true");
    } catch {
      // Ignore session storage errors.
    }
    window.dispatchEvent(new Event("valentine-play-music"));
  };

  useEffect(() => {
    document.body.style.overflow = isOpen ? "auto" : "hidden";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [isOpen]);

  const acceptValentine = () => {
    router.push("/accepted");
  };

  const cardColors = useMemo(
    () => ["from-[#ffdce8] to-[#fff0e7]", "from-[#ffe0ea] to-[#ffe7d8]", "from-[#ffe8dd] to-[#fff3e8]", "from-[#ffdff0] to-[#ffeedd]"],
    []
  );

  return (
    <main className="relative overflow-x-clip pb-20">
      <BackgroundHearts />

      <motion.div
        animate={
          isOpen && !reduceMotion
            ? {
                scale: 1.012,
              }
            : undefined
        }
        transition={{ type: "spring", stiffness: 70, damping: 18 }}
        className="origin-top"
      >
        <EnvelopeScene isOpen={isOpen} onOpen={openEnvelope} />
      </motion.div>

      {isOpen ? (
        <>
          <LetterPaper isVisible={isOpen} />

          <div className="mt-10">
            {storySections.map((section, index) => (
              <ScrollSection key={section.title} title={section.title}>
                <motion.article
                  className={`rounded-3xl border border-[#f3cfda] bg-gradient-to-br ${cardColors[index % cardColors.length]} p-6 text-left shadow-[0_14px_26px_rgba(130,54,73,0.12),inset_0_1px_0_rgba(255,255,255,0.8)]`}
                  initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ type: "spring", stiffness: 110, damping: 16, delay: 0.08 }}
                  whileHover={reduceMotion ? undefined : { y: -4, scale: 1.01 }}
                >
                  <p className="text-3xl">{section.icon}</p>
                  <p className="mt-3 font-body text-lg leading-8 text-[#673e46]">{section.description}</p>
                </motion.article>
              </ScrollSection>
            ))}
          </div>

          <DigitalBouquet />
          <TrollScroll />

          <ValentineQuestion onYes={acceptValentine} />
        </>
      ) : null}
    </main>
  );
}
