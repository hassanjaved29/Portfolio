"use client";

import { motion } from "framer-motion";
import SafeImage from "./SafeImage";
import { profile } from "@/data/content";

// Each word slides up from behind a mask. This is the one big page-load moment.
const words = profile.name.split(" ");

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div>
          <h1 className="hero-title" aria-label={profile.name}>
            {words.map((word, i) => (
              <span className="mask" key={word} aria-hidden="true">
                <motion.span
                  className="mask-inner"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="hero-sub"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            {profile.tagline}
            <span className="hero-place">{profile.location}</span>
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <a href="#contact" className="btn">Start a project</a>
            <a href="#work" className="btn btn-ghost">See my work</a>
          </motion.div>
        </div>

        <motion.div
          className="portrait"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="portrait-ring" aria-hidden="true" />
          <SafeImage
            src="/profile-picture.png"
            alt={`Portrait of ${profile.name}`}
            fallback={<div className="portrait-fallback">{profile.shortName}</div>}
          />
        </motion.div>
      </div>
    </section>
  );
}
