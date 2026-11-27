import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Character } from "../character/Character";
import { WALK_SPEED } from "../character/poses";
import { DesertBackdrop } from "./DesertBackdrop";

const SCALE = 1.5;
const FEET_Y = 1000;

/** 13 second example: walks in, gets surprised, waves, talks, jumps. Copy this to start a new scene. */
export const DemoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = frame / fps;
  const walkEnd = 4;
  const x = interpolate(s, [0, walkEnd], [-150, -150 + WALK_SPEED * SCALE * walkEnd], {
    extrapolateRight: "clamp",
  });

  let el: React.ReactNode;
  if (s < walkEnd) el = <Character action="walk" view="side" x={x} y={FEET_Y} scale={SCALE} />;
  else if (s < 5.5) el = <Character view="front" expression="surprised" x={x} y={FEET_Y} scale={SCALE} />;
  else if (s < 8) el = <Character action="wave" view="front" expression="excited" x={x} y={FEET_Y} scale={SCALE} />;
  else if (s < 11) el = <Character action="talk" view="threeQuarter" expression="happy" x={x} y={FEET_Y} scale={SCALE} />;
  else el = <Character action="jump" view="front" x={x} y={FEET_Y} scale={SCALE} />;

  return (
    <AbsoluteFill>
      <DesertBackdrop />
      {el}
    </AbsoluteFill>
  );
};
