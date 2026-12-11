import Reveal from "./Reveal";
import ServiceIcon from "./ServiceIcon";
import { services } from "@/data/content";

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <Reveal>
          <h2 className="section-title">What I do</h2>
        </Reveal>
        <ul className="services">
          {services.map((s) => (
            <li key={s.title} className="service">
              <div className="service-head">
                <ServiceIcon name={s.icon} />
                <h3>{s.title}</h3>
              </div>
              <p>{s.text}</p>
              <span className="service-arrow" aria-hidden="true">↗</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
