import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { findProblems } from "../src/validate.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const stop = (message) => {
  console.error(message);
  process.exit(1);
};

const [action, input = join(root, "examples", "announcement.json"), output] =
  process.argv.slice(2);

if (!["check", "still", "render"].includes(action)) {
  stop("Usage: node scripts/make.mjs <check|still|render> [file.json] [output]");
}

let data;
try {
  data = JSON.parse(readFileSync(input, "utf8"));
} catch (error) {
  stop(`Could not read ${input}: ${error.message}`);
}

const problems = findProblems(data);
if (problems.length > 0) {
  stop(`${input} needs fixing:\n- ${problems.join("\n- ")}`);
}
console.log(`${input} is valid.`);
if (action === "check") process.exit(0);

const cli = join(root, "node_modules", "@remotion", "cli", "remotion-cli.js");
if (!existsSync(cli)) stop("Dependencies are missing. Run: npm ci");

const extension = action === "still" ? "png" : "mp4";
const target = resolve(output ?? join(root, "out", `${basename(input, ".json")}.${extension}`));
mkdirSync(dirname(target), { recursive: true });

const args = [cli, action, "src/index.ts", "TerminalAnnouncement", target, `--props=${resolve(input)}`];
// A negative frame counts from the end, so the still shows the finished end card.
args.push(...(action === "still" ? ["--frame=-1"] : ["--codec=h264"]));

const { status, error } = spawnSync(process.execPath, args, { cwd: root, stdio: "inherit" });
if (error) stop(error.message);
process.exit(status ?? 1);
