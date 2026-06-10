import { brand, footer } from "../../data/site";
import Reveal from "../ui/Reveal";
import "./Footer.css";

export default function Footer() {
  const year = 2026; // build-time constant (avoids Date in build env)

  return (
    <footer className="footer">
      <div className="footer__glow" aria-hidden="true" />
      <div className="container footer__inner">
        <Reveal className="footer__top">
          <p className="footer__statement">{footer.statement}</p>
        </Reveal>

        <div className="footer__grid">
          <div className="footer__brand">
            <span className="footer__mark">{brand.short}</span>
            <div>
              <strong>Main Street Exchange</strong>
              <span>{brand.location}</span>
            </div>
          </div>

          <nav className="footer__socials" aria-label="Social media">
            {footer.socials.map((s) => (
              <a key={s.label} href={s.href} className="footer__social">
                {s.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer__base">
          <span>
            © {year} {brand.developer}. An independent, family-led project.
          </span>
          <span className="footer__fine">
            Protected by reCAPTCHA. Submissions may become company property.
          </span>
        </div>
      </div>
    </footer>
  );
}
