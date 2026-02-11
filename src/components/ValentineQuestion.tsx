"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

type ValentineQuestionProps = {
  onYes: () => void;
};

const noTexts = [
  "No",
  "Are you sure?",
  "Really sure?",
  "What if I bring snacks?",
  "Last chance?",
];
const NO_BUTTON_SIZE = { w: 180, h: 62 };

export function ValentineQuestion({ onYes }: ValentineQuestionProps) {
  const reduceMotion = useReducedMotion();
  const boundsRef = useRef<HTMLDivElement>(null);
  const leftVideoRef = useRef<HTMLVideoElement>(null);
  const rightVideoRef = useRef<HTMLVideoElement>(null);
  const [noIndex, setNoIndex] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [hideNoButton, setHideNoButton] = useState(false);
  const [showPlea, setShowPlea] = useState(false);
  const [noIsFloating, setNoIsFloating] = useState(false);

  useEffect(() => {
    const setInitialPosition = () => {
      const bounds = boundsRef.current?.getBoundingClientRect();
      if (!bounds) return;
      const x = Math.max(16, Math.min(window.innerWidth - NO_BUTTON_SIZE.w - 16, bounds.left + bounds.width / 2 + 32));
      const y = Math.max(16, Math.min(window.innerHeight - NO_BUTTON_SIZE.h - 16, bounds.top + bounds.height / 2 - 28));
      setNoPosition({ x, y });
    };

    setInitialPosition();
    window.addEventListener("resize", setInitialPosition);
    return () => window.removeEventListener("resize", setInitialPosition);
  }, []);

  useEffect(() => {
    const tryPlay = (el: HTMLVideoElement | null) => {
      if (!el) return;
      el.muted = true;
      const playPromise = el.play();
      if (playPromise) {
        playPromise.catch(() => {
          // Ignore autoplay rejections; user interaction later can start it.
        });
      }
    };

    tryPlay(leftVideoRef.current);
    tryPlay(rightVideoRef.current);
  }, []);

  const dodgeNoButton = useCallback(() => {
    const pad = 16;
    const maxX = Math.max(window.innerWidth - NO_BUTTON_SIZE.w - pad, pad);
    const maxY = Math.max(window.innerHeight - NO_BUTTON_SIZE.h - pad, pad);

    setNoPosition({
      x: pad + Math.random() * (maxX - pad),
      y: pad + Math.random() * (maxY - pad),
    });
  }, []);

  const handleNoHover = useCallback(() => {
    if (hideNoButton || noIndex >= noTexts.length - 1) return;
    setNoIsFloating(true);
    dodgeNoButton();
    setNoIndex((prev) => Math.min(prev + 1, noTexts.length - 1));
  }, [dodgeNoButton, hideNoButton, noIndex]);

  const handleNoClick = useCallback(() => {
    if (hideNoButton) return;

    if (noIndex >= noTexts.length - 1) {
      setHideNoButton(true);
      setShowPlea(true);
      return;
    }

    setNoIsFloating(true);
    dodgeNoButton();
    setNoIndex((prev) => Math.min(prev + 1, noTexts.length - 1));
  }, [dodgeNoButton, hideNoButton, noIndex]);

  return (
    <motion.section
      className="relative z-10 mx-auto mb-24 mt-16 w-[min(94vw,62rem)] rounded-[2.4rem] border border-[#eeb6c8] bg-[radial-gradient(circle_at_50%_12%,#fff4f7_0%,#fff7f1_48%,#ffece6_100%)] px-6 py-14 text-center shadow-[0_28px_60px_rgba(113,41,61,0.2)] sm:px-12"
      initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ type: "spring", stiffness: 120, damping: 16 }}
    >
      <motion.video
        ref={leftVideoRef}
        className="pointer-events-none absolute left-[-10rem] top-1/2 hidden h-56 w-40 -translate-y-1/2 rounded-2xl border border-[#f0c1cf] object-cover shadow-[0_16px_30px_rgba(106,44,62,0.28)] md:block"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onCanPlay={() => {
          leftVideoRef.current?.play().catch(() => {});
        }}
        onEnded={() => {
          const video = leftVideoRef.current;
          if (!video) return;
          video.currentTime = 0;
          video.play().catch(() => {});
        }}
        initial={reduceMotion ? false : { opacity: 0, x: -24, rotate: -4 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, rotate: -2 }}
        viewport={{ once: true, amount: 0.6 }}
      >
        <source src="/assets/video/IMG_4784.MOV" />
      </motion.video>

      <motion.video
        ref={rightVideoRef}
        className="pointer-events-none absolute right-[-10rem] top-1/2 hidden h-56 w-40 -translate-y-1/2 rounded-2xl border border-[#f0c1cf] object-cover shadow-[0_16px_30px_rgba(106,44,62,0.28)] md:block"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onCanPlay={() => {
          rightVideoRef.current?.play().catch(() => {});
        }}
        onEnded={() => {
          const video = rightVideoRef.current;
          if (!video) return;
          video.currentTime = 0;
          video.play().catch(() => {});
        }}
        initial={reduceMotion ? false : { opacity: 0, x: 24, rotate: 4 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, rotate: 2 }}
        viewport={{ once: true, amount: 0.6 }}
      >
        <source src="/assets/video/IMG_4784.MOV" />
      </motion.video>

      <motion.div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,205,224,0.45),transparent_45%)]"
        animate={reduceMotion ? undefined : { opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.h3
        className="relative font-title text-5xl text-[#87344a] sm:text-6xl"
        initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.9, filter: "blur(6px)" }}
        whileInView={
          reduceMotion
            ? undefined
            : {
                opacity: 1,
                y: 0,
                scale: [0.92, 1.05, 0.98, 1.02, 1],
                rotate: [0, -2, 2, -1.2, 0],
                filter: ["blur(6px)", "blur(0px)"],
              }
        }
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.95, ease: "easeOut" }}
      >
        Will you be my Valentine?
      </motion.h3>

      <p className="relative mt-4 font-body text-lg text-[#8c5060]">One final question for the cutest person ever :D</p>

      <div ref={boundsRef} className="relative mx-auto mt-10 h-48 max-w-2xl sm:h-40">
        <motion.button
          type="button"
          className="absolute left-1/2 top-1/2 min-w-36 -translate-x-[calc(100%+14px)] -translate-y-1/2 rounded-full bg-[#e95f84] px-9 py-4 text-xl font-semibold text-white shadow-[0_12px_30px_rgba(183,59,96,0.38)]"
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
          whileHover={reduceMotion ? undefined : { y: -2, scale: 1.02 }}
          onClick={onYes}
        >
          Yes
        </motion.button>

        {!hideNoButton && !noIsFloating ? (
          <motion.button
            type="button"
            className="absolute min-w-40 rounded-full border border-[#eab6c3] bg-white px-6 py-4 font-body text-lg text-[#9b4a5f] shadow-[0_8px_16px_rgba(145,54,79,0.14)]"
            onPointerEnter={handleNoHover}
            onClick={handleNoClick}
            style={{ left: "calc(50% + 16px)", top: "calc(50% - 30px)" }}
            aria-label="No, maybe later"
          >
            {noTexts[noIndex]}
          </motion.button>
        ) : null}
      </div>

      {showPlea ? <p className="mt-4 font-body text-lg text-[#8d3c4e]">PLEASE BABY SAY YESSS</p> : null}

      {!hideNoButton && noIsFloating ? (
        <motion.button
          type="button"
          className="fixed z-[90] min-w-40 rounded-full border border-[#eab6c3] bg-white px-6 py-4 font-body text-lg text-[#9b4a5f] shadow-[0_8px_16px_rgba(145,54,79,0.2)]"
          animate={reduceMotion ? undefined : { x: noPosition.x, y: noPosition.y }}
          transition={{ type: "spring", stiffness: 240, damping: 18 }}
          onPointerEnter={handleNoHover}
          onClick={handleNoClick}
          style={{ left: 0, top: 0 }}
          aria-label="No, maybe later"
        >
          {noTexts[noIndex]}
        </motion.button>
      ) : null}
    </motion.section>
  );
}
