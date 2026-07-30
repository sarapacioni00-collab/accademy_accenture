import { useState } from "react";

import { developers } from "./data";

import DevSelector from "./components/DevSelector";
import DevArena from "./components/DevArena";
import ComparisonResults from "./components/ComparisonResults";

import "./index.css";

function App() {
  const [selectedDevA, setSelectedDevA] =
    useState(developers[0]);

  const [selectedDevB, setSelectedDevB] =
    useState(developers[1]);

  return (
    <main className="app">
      <header className="hero">


        <h1 className="logo">
          <span className="logo-dev">DEV</span>
          <span className="logo-wars">WARS</span>
        </h1>

        <p>
          Scegli due sviluppatori, confronta le loro compotenze e scopri
          chi è il più adatto alle tue esigenze.
        </p>
      </header>

      <DevSelector
        developers={developers}
        selectedDevA={selectedDevA}
        selectedDevB={selectedDevB}
        onSelectDevA={setSelectedDevA}
        onSelectDevB={setSelectedDevB}
      />

      <DevArena
        devA={selectedDevA}
        devB={selectedDevB}
      />

      <ComparisonResults
        devA={selectedDevA}
        devB={selectedDevB}
      />
    </main>
  );
}

export default App;