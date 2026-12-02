"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

let firstPaint = true;

/* Opacity only: a transform here would break fixed and pinned children. */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  // Read once and clear after mount, so server and client render the same first frame.
  const [isFirst] = useState(() => firstPaint);
  useEffect(() => {
    firstPaint = false;
  }, []);

  return (
    <motion.div
      initial={isFirst || reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
}
