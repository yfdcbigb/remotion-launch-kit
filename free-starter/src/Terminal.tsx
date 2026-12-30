import React from "react";
import { useCurrentFrame } from "remotion";
import { INK, legible, mix } from "./color";
import type { TimedStep } from "./timeline";

export const MONO =
  'ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, "DejaVu Sans Mono", "Liberation Mono", monospace';

const LINE_HEIGHT = 42;

const Cursor: React.FC<{ color: string; visible: boolean }> = ({ color, visible }) => (
  <span
    style={{
      display: "inline-block",
      width: 13,
      height: 27,
      marginLeft: 3,
      verticalAlign: -5,
      backgroundColor: color,
      opacity: visible ? 1 : 0,
    }}
  />
);

export const Terminal: React.FC<{
  title: string;
  accent: string;
  steps: TimedStep[];
}> = ({ title, accent, steps }) => {
  const frame = useCurrentFrame();
  const prompt = legible(accent, INK);
  const muted = "#A9AFBC";
  // The next prompt waits on screen before typing starts, as in a real shell.
  const current = steps.reduce((last, step, i) => {
    if (i === 0) return 0;
    const previous = steps[i - 1];
    const ready = (previous.output.at(-1)?.at ?? previous.typeTo) + 8;
    return frame >= ready ? i : last;
  }, 0);

  return (
    <div
      style={{
        width: 1080,
        height: 472,
        borderRadius: 14,
        overflow: "hidden",
        backgroundColor: INK,
        boxShadow: "0 30px 60px -18px rgba(23, 25, 30, 0.45)",
        fontFamily: MONO,
      }}
    >
      <div
        style={{
          height: 46,
          display: "flex",
          alignItems: "center",
          padding: "0 28px",
          backgroundColor: mix(INK, "#FFFFFF", 0.07),
          color: muted,
          fontSize: 18,
        }}
      >
        {title}
      </div>
      <div style={{ padding: "22px 28px", fontSize: 26, whiteSpace: "pre" }}>
        {steps.slice(0, current + 1).map((step, i) => {
          const characters = [...step.command];
          const progress = (frame - step.typeFrom) / (step.typeTo - step.typeFrom);
          const typed = Math.floor(characters.length * Math.min(1, Math.max(0, progress)));
          const typing = progress > 0 && progress < 1;
          return (
            <React.Fragment key={i}>
              <div style={{ height: LINE_HEIGHT, lineHeight: `${LINE_HEIGHT}px`, color: "#FFFFFF" }}>
                <span style={{ color: prompt }}>$ </span>
                {characters.slice(0, typed).join("")}
                {i === current && !(step.output.length > 0 && frame >= step.output[0].at) ? (
                  <Cursor color={prompt} visible={typing || frame % 30 < 18} />
                ) : null}
              </div>
              {step.output
                .filter((line) => frame >= line.at)
                .map((line, n) => (
                  <div
                    key={n}
                    style={{ height: LINE_HEIGHT, lineHeight: `${LINE_HEIGHT}px`, color: muted }}
                  >
                    {line.text}
                  </div>
                ))}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
