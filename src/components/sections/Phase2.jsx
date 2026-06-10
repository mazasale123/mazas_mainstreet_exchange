import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { phase2 } from "../../data/site";
import { amenityIcons } from "../icons/AmenityIcons";
import Reveal from "../ui/Reveal";
import "./Phase2.css";

export default function Phase2() {
  const [active, setActive] = useState(0);
  const space = phase2.spaces[active];
  const Icon = amenityIcons[space.key];

  return (
    <section className="p2 section section--wash" id="phase-2">
      <div className="container">
        <div className="p2__head">
          <Reveal as="span" className="p2__tag">
            {phase2.tag}
          </Reveal>
          <Reveal as="h2" className="p2__title" delay={0.05}>
            {phase2.title}
          </Reveal>
          <Reveal as="p" className="p2__lede" delay={0.1}>
            {phase2.lede}
          </Reveal>
        </div>

        <div className="p2__explorer">
          {/* selector list */}
          <Reveal as="ul" className="p2__list">
            {phase2.spaces.map((s, i) => (
              <li key={s.key}>
                <button
                  className={`p2__item ${i === active ? "is-active" : ""}`}
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                >
                  <span className="p2__item-index">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="p2__item-name">{s.name}</span>
                  <span className="p2__item-stat">{s.stat}</span>
                </button>
              </li>
            ))}
          </Reveal>

          {/* detail panel */}
          <div className="p2__panel">
            <AnimatePresence mode="wait">
              <motion.div
                key={space.key}
                className="p2__panel-inner"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="p2__panel-top">
                  <span className="p2__panel-icon">{Icon && <Icon />}</span>
                  <span className="p2__panel-stat">{space.stat}</span>
                </div>

                <h3 className="p2__panel-name">{space.name}</h3>

                <ul className="p2__points">
                  {space.points.map((p, i) => (
                    <motion.li
                      key={p}
                      className="p2__point"
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.12 + i * 0.07, duration: 0.4 }}
                    >
                      {p}
                    </motion.li>
                  ))}
                </ul>

                <span className="p2__panel-watermark" aria-hidden="true">
                  {String(active + 1).padStart(2, "0")}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
