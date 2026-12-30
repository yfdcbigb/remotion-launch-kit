---
name: terminal-announcement
description: Make a short 1280x720 MP4 that announces a command-line tool, package or developer product by typing its commands in an animated terminal. Use when someone wants a launch, release or README video for something people run in a terminal. Not for screen recordings or products without a command line.
license: MIT
---

# Terminal announcement video

Work in the folder that contains this file.

1. Install once with `npm ci --ignore-scripts`. It needs Node.js 18 or newer.
2. Collect the facts from the project's README, package manifest and `--help` text: name, one-sentence benefit, install command and URL. Ask when something is missing.
3. Choose one to three commands that show the result a user cares about. Run them if it is safe and copy the real output, shortened to fit. Do not invent output, timings or numbers. If you cannot run them, ask the user for real output.
4. Copy `examples/announcement.json` to a new file and fill it in. The README lists each field and its limit. Never put tokens, private hostnames or personal paths in the video.
5. Run `npm run check -- <file.json>` and fix everything it reports.
6. Run `npm run still -- <file.json>` and look at the PNG. Then run `npm run render -- <file.json>`.
7. Check the MP4 with `npx remotion ffprobe -v error -show_entries stream=codec_name,width,height,nb_frames -of default out/<file>.mp4`. Expect `h264`, `1280` and `720`.
8. Look at a frame from the terminal scene as well: `npx remotion still src/index.ts TerminalAnnouncement out/terminal.png --frame=120 --props=<file.json>`.

Tell the user where the MP4 is and which text you wrote yourself. Mention that companies with more than 3 people need a Remotion license: https://www.remotion.dev/docs/license
