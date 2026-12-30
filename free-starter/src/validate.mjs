/**
 * @typedef {{command: string, output?: string[]}} Step
 * @typedef {{
 *   name: string,
 *   tagline: string,
 *   steps: Step[],
 *   install: string,
 *   url: string,
 *   accent: string,
 *   background: string,
 * }} Announcement
 */

export const LIMITS = {
  name: 26,
  tagline: 72,
  steps: 3,
  command: 56,
  outputLine: 60,
  totalLines: 9,
  install: 46,
  url: 52,
};

const WIDE =
  /[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe6f\uff00-\uff60\uffe0-\uffe6]|\p{Extended_Pictographic}/u;

/**
 * Width in terminal cells. CJK and emoji take two.
 * @param {string} text
 */
export const cellWidth = (text) =>
  [...text].reduce((sum, char) => sum + (WIDE.test(char) ? 2 : 1), 0);

/**
 * Returns every problem found, so a file can be fixed in one pass.
 * @param {any} input
 * @returns {string[]}
 */
export const findProblems = (input) => {
  if (input === null || typeof input !== "object" || Array.isArray(input)) {
    return ["The file must contain one JSON object."];
  }

  /** @type {string[]} */
  const problems = [];

  /**
   * @param {unknown} value
   * @param {string} label
   * @param {number} max
   */
  const text = (value, label, max) => {
    if (typeof value !== "string" || value.trim() === "") {
      problems.push(`"${label}" must be text and cannot be empty.`);
      return;
    }
    if (/\p{Cc}/u.test(value)) {
      problems.push(`"${label}" contains a tab, line break or control character.`);
    }
    const width = cellWidth(value);
    if (width > max) {
      problems.push(`"${label}" is ${width} characters wide. The limit is ${max}.`);
    }
  };

  /**
   * @param {object} value
   * @param {string[]} allowed
   * @param {string} prefix
   */
  const onlyKeys = (value, allowed, prefix) => {
    for (const key of Object.keys(value)) {
      if (!allowed.includes(key)) {
        problems.push(`"${prefix}${key}" is not a known field. Use: ${allowed.join(", ")}.`);
      }
    }
  };

  onlyKeys(
    input,
    ["name", "tagline", "steps", "install", "url", "accent", "background"],
    "",
  );
  text(input.name, "name", LIMITS.name);
  text(input.tagline, "tagline", LIMITS.tagline);
  text(input.install, "install", LIMITS.install);
  text(input.url, "url", LIMITS.url);

  for (const key of ["accent", "background"]) {
    if (typeof input[key] !== "string" || !/^#[0-9a-f]{6}$/i.test(input[key])) {
      problems.push(`"${key}" must be a six-digit hex color such as #D9480F.`);
    }
  }

  if (!Array.isArray(input.steps) || input.steps.length === 0) {
    problems.push(`"steps" must be a list with 1 to ${LIMITS.steps} commands.`);
    return problems;
  }
  if (input.steps.length > LIMITS.steps) {
    problems.push(`"steps" has ${input.steps.length} commands. The limit is ${LIMITS.steps}.`);
  }

  let lines = 0;
  input.steps.forEach((/** @type {any} */ step, /** @type {number} */ index) => {
    const label = `steps[${index}]`;
    if (step === null || typeof step !== "object" || Array.isArray(step)) {
      problems.push(`"${label}" must be an object with a "command".`);
      return;
    }
    onlyKeys(step, ["command", "output"], `${label}.`);
    text(step.command, `${label}.command`, LIMITS.command);
    lines += 1;
    if (step.output === undefined) return;
    if (!Array.isArray(step.output)) {
      problems.push(`"${label}.output" must be a list of text lines.`);
      return;
    }
    step.output.forEach((/** @type {unknown} */ line, /** @type {number} */ n) =>
      text(line, `${label}.output[${n}]`, LIMITS.outputLine),
    );
    lines += step.output.length;
  });
  if (lines > LIMITS.totalLines) {
    problems.push(
      `Commands and output add up to ${lines} lines. The terminal fits ${LIMITS.totalLines}.`,
    );
  }

  return problems;
};

/**
 * @param {unknown} input
 * @returns {Announcement}
 */
export const parseAnnouncement = (input) => {
  const problems = findProblems(input);
  if (problems.length > 0) {
    throw new Error(`Invalid announcement:\n- ${problems.join("\n- ")}`);
  }
  return /** @type {Announcement} */ (input);
};
