import { philosophy } from "../../data/site";
import Reveal, { RevealGroup, RevealItem } from "../ui/Reveal";
import "./Philosophy.css";

export default function Philosophy() {
  return (
    <section className="philo section section--ink">
      <div className="philo__glow" aria-hidden="true" />
      <div className="container philo__inner">
        <div className="philo__head">
          <Reveal as="span" className="eyebrow">
            {philosophy.eyebrow}
          </Reveal>
          <Reveal as="h2" className="philo__title" delay={0.05}>
            {philosophy.title}
          </Reveal>
          <Reveal as="p" className="philo__statement" delay={0.12}>
            “{philosophy.statement}”
          </Reveal>
        </div>

        <RevealGroup className="philo__benefits" stagger={0.07}>
          {philosophy.benefits.map((b) => (
            <RevealItem className="philo__benefit" key={b}>
              <span className="philo__check" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16">
                  <path
                    d="M4 12.5l5 5L20 6.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              {b}
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
