import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { faqs } from "../../data/site";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import "./Faq.css";

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="faq section" id="faqs">
      <div className="container faq__inner">
        <div className="faq__aside">
          <SectionHeading
            eyebrow="FAQs"
            title="Questions, answered"
            lede="Straight answers about parking, height, noise and who’s behind the project."
          />
        </div>

        <Reveal as="ul" className="faq__list">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <li className={`faq__item ${isOpen ? "is-open" : ""}`} key={i}>
                <button
                  className="faq__q"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <span className="faq__icon" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq__a-wrap"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="faq__a">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
