import React, { useId } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { draw } from "./rig";
import { Action, Expression, Pose, View, poseFor } from "./poses";

type Props = {
  /** What he is doing. */
  action?: Action;
  view?: View;
  expression?: Expression;
  /** Position of his feet, in composition pixels. */
  x: number;
  y: number;
  /** 1 = 440px tall. */
  scale?: number;
  /** Face left instead of right (for side / 3/4 views). */
  flip?: boolean;
  /** Override any joint, e.g. {armR: -90}. */
  pose?: Partial<Pose>;
  /** Offset into the animation cycle, in frames. */
  frameOffset?: number;
};

/** The explorer boy. Use this everywhere so he looks the same in every video. */
export const Character: React.FC<Props> = ({
  action = "idle", view = "front", expression = "happy",
  x, y, scale = 1, flip = false, pose, frameOffset = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const p = { ...poseFor(action, (frame + frameOffset) / fps, view, expression), ...pose, idPrefix: id };
  const w = 280 * scale, h = 440 * scale;
  return (
    <svg
      viewBox="-20 0 280 440"
      width={w}
      height={h}
      style={{
        position: "absolute", left: x - w / 2, top: y - (412 / 440) * h, overflow: "visible",
        transform: flip ? "scaleX(-1)" : undefined,
      }}
      dangerouslySetInnerHTML={{ __html: draw(p) }}
    />
  );
};
