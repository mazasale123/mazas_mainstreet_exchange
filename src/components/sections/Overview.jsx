import { overview, stats } from "../../data/site";
import Reveal from "../ui/Reveal";
import Counter from "../ui/Counter";
import "./Overview.css";

export default function Overview() {
  return (
    <section className="overview section" id="overview">
      <div className="container overview__inner">
        <div className="overview__lead">
          <Reveal as="span" className="eyebrow">
            {overview.eyebrow}
          </Reveal>
          <Reveal as="h2" className="overview__title" delay={0.05}>
            {overview.title}
          </Reveal>
        </div>

        <Reveal as="p" className="overview__body" delay={0.1}>
          {overview.body}
        </Reveal>

        <div className="overview__stats">
          {stats.map((s, i) => (
            <Reveal className="stat" key={s.label} delay={0.1 + i * 0.08}>
              <span className="stat__value">
                <Counter value={s.value} suffix={s.suffix} />
              </span>
              <span className="stat__label">{s.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
