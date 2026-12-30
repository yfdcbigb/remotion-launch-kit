# Terminal announcement starter for Remotion

Turn a small JSON file into a short video of your command-line tool: the commands type themselves, the output appears, and the video ends on your name and install line.

![A terminal types two commands and shows their output, then the product name and install command appear](docs/preview.gif)

The preview is `examples/announcement.json`. Acme Logs is a made-up product.

## Make the video

You need Node.js 18 or newer.

```bash
git clone --depth 1 https://github.com/yfdcbigb/remotion-launch-kit.git
cd remotion-launch-kit/free-starter
npm ci --ignore-scripts
npm run render
```

The result is `out/announcement.mp4`: 1280×720, 30 fps, H.264, no audio. The first render also downloads Remotion's headless Chrome, about 140 MB.

This folder stands alone. Copy it anywhere and it still works.

## Use your own commands

Copy the example, edit it, and pass the new file to any command:

```bash
cp examples/announcement.json my-tool.json
npm run check -- my-tool.json
npm run still -- my-tool.json
npm run render -- my-tool.json
```

`check` lists every mistake in the file. `still` saves the end card as a PNG. Add a path after the JSON file to choose where the result goes.

| Field | What it is | Limit |
| --- | --- | --- |
| `name` | Product name, on every scene | 26 characters |
| `tagline` | One sentence on the end card | 72 characters |
| `steps` | Commands to type, each with optional `output` lines | 3 commands, 9 lines in total |
| `steps[].command` | One command, without the `$` | 56 characters |
| `steps[].output` | List of printed lines | 60 characters each |
| `install` | Command on the end card | 46 characters |
| `url` | Address in the title bar and on the end card | 52 characters |
| `accent` | Prompt, cursor and link color | Six-digit hex |
| `background` | Color behind the terminal | Six-digit hex |

Chinese, Japanese and Korean characters and emoji count as two. The video gets longer as you add text; the example runs 11 seconds. If the accent is hard to read on the background, it is darkened or lightened until it is legible.

`examples/dark.json` shows three commands on a dark background. To change the design, run `npm run studio` and edit `src/`.

## Use it with a coding agent

`SKILL.md` tells Claude Code, Codex, Cursor or another agent how to fill in the JSON, render the video and check it. Open this folder in your agent and ask:

> Read SKILL.md and make an announcement video for my CLI. Use real output from running it.

## Good to know

- Text uses your system fonts, so it looks slightly different on macOS, Windows and Linux. It has been tested on macOS only.
- The starter makes no network requests while rendering, apart from Remotion's one-time Chrome download. It sets no Remotion license key, and Remotion 4.0.551 reports usage only when one is set.

## License

The code here is [MIT](LICENSE). Remotion is a separate dependency with [its own license](https://www.remotion.dev/docs/license): free for individuals and companies of up to 3 people, paid for larger companies. This project is not affiliated with Remotion.

## Other formats

We also sell [LaunchKit Pro v1.1.0](https://launchboost-48h.dafen5285.workers.dev/kit), $19 one-time: 6 other templates, including square and vertical, with 12 presets. The ZIP is emailed by hand after your payment is verified. You do not need it to use this starter.
