import { motion } from "motion/react";
import { phase1 } from "../../data/site";
import Reveal, { RevealGroup, RevealItem } from "../ui/Reveal";
import Counter from "../ui/Counter";
import "./Phase1.css";

const segColors = ["var(--orange)", "var(--teal)", "var(--ink)", "#e0a04a"];

export default function Phase1() {
  const total = phase1.allocation.reduce((s, a) => s + a.value, 0);

  return (
    <section className="p1 section" id="phase-1">
      <div className="container">
        <div className="p1__head">
          <Reveal as="span" className="p1__tag">
            {phase1.tag}
          </Reveal>
          <Reveal as="h2" className="p1__title" delay={0.05}>
            {phase1.title}
          </Reveal>
          <Reveal as="p" className="p1__lede" delay={0.1}>
            {phase1.lede}
          </Reveal>
        </div>

        <div className="p1__grid">
          {/* allocation visual */}
          <Reveal className="p1__alloc">
            <div className="p1__alloc-top">
              <span className="p1__alloc-num">
                <Counter value={phase1.garageTotal} />
              </span>
              <span className="p1__alloc-cap">space parking garage</span>
            </div>

            <div className="p1__bar" role="img" aria-label="Parking allocation">
              {phase1.allocation.map((a, i) => (
                <motion.span
                  key={a.label}
                  className="p1__seg"
                  style={{ background: segColors[i] }}
                  initial={{ flexGrow: 0, opacity: 0 }}
                  whileInView={{ flexGrow: a.value, opacity: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 1,
                    delay: 0.2 + i * 0.15,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              ))}
            </div>

            <ul className="p1__legend">
              {phase1.allocation.map((a, i) => (
                <Reveal
                  as="li"
                  className="p1__legend-item"
                  key={a.label}
                  delay={0.3 + i * 0.1}
                >
                  <span
                    className="p1__dot"
                    style={{ background: segColors[i] }}
                  />
                  <span className="p1__legend-text">
                    <strong>{a.note}</strong>
                    {a.label}
                  </span>
                  <span className="p1__legend-pct">
                    {Math.round((a.value / total) * 100)}%
                  </span>
                </Reveal>
              ))}
            </ul>
          </Reveal>

          {/* features */}
          <div className="p1__features">
            <Reveal as="h3" className="p1__features-title">
              Beyond parking
            </Reveal>
            <RevealGroup className="p1__feature-list" stagger={0.07}>
              {phase1.features.map((f) => (
                <RevealItem className="p1__feature" key={f}>
                  <span className="p1__feature-mark" aria-hidden="true" />
                  {f}
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
