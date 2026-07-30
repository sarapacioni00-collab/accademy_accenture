import type { Dev } from "../types";
import SkillBar from "./SkillBar";


type DevCardProps = {
  dev: Dev;
  side: "A" | "B";
};


const genderLabels = {
  m: "Maschile",
  f: "Femminile",
  unknown: "Non specificato",
};


function getAverage(
  dev: Dev,
  type?: "front-end" | "back-end"
) {
  const skills = type
    ? dev.skills.filter(
        (skill) => skill.type === type
      )
    : dev.skills;


  if (skills.length === 0) {
    return 0;
  }


  return (
    skills.reduce(
      (sum, skill) => sum + skill.value,
      0
    ) / skills.length
  );
}



function DevCard({
  dev,
  side,
}: DevCardProps) {

  const fullName =
    `${dev.firstname} ${dev.lastname}`;


  return (
    <article
      className={`dev-card dev-card-${side.toLowerCase()}`}
    >


      <div
        className="dev-image"
        style={{
          backgroundImage: `url(${dev.imageUrl})`
        }}
      >

        <span
          className={`fighter-label fighter-${side.toLowerCase()}`}
        >
          DEV {side}
        </span>


        <div className="dev-overlay">

          <h2>
            {fullName}
          </h2>

          <p>
            Nascita: {dev.birthDate} | Genere: {genderLabels[dev.gender]}
          </p>

        </div>

      </div>



      <div className="dev-content">


        <div className="dev-averages">

          <div>
            Front
            <strong>
              {getAverage(dev,"front-end").toFixed(1)}
            </strong>
          </div>


          <div>
            Back
            <strong>
              {getAverage(dev,"back-end").toFixed(1)}
            </strong>
          </div>


          <div>
            All
            <strong>
              {getAverage(dev).toFixed(1)}
            </strong>
          </div>

        </div>



        <h3>
          Competenze
        </h3>


        <div className="skills-list">

          {dev.skills.map((skill) => (

            <SkillBar
              key={`${dev.id}-${skill.label}`}
              skill={skill}
            />

          ))}

        </div>


      </div>


    </article>
  );
}


export default DevCard;