"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";
import SafeImage from "./SafeImage";
import ProjectArt from "./ProjectArt";
import { projects, categories } from "@/data/content";

export default function Projects() {
  const [active, setActive] = useState("All");

  const visible = projects.filter((p) => active === "All" || p.category === active);

  return (
    <section id="work" className="section">
      <div className="container">
        <Reveal>
          <h2 className="section-title">Selected work</h2>
        </Reveal>

        <div className="filters" role="group" aria-label="Filter projects">
          {categories.map((c) => (
            <button
              key={c}
              className={`filter ${active === c ? "is-active" : ""}`}
              aria-pressed={active === c}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.ul className="projects" layout>
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.li
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
              >
                <a href={p.link} className="project">
                  <div className="thumb">
                    {p.image ? (
                      <SafeImage
                        src={p.image}
                        alt={p.title}
                        fallback={<ProjectArt name={p.art} label={p.title} />}
                      />
                    ) : (
                      <ProjectArt name={p.art} label={p.title} />
                    )}
                  </div>
                  <div className="project-text">
                    <span className="project-cat">{p.category}</span>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </a>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
