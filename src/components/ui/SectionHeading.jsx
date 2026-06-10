import Reveal from "./Reveal";
import "./SectionHeading.css";

/**
 * Eyebrow + title + optional lede, animated in.
 * align: "left" | "center"
 */
export default function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  light = false,
}) {
  return (
    <header className={`sh sh--${align} ${light ? "sh--light" : ""}`}>
      {eyebrow && (
        <Reveal as="span" className="eyebrow sh__eyebrow">
          {eyebrow}
        </Reveal>
      )}
      <Reveal as="h2" className="sh__title" delay={0.06}>
        {title}
      </Reveal>
      {lede && (
        <Reveal as="p" className="sh__lede" delay={0.12}>
          {lede}
        </Reveal>
      )}
    </header>
  );
}
