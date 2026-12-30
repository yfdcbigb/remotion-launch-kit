import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { INK, legible, textOn } from "./color";
import { MONO, Terminal } from "./Terminal";
import { buildTimeline, HANDOVER_FRAMES } from "./timeline";
import { cellWidth, type Announcement } from "./validate.mjs";

const SANS =
  'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

const settle = {
  easing: Easing.bezier(0.16, 1, 0.3, 1),
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

const leave = { ...settle, easing: Easing.in(Easing.cubic) } as const;

/** Shrinks long text to about one line. Unusually wide names still wrap. */
const fit = (text: string, max: number, glyph: number, available = 1080) =>
  Math.min(max, available / (cellWidth(text) * glyph));

export const TerminalAnnouncement: React.FC<Announcement> = (data) => {
  const frame = useCurrentFrame();
  const { steps, endCardFrom } = buildTimeline(data);
  const text = textOn(data.background);
  const highlight = legible(data.accent, data.background);
  const promptOnInk = legible(data.accent, INK);

  const enter = interpolate(frame, [0, 18], [0, 1], settle);
  const exit = interpolate(frame, [endCardFrom - HANDOVER_FRAMES, endCardFrom], [0, 1], leave);
  const nameIn = interpolate(frame, [endCardFrom, endCardFrom + 20], [0, 1], settle);
  const installIn = interpolate(frame, [endCardFrom + 12, endCardFrom + 32], [0, 1], settle);

  return (
    <AbsoluteFill style={{ backgroundColor: data.background, fontFamily: SANS, color: text }}>
      {frame < endCardFrom ? (
        <AbsoluteFill
          style={{
            padding: "66px 100px 0",
            // Opaque from the first frame, which players and sites use as the thumbnail.
            opacity: 1 - exit,
            transform: `translateY(${(1 - enter) * 36 - exit * 60}px)`,
          }}
        >
          <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 30 }}>
            {data.name}
          </div>
          <Terminal title={data.url} accent={data.accent} steps={steps} />
        </AbsoluteFill>
      ) : (
        <AbsoluteFill style={{ padding: "0 100px", justifyContent: "center" }}>
          <div
            style={{
              opacity: nameIn,
              transform: `translateY(${(1 - nameIn) * 28}px)`,
            }}
          >
            <div
              style={{
                fontSize: fit(data.name, 128, 0.62),
                fontWeight: 750,
                letterSpacing: "-0.035em",
                lineHeight: 1.08,
                overflowWrap: "anywhere",
              }}
            >
              {data.name}
            </div>
            <div style={{ fontSize: 38, lineHeight: 1.3, marginTop: 18, maxWidth: 940 }}>
              {data.tagline}
            </div>
          </div>
          <div
            style={{
              opacity: installIn,
              transform: `translateY(${(1 - installIn) * 20}px)`,
              marginTop: 48,
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "20px 28px",
                borderRadius: 12,
                backgroundColor: INK,
                color: "#FFFFFF",
                fontFamily: MONO,
                fontSize: 30,
                whiteSpace: "pre",
              }}
            >
              <span style={{ color: promptOnInk }}>$ </span>
              {data.install}
            </div>
            <div style={{ marginTop: 26, fontSize: 28, fontWeight: 600, color: highlight, overflowWrap: "anywhere" }}>
              {data.url}
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
