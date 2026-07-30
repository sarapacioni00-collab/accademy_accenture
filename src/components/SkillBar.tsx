import type { Skill } from "../types";

type SkillBarProps = {
  skill: Skill;
};

function SkillBar({ skill }: SkillBarProps) {
  return (
    <div className="skill">
      <div className="skill-header">
        <span>{skill.label}</span>
        <strong>{skill.value}/100</strong>
      </div>

      <div className="skill-track">
        <div
          className={`skill-fill ${skill.type}`}
          style={{ width: `${skill.value}%` }}
        />
      </div>

      <small>
        {skill.type === "front-end" ? "Front-end" : "Back-end"}
      </small>
    </div>
  );
}

export default SkillBar;