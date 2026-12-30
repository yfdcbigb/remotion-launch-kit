import type { Announcement } from "./validate.mjs";

export const FPS = 30;
export const END_CARD_FRAMES = 105;
/** Frames in which the terminal leaves and the end card arrives. */
export const HANDOVER_FRAMES = 14;

const INTRO = 20;
const FRAMES_PER_CHARACTER = 1.25;
const PAUSE_BEFORE_OUTPUT = 9;
const FRAMES_PER_OUTPUT_LINE = 6;
const PAUSE_AFTER_STEP = 24;
const FINAL_HOLD = 26;

export type TimedStep = {
  command: string;
  typeFrom: number;
  typeTo: number;
  output: { text: string; at: number }[];
};

/** Longer commands take longer to type, so the video length follows the JSON. */
export const buildTimeline = (data: Announcement) => {
  let cursor = INTRO;
  const steps: TimedStep[] = data.steps.map((step) => {
    const typeFrom = cursor;
    const typeTo = typeFrom + Math.ceil([...step.command].length * FRAMES_PER_CHARACTER);
    const firstLine = typeTo + PAUSE_BEFORE_OUTPUT;
    const output = (step.output ?? []).map((text, index) => ({
      text,
      at: firstLine + index * FRAMES_PER_OUTPUT_LINE,
    }));
    cursor = firstLine + output.length * FRAMES_PER_OUTPUT_LINE + PAUSE_AFTER_STEP;
    return { command: step.command, typeFrom, typeTo, output };
  });
  const endCardFrom = cursor + FINAL_HOLD;
  return { steps, endCardFrom, durationInFrames: endCardFrom + END_CARD_FRAMES };
};
