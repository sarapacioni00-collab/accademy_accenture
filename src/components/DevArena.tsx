import type { Dev } from "../types";
import DevCard from "./DevCard";

type DevArenaProps = {
  devA: Dev;
  devB: Dev;
};

function DevArena({ devA, devB }: DevArenaProps) {
  return (
    <section className="arena">
      <DevCard dev={devA} side="A" />

      <div className="versus">
        <span>VS</span>
      </div>

      <DevCard dev={devB} side="B" />
    </section>
  );
}

export default DevArena;