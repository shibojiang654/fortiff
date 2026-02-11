"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useMemo, useState } from "react";

const burstPieces = Array.from({ length: 22 }, (_, i) => i);

function GiftBox({
  title,
  color,
  isOpen,
  onClick,
  className,
}: {
  title: string;
  color: "pink" | "cream";
  isOpen: boolean;
  onClick: () => void;
  className: string;
}) {
  const base =
    color === "pink"
      ? "from-[#f5a9bd] to-[#e26f8e] border-[#de6a8a]"
      : "from-[#f4e2cc] to-[#e4c39d] border-[#d4af86]";

  const ribbon = color === "pink" ? "bg-[#b94666]" : "bg-[#8b5f35]";

  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={`absolute ${className} w-40 text-left`}
      whileTap={{ scale: 0.97 }}
    >
      <motion.div
        className={`absolute inset-x-0 -top-6 h-8 rounded-md border bg-gradient-to-b ${base} shadow-[0_6px_14px_rgba(92,44,58,0.2)]`}
        animate={{ rotateX: isOpen ? -115 : 0, y: isOpen ? -4 : 0 }}
        transition={{ type: "spring", stiffness: 190, damping: 18 }}
        style={{ transformOrigin: "bottom" }}
      >
        <div className={`absolute left-1/2 top-0 h-full w-2 -translate-x-1/2 ${ribbon}`} />
      </motion.div>

      <div className={`relative h-24 rounded-xl border bg-gradient-to-b ${base} shadow-[0_12px_24px_rgba(87,42,58,0.24)]`}>
        <div className={`absolute left-1/2 top-0 h-full w-2 -translate-x-1/2 ${ribbon}`} />
        <div className={`absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 ${ribbon}`} />
        <p className="absolute inset-x-0 bottom-3 text-center font-body text-sm font-semibold text-white/90">{title}</p>
      </div>
    </motion.button>
  );
}

