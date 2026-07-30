import type {
Dev,
Skill,
SkillType,
} from "../types";

type ComparisonResultsProps = {
devA: Dev;
devB: Dev;
};

type ComparisonResult =
| "A"
| "B"
| "tie";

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
(sum, skill) =>
sum + skill.value,
0
);

return total / dev.skills.length;
}

function calculateAverageByType(
dev: Dev,
type: SkillType
): number {
const skills = dev.skills.filter(
(skill) =>
skill.type === type
);

if (skills.length === 0) {
return 0;
}

const total = skills.reduce(
(sum, skill) =>
sum + skill.value,
0
);

return total / skills.length;
}

function compareValues(
valueA: number,
valueB: number
): ComparisonResult {
if (valueA > valueB) {
return "A";
}

if (valueB > valueA) {
return "B";
}

return "tie";
}

/*
Testo corretto quando i due
partecipanti sono alla pari.
*/
function getPairLabel(
devA: Dev,
devB: Dev
): string {
if (
devA.gender === "f" &&
devB.gender === "f"
) {
return "le due sviluppatrici";
}

if (
devA.gender === "m" &&
devB.gender === "m"
) {
return "i due sviluppatori";
}

return "i due sviluppatori";
}

/*
"il migliore" oppure
"la migliore".
*/
function getBestLabel(
dev: Dev
): string {
if (dev.gender === "f") {
return "la migliore";
}

return "il migliore";
}

/*
Frase finale del vincitore.
*/
function getOverallText(
dev: Dev,
fullName: string
): string {
if (dev.gender === "f") {
return (
"Complessivamente, " +
`la sviluppatrice più completa è ${fullName}.`
);
}

return (
"Complessivamente, " +
`lo sviluppatore più completo è ${fullName}.`
);
}

function ComparisonResults({
devA,
devB,
}: ComparisonResultsProps) {

const fullNameA =
`${devA.firstname} ${devA.lastname}`;

const fullNameB =
`${devB.firstname} ${devB.lastname}`;

const pairLabel =
getPairLabel(
devA,
devB
);

/*
Skill presenti in entrambi
i profili.
*/
const sharedSkills =
devA.skills.filter(
(skillA) =>
getSkillByLabel(
devB,
skillA.label
)
);

/*
Skill separate nelle
due colonne.
*/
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

/*
Risultati delle medie.
*/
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

function getWinnerDev(
result: ComparisonResult
): Dev | null {
if (result === "A") {
return devA;
}


if (result === "B") {
  return devB;
}

return null;


}

function getWinnerName(
result: ComparisonResult
): string | null {
if (result === "A") {
return fullNameA;
}
if (result === "B") {
  return fullNameB;
}

return null;


}

/*
Frase della media generale
Front-end o Back-end.
*/
function getCategoryText(
result: ComparisonResult,
category: string
): string {

  if (result === "tie") {
  return (
    `Per il ${category}, ` +
    `${pairLabel} sono alla pari.`
  );
}

const winnerDev =
  getWinnerDev(result);

const winnerName =
  getWinnerName(result);

if (
  !winnerDev ||
  !winnerName
) {
  return "";
}

return (
  `Se vuoi ${getBestLabel(
    winnerDev
  )} nel ${category}, ` +
  `scegli ${winnerName}.`
);


}

/*
Frase finale.
*/
function getFinalText(): string {


if (overallResult === "tie") {
  return (
    "Complessivamente, " +
    `${pairLabel} sono alla pari.`
  );
}

const winnerDev =
  getWinnerDev(
    overallResult
  );

const winnerName =
  getWinnerName(
    overallResult
  );

if (
  !winnerDev ||
  !winnerName
) {
  return "";
}

return getOverallText(
  winnerDev,
  winnerName
);

}

/*
Crea le card delle skill.

```
Il colore dipende soltanto
dal tipo:
front-end = viola
back-end = verde.
```

*/
function renderSkills(
skills: Skill[],
type: SkillType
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


    if (result === "tie") {
      return (

        <article
          key={skillA.label}
          className={
            `comparison-card ${type}`
          }
        >

          <p>

            Per{" "}

            <strong>
              {skillA.label}
            </strong>

            , {pairLabel}{" "}

            sono alla pari.

          </p>

        </article>

      );
    }


    const winnerDev =
      getWinnerDev(
        result
      );


    const winnerName =
      getWinnerName(
        result
      );


    if (
      !winnerDev ||
      !winnerName
    ) {
      return null;
    }


    return (

      <article
        key={skillA.label}
        className={
          `comparison-card ${type}`
        }
      >

        <p>

          Se vuoi{" "}

          {getBestLabel(
            winnerDev
          )}

          {" "}in{" "}

          <strong>
            {skillA.label}
          </strong>

          , scegli{" "}

          <strong>
            {winnerName}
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

    {fullNameA}

    {" "}e{" "}

    {fullNameB}

    ?

  </h2>


  <div className="comparison-columns">


    {/* COLONNA FRONT-END */}

    <div className="comparison-column">

      <h3>
        Front-end
      </h3>


      {renderSkills(
        frontendSkills,
        "front-end"
      )}


      <article
        className="
          comparison-card
          front-end
        "
      >

        <p>

          {getCategoryText(
            frontendResult,
            "front-end"
          )}

        </p>

      </article>

    </div>


    {/* COLONNA BACK-END */}

    <div className="comparison-column">

      <h3>
        Back-end
      </h3>


      {renderSkills(
        backendSkills,
        "back-end"
      )}


      <article
        className="
          comparison-card
          back-end
        "
      >

        <p>

          {getCategoryText(
            backendResult,
            "back-end"
          )}

        </p>

      </article>

    </div>


  </div>


  {/* RISULTATO FINALE */}

  <article
    className="comparison-overall"
  >

    <p>

      {getFinalText()}

    </p>

  </article>


</section>

);
}

export default ComparisonResults;
