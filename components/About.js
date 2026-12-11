import Reveal from "./Reveal";
import { profile } from "@/data/content";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <Reveal>
          <h2 className="section-title">About me</h2>
        </Reveal>
        <Reveal delay={0.1}>
          {profile.about.map((p, i) => (
            <p key={i} className={i === 0 ? "lead" : "body"}>
              {p}
            </p>
          ))}
          <ul className="chips" aria-label="Tools and skills">
            {profile.skills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
