import type {
  Dev,
  Skill,
  SkillType,
} from "../types";

type ComparisonResultsProps = {
  devA: Dev;
  devB: Dev;
};


function getSkillByLabel(
  dev: Dev,
  label: string
): Skill | undefined {

  return dev.skills.find(
    (skill) =>
      skill.label.toLowerCase() ===
      label.toLowerCase()
  );
}


function calculateOverallAverage(
  dev: Dev
): number {

  if (dev.skills.length === 0) {
    return 0;
  }

  const total = dev.skills.reduce(
    (sum, skill) => sum + skill.value,
    0
  );

  return total / dev.skills.length;
}


function calculateAverageByType(
  dev: Dev,
  type: SkillType
): number {

  const skills = dev.skills.filter(
    (skill) => skill.type === type
  );

  if (skills.length === 0) {
    return 0;
  }

  const total = skills.reduce(
    (sum, skill) => sum + skill.value,
    0
  );

  return total / skills.length;
}


function compareValues(
  valueA: number,
  valueB: number
): "A" | "B" | "tie" {

  if (valueA > valueB) {
    return "A";
  }

  if (valueB > valueA) {
    return "B";
  }

  return "tie";
}


function getDeveloperLabel(
  dev: Dev
) {

  return dev.gender === "f"
    ? "la sviluppatrice"
    : "lo sviluppatore";
}



function ComparisonResults({
  devA,
  devB,
}: ComparisonResultsProps) {


  const fullNameA =
    `${devA.firstname} ${devA.lastname}`;

  const fullNameB =
    `${devB.firstname} ${devB.lastname}`;



  const sharedSkills =
    devA.skills.filter(
      (skillA) =>
        getSkillByLabel(
          devB,
          skillA.label
        )
    );



  const frontendSkills =
    sharedSkills.filter(
      (skill) =>
        skill.type === "front-end"
    );


  const backendSkills =
    sharedSkills.filter(
      (skill) =>
        skill.type === "back-end"
    );



  const frontendResult =
    compareValues(
      calculateAverageByType(
        devA,
        "front-end"
      ),
      calculateAverageByType(
        devB,
        "front-end"
      )
    );


  const backendResult =
    compareValues(
      calculateAverageByType(
        devA,
        "back-end"
      ),
      calculateAverageByType(
        devB,
        "back-end"
      )
    );



  const overallResult =
    compareValues(
      calculateOverallAverage(devA),
      calculateOverallAverage(devB)
    );




  function getWinnerName(
    result: "A" | "B" | "tie"
  ) {

    if (result === "A") {
      return fullNameA;
    }

    if (result === "B") {
      return fullNameB;
    }

    return null;
  }



  function getCategoryText(
    result: "A" | "B" | "tie",
    category: string
  ) {

    if (result === "tie") {
      return (
        `Per il ${category}, `
        + "i due sviluppatori sono alla pari."
      );
    }


    return (
      `Per il ${category}, `
      + `la scelta migliore è ${getWinnerName(result)}.`
    );
  }



  function getOverallText() {

    if (overallResult === "tie") {
      return (
        "Complessivamente, "
        + "i due sviluppatori sono alla pari."
      );
    }


    const winner =
      overallResult === "A"
        ? devA
        : devB;


    const name =
      overallResult === "A"
        ? fullNameA
        : fullNameB;


    return (
      `Complessivamente, ${
        getDeveloperLabel(winner)
      } più completo è ${name}.`
    );
  }




  function renderSkills(
    skills: Skill[]
  ) {

    return skills.map(
      (skillA) => {

        const skillB =
          getSkillByLabel(
            devB,
            skillA.label
          );


        if (!skillB) {
          return null;
        }


        const result =
          compareValues(
            skillA.value,
            skillB.value
          );


        return (

          <article
            key={skillA.label}
            className={
              `comparison-card ${
                result === "A"
                ? "winner-a"
                : result === "B"
                ? "winner-b"
                : "tie"
              }`
            }
          >

            <p>

              Se vuoi il migliore in{" "}

              <strong>
                {skillA.label}
              </strong>

              , scegli{" "}

              <strong>
                {
                  result === "A"
                  ? fullNameA
                  : result === "B"
                  ? fullNameB
                  : "nessuno, sono pari"
                }
              </strong>

              .

            </p>

          </article>

        );
      }
    );
  }





  return (

    <section className="comparison-results">


      <h2>
        Chi dovresti scegliere tra{" "}
        {fullNameA} e {fullNameB}?
      </h2>



      <div className="comparison-columns">


        <div className="comparison-column">

          <h3>
            Front-end
          </h3>


          {renderSkills(
            frontendSkills
          )}


          <article
            className="comparison-card"
          >
            <p>
              {
                getCategoryText(
                  frontendResult,
                  "front-end"
                )
              }
            </p>
          </article>


        </div>





        <div className="comparison-column">

          <h3>
            Back-end
          </h3>


          {renderSkills(
            backendSkills
          )}


          <article
            className="comparison-card"
          >
            <p>
              {
                getCategoryText(
                  backendResult,
                  "back-end"
                )
              }
            </p>
          </article>


        </div>


      </div>




      <article
        className={
          `comparison-overall ${
            overallResult === "A"
            ? "winner-a"
            : overallResult === "B"
            ? "winner-b"
            : "tie"
          }`
        }
      >

        <p>
          {getOverallText()}
        </p>

      </article>



    </section>

  );
}


export default ComparisonResults;