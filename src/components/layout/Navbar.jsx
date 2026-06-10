import { useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { brand, nav } from "../../data/site";
import useActiveSection from "../../hooks/useActiveSection";
import { useSurvey } from "../../context/SurveyContext";
import "./Navbar.css";

const sectionIds = nav.map((n) => n.id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const { openSurvey } = useSurvey();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.header
      className="nav"
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
    >
      <div className="nav__inner container">
        <a href="#top" className="nav__brand" aria-label={brand.name}>
          <span className="nav__mark">{brand.short}</span>
          <span className="nav__brandtext">
            Main Street <em>Exchange</em>
          </span>
        </a>

        <nav className={`nav__links ${open ? "is-open" : ""}`}>
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav__link ${active === item.id ? "is-active" : ""}`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            className="nav__survey"
            onClick={() => {
              setOpen(false);
              openSurvey();
            }}
          >
            Take the Survey
          </button>
        </nav>

        <button
          className={`nav__burger ${open ? "is-open" : ""}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <motion.div className="nav__progress" style={{ scaleX: progress }} />
    </motion.header>
  );
}
