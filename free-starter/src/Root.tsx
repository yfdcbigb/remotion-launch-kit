import React from "react";
import { Composition } from "remotion";
import sample from "../examples/announcement.json";
import { TerminalAnnouncement } from "./TerminalAnnouncement";
import { buildTimeline, FPS } from "./timeline";
import { parseAnnouncement } from "./validate.mjs";

export const Root: React.FC = () => (
  <Composition
    id="TerminalAnnouncement"
    component={TerminalAnnouncement}
    width={1280}
    height={720}
    fps={FPS}
    durationInFrames={1}
    defaultProps={sample}
    calculateMetadata={({ props }) => ({
      durationInFrames: buildTimeline(parseAnnouncement(props)).durationInFrames,
    })}
  />
);
