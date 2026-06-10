import { amenities } from "../../data/site";
import { amenityIcons } from "../icons/AmenityIcons";
import { RevealGroup, RevealItem } from "../ui/Reveal";
import "./Amenities.css";

export default function Amenities() {
  return (
    <section className="amen section">
      <div className="container">
        <RevealGroup className="amen__grid">
          {amenities.map((a) => {
            const Icon = amenityIcons[a.key];
            return (
              <RevealItem className="amen__card" key={a.key}>
                <span className="amen__icon">{Icon && <Icon />}</span>
                <span className="amen__title">{a.title}</span>
                <span className="amen__corner" aria-hidden="true" />
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
