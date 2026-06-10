import { motion } from "motion/react";
import { timelines, timelineNote } from "../../data/site";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import "./Timelines.css";

export default function Timelines() {
  return (
    <section className="tl section section--wash" id="timelines">
      <div className="container">
        <SectionHeading
          eyebrow="Timelines"
          title="A phased path, milestone by milestone"
          lede="Where each project stands today and what comes next."
        />

        <div className="tl__grid">
          {timelines.map((track, t) => {
            const doneCount = track.milestones.filter((m) => m.done).length;
            const fill = doneCount / track.milestones.length;
            return (
              <Reveal className="tl__track" key={track.project} delay={t * 0.1}>
                <h3 className="tl__project">{track.project}</h3>

                <div className="tl__line-wrap">
                  <span className="tl__line" />
                  <motion.span
                    className="tl__line-fill"
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: fill }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
                  />

                  <ul className="tl__items">
                    {track.milestones.map((m, i) => (
                      <motion.li
                        className={`tl__item ${m.done ? "is-done" : ""}`}
                        key={m.label}
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ delay: 0.15 + i * 0.12, duration: 0.5 }}
                      >
                        <span className="tl__node" aria-hidden="true">
                          {m.done && (
                            <svg viewBox="0 0 24 24" width="12" height="12">
                              <path
                                d="M5 12.5l4.5 4.5L19 7"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                        </span>
                        <div className="tl__content">
                          <span className="tl__label">{m.label}</span>
                          <span className="tl__when">{m.when}</span>
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal as="p" className="tl__note">
          {timelineNote}
        </Reveal>
      </div>
    </section>
  );
}
