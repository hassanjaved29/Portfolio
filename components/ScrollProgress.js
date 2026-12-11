"use client";

import { motion, useScroll, useSpring } from "framer-motion";

// Thin cyan line at the top that grows as you scroll down the page.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return <motion.div className="progress" style={{ scaleX }} />;
}
