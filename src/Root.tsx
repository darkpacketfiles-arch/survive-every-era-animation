import React from "react";
import { Composition, Still } from "remotion";
import { DemoScene } from "./scenes/DemoScene";
import { CharacterSheet } from "./scenes/CharacterSheet";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="DemoScene" component={DemoScene} durationInFrames={13 * 30} fps={30} width={1920} height={1080} />
    <Still id="CharacterSheet" component={CharacterSheet} width={1920} height={1080} />
  </>
);
