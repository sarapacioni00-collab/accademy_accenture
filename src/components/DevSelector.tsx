import { useState } from "react";
import type { Dev } from "../types";

type DevSelectorProps = {
developers: Dev[];
selectedDevA: Dev;
selectedDevB: Dev;
onSelectDevA: (dev: Dev) => void;
onSelectDevB: (dev: Dev) => void;
};

function DevSelector({
developers,
selectedDevA,
selectedDevB,
onSelectDevA,
onSelectDevB,
}: DevSelectorProps) {
const [selectionMode, setSelectionMode] =
useState<"A" | "B">("A");

function handleDeveloperClick(dev: Dev) {
if (selectionMode === "A") {
onSelectDevA(dev);


// Dopo aver scelto Dev A,
// passa automaticamente alla scelta di Dev B
setSelectionMode("B");

} else {
onSelectDevB(dev);


// Dopo aver scelto Dev B,
// torna alla scelta di Dev A
setSelectionMode("A");

}
}
return (
  <>
    {/* Pulsanti e messaggio FUORI dalla section */}
    <div className="selection-controls">
      <div className="selection-buttons">
        <button
          type="button"
          className={
            selectionMode === "A"
              ? "selection-button active-a"
              : "selection-button"
          }
          onClick={() => setSelectionMode("A")}
        >
          Scegli Dev A
        </button>

        <button
          type="button"
          className={
            selectionMode === "B"
              ? "selection-button active-b"
              : "selection-button"
          }
          onClick={() => setSelectionMode("B")}
        >
          Scegli Dev B
        </button>
      </div>

      <p className="selection-message" >
        Hai selezionato Dev {selectionMode}.
        Ora clicca sulla foto di uno sviluppatore.
      </p>
    </div>

    {/* Solo le miniature sono dentro selector */}
    <section className="selector">
      <div className="dev-thumbnails">
        {developers.map((dev) => {
          const fullName =
            `${dev.firstname} ${dev.lastname}`;

          const isDevA =
            selectedDevA.id === dev.id;

          const isDevB =
            selectedDevB.id === dev.id;

          const selectedClass =
            isDevA
              ? "selected-dev-a"
              : isDevB
              ? "selected-dev-b"
              : "";

          return (
            <button
              type="button"
              key={dev.id}
              className={
                `developer-thumbnail ${selectedClass}`
              }
              onClick={() =>
                handleDeveloperClick(dev)
              }
            >
              <img
                src={dev.imageUrl}
                alt={fullName}
              />

              <span>{fullName}</span>
            </button>
          );
        })}
      </div>
    </section>
  </>
);
}

export default DevSelector;