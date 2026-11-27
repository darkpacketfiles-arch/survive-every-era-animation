import React from "react";
import { AbsoluteFill } from "remotion";
import { Character } from "../character/Character";
import { Expression } from "../character/poses";
import { EX, EXN, head } from "../character/rig";

/** Reference sheet: all angles and expressions. Render as a still to check he still looks right. */
export const CharacterSheet: React.FC = () => {
  const views = ["front", "threeQuarter", "side", "back"] as const;
  return (
    <AbsoluteFill style={{ background: "#efe4cd", fontFamily: "sans-serif" }}>
      {views.map((v, i) => (
        <Character key={v} view={v} x={180 + i * 260} y={620} scale={1.25} />
      ))}
      {(Object.keys(EX) as Expression[]).map((k, i) => (
        <div key={k} style={{ position: "absolute", left: 1150 + (i % 3) * 250, top: 80 + Math.floor(i / 3) * 300, width: 220, textAlign: "center", fontSize: 28, color: "#2b1d12" }}>
          <svg viewBox="58 34 124 126" width={220} height={223}
            dangerouslySetInnerHTML={{ __html: head({ turn: 0, expr: k, blink: 1, idPrefix: `s${i}` }) }} />
          {EXN[k]}
        </div>
      ))}
    </AbsoluteFill>
  );
};
