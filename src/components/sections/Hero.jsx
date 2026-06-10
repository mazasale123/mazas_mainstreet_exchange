import { motion } from "motion/react";
import { hero, brand } from "../../data/site";
import Button from "../ui/Button";
import "./Hero.css";

const headlineWords = hero.headline.split(" ");

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045, delayChildren: 0.5 } },
};
const word = {
  hidden: { opacity: 0, y: "0.9em", rotate: 2 },
  show: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section className="hero" id="top">
      {/* animated atmosphere */}
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__blob hero__blob--1" />
        <span className="hero__blob hero__blob--2" />
        <span className="hero__blob hero__blob--3" />
        <div className="hero__grid" />
      </div>

      <div className="container hero__inner">
        <motion.p
          className="hero__tagline"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        >
          {hero.tagline.map((t, i) => (
            <motion.span
              key={t}
              variants={{
                hidden: { opacity: 0, y: 14 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
            >
              {t}
              {i < hero.tagline.length - 1 && <i aria-hidden="true">/</i>}
            </motion.span>
          ))}
        </motion.p>

        <motion.h1
          className="hero__headline"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {headlineWords.map((w, i) => (
            <span className="hero__word-wrap" key={`${w}-${i}`}>
              <motion.span
                className={`hero__word ${
                  /dunedin/i.test(w) ? "hero__word--accent" : ""
                }`}
                variants={word}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.p
          className="hero__intro"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          {hero.intro}
        </motion.p>

        <motion.div
          className="hero__ctas"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.25 }}
        >
          {hero.ctas.map((c) => (
            <Button key={c.label} href={c.href} kind={c.kind}>
              {c.label}
            </Button>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#overview"
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        aria-label="Scroll to explore"
      >
        <span className="hero__scroll-line" />
        <span className="hero__scroll-text">Scroll</span>
      </motion.a>

      <div className="hero__byline">{brand.developer}</div>
    </section>
  );
}
