import { useState } from "react";
import type { Skill } from "../data/skills";

export default function SkillCard({ name, icon, summary, detail }: Skill) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      className={`skill-card ${flipped ? "is-flipped" : ""}`}
      onClick={() => setFlipped((v) => !v)}
      aria-pressed={flipped}
      aria-label={`${name}: ${flipped ? detail : summary}. Press to flip.`}
    >
      <div className="skill-card-inner">
        <div className="skill-face skill-front">
          <span className="skill-icon" aria-hidden="true">{icon}</span>
          <h3>{name}</h3>
          <p>{summary}</p>
        </div>
        <div className="skill-face skill-back">
          <p>{detail}</p>
        </div>
      </div>
    </button>
  );
}
