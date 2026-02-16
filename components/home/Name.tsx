'use client';

import React, { Dispatch, SetStateAction, useMemo } from "react";
import { motion, Variants } from "framer-motion";

const letters = ['D', 'u', 'n', 'c', 'a', 'n', ' ', 'L', 'y', 'n', 'c', 'h'];

function getRandomNum(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

export default function Name({ setRun }: { setRun: Dispatch<SetStateAction<boolean>> }) {
  const draw: Variants = {
    hidden: { pathLength: 0, pathOffset: 1, opacity: 0 },
    visible: {
      pathLength: 1,
      pathOffset: 0,
      opacity: 1,
      transition: {
        pathLength: { type: "tween", duration: 3, ease: "easeInOut", delay: 1.5 },
        opacity: { duration: 0.01, delay: 1.5 },
      },
    },
  };

  const letterAnims = useMemo(
  () =>
    letters.map(() => {
      const useY = Math.round(Math.random()) === 0;
      return {
        initial: useY
          ? { opacity: 0, y: getRandomNum(-80, 80) }
          : { opacity: 0, x: getRandomNum(-80, 80) },
        transition: { delay: getRandomNum(0, 1.5), duration: 0.5 },
      };
    }),
  []
);

  return (
    <motion.div className="relative w-[1000px] h-[500px] text-center flex items-center justify-center">
      <motion.svg
        width={1000}
        height={500}
        initial="hidden"
        animate="visible"
        className="absolute inset-0 -z-10"
      >
        <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
        </feMerge>
        </filter>

        <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="var(--accent)" floodOpacity="0.8" />
        </filter>
    </defs>

    <motion.rect
        width={980}
        height={480}
        x={10}
        y={10}
        rx={10}
        variants={draw}
        stroke="var(--text)"
        strokeWidth={10}
        strokeLinecap="round"
        fill="transparent"
        filter="url(#shadow)"
        onAnimationComplete={() => setRun(true)}
    />
      </motion.svg>

      {letters.map((c, i) => (
        <motion.span
          key={`${c}-${i}`}
          initial={letterAnims[i].initial}
          animate={{ opacity: 1, y: 0, x: 0 }}
          transition={letterAnims[i].transition}
          className="text-9xl min-w-[40px] text-text text-shadow-accent text-shadow-md"
        >
          {c}
        </motion.span>
      ))}
    </motion.div>
  );
}