export default function AcceptedPage() {
  const reduceMotion = useReducedMotion();
  const [spreeOpen, setSpreeOpen] = useState(false);
  const [mysteryOpen, setMysteryOpen] = useState(false);

  const confetti = useMemo(
    () =>
      burstPieces.map((piece) => ({
        id: piece,
        x: (piece - burstPieces.length / 2) * 8,
        y: 60 + (piece % 4) * 18,
      })),
    []
  );

  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-10 sm:px-6">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,#ffd9e6_0%,#ffe8e4_42%,#fff7ef_100%)]" />
      <div className="pointer-events-none absolute -left-16 top-8 h-52 w-52 rounded-full bg-[#f7a8be]/35 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-60 w-60 rounded-full bg-[#ffd4c6]/45 blur-3xl" />

      <motion.section
        className="mx-auto w-[min(94vw,62rem)] rounded-[2.2rem] border border-[#efc2ce] bg-[#fff8f2]/95 p-6 text-center shadow-[0_20px_50px_rgba(120,42,62,0.18)] sm:p-10"
        initial={reduceMotion ? false : { opacity: 0, y: 26 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 115, damping: 18 }}
      >
        <p className="font-title text-4xl text-[#9a3450] sm:text-5xl">Valentine Gift Basket</p>
        <p className="mt-3 font-body text-[#764750]">Pick a gift box to reveal what you unlocked.</p>

        <div className="relative mx-auto mt-10 h-[25rem] w-full max-w-3xl">
          <div className="pointer-events-none absolute inset-x-14 bottom-4 h-12 rounded-full bg-[#be7f57]/25 blur-2xl" />

          <div className="absolute inset-x-6 bottom-6 h-56">
            <div className="pointer-events-none absolute inset-x-12 top-0 h-28 rounded-t-full border-[12px] border-b-0 border-[#8d5a39]/90" />
            <div className="pointer-events-none absolute left-[14%] top-[6.3rem] h-7 w-3 rounded-full bg-[#8d5a39]" />
            <div className="pointer-events-none absolute right-[14%] top-[6.3rem] h-7 w-3 rounded-full bg-[#8d5a39]" />

            <div className="absolute inset-x-0 bottom-0 h-44 rounded-[2.2rem] border border-[#8d5a39] bg-gradient-to-b from-[#b57a51] to-[#8f5a38] shadow-[inset_0_2px_0_rgba(255,255,255,0.18),0_16px_28px_rgba(94,50,27,0.3)]">
              <div className="absolute inset-0 rounded-[2.2rem] opacity-25 [background:repeating-linear-gradient(90deg,rgba(255,255,255,0.2)_0_4px,transparent_4px_14px)]" />
              <div className="absolute inset-0 rounded-[2.2rem] opacity-20 [background:repeating-linear-gradient(0deg,rgba(0,0,0,0.24)_0_3px,transparent_3px_12px)]" />
            </div>

            <div className="pointer-events-none absolute inset-x-4 bottom-0 z-30 h-24 rounded-b-[2rem] bg-gradient-to-t from-[#7f4c2f]/88 via-[#8f5a38]/50 to-transparent" />
          </div>

          <GiftBox
            title="Gift A"
            color="pink"
            isOpen={spreeOpen}
            onClick={() => setSpreeOpen(true)}
            className="left-[22%] bottom-[7.25rem] z-20 -rotate-[7deg]"
          />

          <GiftBox
            title="Gift B"
            color="cream"
            isOpen={mysteryOpen}
            onClick={() => setMysteryOpen(true)}
            className="right-[22%] bottom-[7.25rem] z-20 rotate-[7deg]"
          />

          {spreeOpen && !reduceMotion ? (
            <div className="pointer-events-none absolute left-[29%] top-[32%]">
              {confetti.map((piece) => (
                <motion.span
                  key={piece.id}
                  className="absolute text-lg text-[#cf5076]"
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.8 }}
                  animate={{ x: piece.x, y: piece.y, opacity: 0, scale: 1.2 }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                >
                  *
                </motion.span>
              ))}
            </div>
          ) : null}
        </div>

        <div className="mx-auto mt-2 grid w-full max-w-4xl gap-4 text-left sm:grid-cols-2">
          <motion.div
            className={`rounded-2xl border p-5 shadow-[0_10px_22px_rgba(121,45,66,0.12)] ${spreeOpen ? "border-[#e7a7bb] bg-[#fff5f8]" : "border-[#f0d4db] bg-white/70"}`}
            initial={false}
            animate={{ opacity: spreeOpen ? 1 : 0.65, y: spreeOpen ? 0 : 8 }}
          >
            <p className="font-body text-xs uppercase tracking-[0.2em] text-[#b35772]">Gift A Reveal</p>
            {spreeOpen ? (
              <>
                <p className="mt-2 font-title text-2xl text-[#8c2f49]">200 CAD Shopping Spree</p>
                <p className="mt-2 font-body text-[#6b3f46]">For gym stuff, skincare, or makeup. Your pick :P</p>
              </>
            ) : (
              <p className="mt-2 font-body text-[#875864]">Click Gift A in the basket to reveal this one.</p>
            )}
          </motion.div>

          <motion.div
            className={`rounded-2xl border p-5 shadow-[0_10px_22px_rgba(121,45,66,0.12)] ${mysteryOpen ? "border-[#e5cbb0] bg-[#fff9f2]" : "border-[#efdfcf] bg-white/70"}`}
            initial={false}
            animate={{ opacity: mysteryOpen ? 1 : 0.65, y: mysteryOpen ? 0 : 8 }}
          >
            <p className="font-body text-xs uppercase tracking-[0.2em] text-[#b06d4f]">Gift B Reveal</p>
            {mysteryOpen ? (
              <>
                <p className="mt-2 font-title text-2xl text-[#8f5036]">Mystery Gift</p>
                <p className="mt-2 font-body text-[#7a5547]">It is arriving a little late, but don't worry it's the coolest thing ever. Atleast I think so :)</p>
              </>
            ) : (
              <p className="mt-2 font-body text-[#7f6454]">Click Gift B in the basket to reveal this one.</p>
            )}
          </motion.div>
        </div>

        <Link
          href="/"
          className="mt-8 inline-block rounded-full border border-[#e8b4c4] bg-white px-6 py-3 font-body text-[#8c4055] shadow-[0_10px_20px_rgba(144,58,85,0.13)] transition hover:bg-[#fff3f7]"
        >
          Back To Letter
        </Link>
      </motion.section>
    </main>
  );
}
