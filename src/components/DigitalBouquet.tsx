"use client";

import { motion, useReducedMotion } from "framer-motion";
import styles from "./DigitalBouquet.module.css";

type FlowerType = "rose" | "lily" | "daisy";

type FlowerConfig = {
  id: number;
  type: FlowerType;
  left: number;
  rotate: number;
  swayName: string;
  scale: number;
  stemHeight: string;
  petalA: string;
  petalB: string;
};

const flowers: FlowerConfig[] = [
  { id: 1, type: "rose", left: 44, rotate: 34, swayName: "flowerSway1", scale: 1.06, stemHeight: "18rem", petalA: "#ffd9e6", petalB: "#e86f97" },
  { id: 2, type: "lily", left: 45.5, rotate: 25, swayName: "flowerSway2", scale: 1.01, stemHeight: "17.6rem", petalA: "#fff7fd", petalB: "#ffdceb" },
  { id: 3, type: "rose", left: 47, rotate: 15, swayName: "flowerSway3", scale: 1.03, stemHeight: "17rem", petalA: "#ffd4e0", petalB: "#dc5e86" },
  { id: 4, type: "daisy", left: 48.5, rotate: 7, swayName: "flowerSway4", scale: 1.1, stemHeight: "16.6rem", petalA: "#fff7fb", petalB: "#ffe0ef" },
  { id: 5, type: "rose", left: 50, rotate: 0, swayName: "flowerSway5", scale: 1.12, stemHeight: "16.4rem", petalA: "#ffd5e7", petalB: "#e06495" },
  { id: 6, type: "lily", left: 51.5, rotate: -7, swayName: "flowerSway6", scale: 1.02, stemHeight: "16.8rem", petalA: "#fff8fd", petalB: "#ffdeee" },
  { id: 7, type: "rose", left: 53, rotate: -15, swayName: "flowerSway7", scale: 1.05, stemHeight: "17.3rem", petalA: "#ffd2df", petalB: "#d95781" },
  { id: 8, type: "daisy", left: 54.5, rotate: -25, swayName: "flowerSway8", scale: 0.99, stemHeight: "17.7rem", petalA: "#fff8fb", petalB: "#ffe4f1" },
  { id: 9, type: "rose", left: 56, rotate: -34, swayName: "flowerSway9", scale: 1.08, stemHeight: "18.2rem", petalA: "#ffd0df", petalB: "#d74f7d" },
];

const sparkleBurst = Array.from({ length: 18 }, (_, index) => {
  const angle = (index / 18) * Math.PI * 1.2 + Math.PI * 0.9;
  const radius = 48 + (index % 4) * 10;
  return {
    id: index,
    x: Math.cos(angle) * radius,
    y: Math.sin(angle) * radius,
    icon: index % 3 === 0 ? "\u2726" : index % 2 === 0 ? "\u2764" : "\u2661",
  };
});

function Flower({ item }: { item: FlowerConfig }) {
  const style = {
    left: `${item.left}%`,
    transform: `translateX(-50%) rotate(${item.rotate}deg) scale(${item.scale})`,
    animationName: item.swayName,
    ["--stem-height" as string]: item.stemHeight,
    ["--petal-a" as string]: item.petalA,
    ["--petal-b" as string]: item.petalB,
  } as React.CSSProperties;

  return (
    <div className={`${styles.flower} ${styles[`flower--${item.type}`]}`} style={style}>
      <div className={styles.flowerLeafs}>
        <div className={`${styles.flowerLeaf} ${styles["flowerLeaf--1"]}`} />
        <div className={`${styles.flowerLeaf} ${styles["flowerLeaf--2"]}`} />
        <div className={`${styles.flowerLeaf} ${styles["flowerLeaf--3"]}`} />
        <div className={`${styles.flowerLeaf} ${styles["flowerLeaf--4"]}`} />
        <div className={`${styles.flowerLeaf} ${styles["flowerLeaf--5"]}`} />
        <div className={styles.flowerCenter} />

        <div className={`${styles.flowerLight} ${styles["flowerLight--1"]}`} />
        <div className={`${styles.flowerLight} ${styles["flowerLight--2"]}`} />
        <div className={`${styles.flowerLight} ${styles["flowerLight--3"]}`} />
        <div className={`${styles.flowerLight} ${styles["flowerLight--4"]}`} />
      </div>

      <div className={styles.flowerLine}>
        <div className={`${styles.flowerLineLeaf} ${styles["flowerLineLeaf--1"]}`} />
        <div className={`${styles.flowerLineLeaf} ${styles["flowerLineLeaf--2"]}`} />
        <div className={`${styles.flowerLineLeaf} ${styles["flowerLineLeaf--3"]}`} />
        <div className={`${styles.flowerLineLeaf} ${styles["flowerLineLeaf--4"]}`} />
      </div>
    </div>
  );
}

export function DigitalBouquet() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      className="relative z-10 mx-auto my-12 w-[min(92vw,56rem)] overflow-hidden rounded-[2.2rem] border border-[#efc8d2] bg-[#fff8f3]/95 px-6 py-10 shadow-[0_20px_44px_rgba(118,44,65,0.18)] sm:px-10"
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55 }}
    >
      <h3 className="text-center font-title text-3xl text-[#8a3650] sm:text-4xl">A Digital Bouquet</h3>
      <p className="mx-auto mt-3 max-w-2xl text-center font-body text-[#77454f]">
        I know you didnt want flowers but you never said anything about digital flowers!
      </p>

      <motion.div
        className={`${styles.bouquetShell} ${reduceMotion ? styles.reducedMotion : ""}`}
        initial={reduceMotion ? false : "hidden"}
        whileInView={reduceMotion ? undefined : "visible"}
        viewport={{ once: true, amount: 0.45 }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06, delayChildren: 0.12 } } }}
      >
        <div className={styles.scene}>
          <div className={styles.flowers}>
            {flowers.map((item) => (
              <Flower key={item.id} item={item} />
            ))}
          </div>
        </div>

        <motion.div
          className={styles.burstLayer}
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
          transition={{ duration: 0.2, delay: 0.18 }}
        >
          {!reduceMotion
            ? sparkleBurst.map((piece) => (
                <motion.span
                  key={piece.id}
                  className="absolute left-1/2 top-1/2 z-30 text-[#ffe8f0]"
                  variants={{
                    hidden: { opacity: 0, x: 0, y: 0, scale: 0.2, rotate: 0 },
                    visible: {
                      opacity: [0, 1, 0],
                      x: [0, piece.x],
                      y: [0, piece.y],
                      scale: [0.2, 1.2, 0.5],
                      rotate: [0, piece.id % 2 === 0 ? 90 : -90],
                    },
                  }}
                  transition={{ duration: 0.72, ease: "easeOut", delay: 0.26 }}
                >
                  {piece.icon}
                </motion.span>
              ))
            : null}
        </motion.div>

        <div className={styles.bundleShadow} />
      </motion.div>

      <p className="mt-3 text-center text-xs text-[#8f5c67]">Flowers for youuuu</p>
    </motion.section>
  );
}
