# Remotion Launch Video Starter Kit + AI Agent Skill

Ship a crisp, sub-1 MB **1280×720 SaaS launch teaser video** from a single JSON file — manually or via your AI coding agent (**Claude Code**, **Cursor**, or **Gemini CLI**).

![16:9 Launch Video Preview — rendered from config/sample.json](docs/preview-16x9.jpg)


**New: [free terminal announcement starter](free-starter/)** for CLIs, packages and developer tools. It types your commands, shows their output and ends on your install line. MIT, with its own README and agent skill.

- **JSON-driven Remotion 4 composition** (`ProductHero16x9`, 30fps, 10s)
- **Built-in WCAG 2.1 contrast guard** (`src/utils/contrast.ts`) so brand accents stay readable on dark backgrounds
- **One-command FFmpeg `+faststart` web encoder** (`yuv420p`, TV range, bt709, instant-play MP4 + poster JPG)
- **Drop-in `SKILL.md`** so your AI agent can generate & verify a launch video in 60 seconds

---

## Quickstart

```bash
npm install
npm run render
npm run export
```

Your web-ready MP4 and poster JPG will be written to:
- `renders/launch-hero.mp4`
- `renders/launch-hero-poster.jpg`

### Customize via JSON (`config/sample.json`)

```json
{
  "brand": "PulseMetrics",
  "tagline": "Real-Time Revenue Telemetry for SaaS",
  "headline": "Know which feature drives upgrades in 60 seconds.",
  "bullets": [
    "One-line SDK with zero layout shift",
    "Live funnel drop-off alerts in Slack",
    "Export clean MRR attribution reports"
  ],
  "cta": "Start Free 14-Day Trial",
  "accentColor": "#6366F1",
  "bgColor": "#090D16",
  "url": "pulsemetrics.app"
}
```

---

## AI Agent Usage (Claude Code / Cursor / Gemini CLI)

Point your agent at `SKILL.md` in this repo and prompt:

> *"Read `SKILL.md` and make a 10-second launch video for my app at https://myapp.com using `remotion-launch-kit`, then verify the MP4 with `ffprobe`."*

---

## Free MIT vs. LaunchKit Pro ($19)

| Feature | Free MIT (This Repo) | [LaunchKit Pro v1.1.0, $19](https://launchboost-48h.dafen5285.workers.dev/kit) |
| --- | :---: | :---: |
| `ProductHero16x9` (1280×720 SaaS Hero) | ✅ | ✅ |
| [`TerminalAnnouncement`](free-starter/) (1280×720 CLI and developer tool announcement) | ✅ | — |
| `SocialSquare1x1` (1080×1080 X / LinkedIn / IG) | — | ✅ |
| `VerticalReels9x16` (1080×1920 Reels / TikTok / Shorts) | — | ✅ |
| `SmallBusinessShowcase` (1280×720 Local Merchant Promo) | — | ✅ |
| `AuditToPitch` (1280×720 Before/After Score & Gap Video) | — | ✅ |
| `FeatureChangelog` (1280×720 Release Notes Announcement) | — | ✅ |
| 12 ready-made presets for fictional brands | — | ✅ |
| Logo, background photo and music slots | — | ✅ |
| Guided setup menu, setup check and beginner guides | — | ✅ |
| Moving preview watermark, on or off per render | — | ✅ |
| Batch rendering (`npm run batch`) | — | ✅ |
| AI agent `SKILL.md` | One for each free template | ✅ All 6 templates |
| Commercial License | MIT | Commercial + Client Work |

![Three formats side by side: 16:9 Product Hero, 1:1 Social Square and 9:16 Vertical Reels, rendered from JSON](docs/formats-showcase.jpg)

👉 **[Get LaunchKit Pro: 6 JSON Video Templates for Remotion, $19 one-time →](https://launchboost-48h.dafen5285.workers.dev/kit)**

Pay with PayPal or USDC/USDT on Solana. The ZIP is emailed after your payment is verified, within 48 hours of receiving payment and your delivery email. It needs Node.js 18+ and was tested on macOS with Node 24; Windows and Linux are not tested yet. Music, stock photos, fonts and the [Remotion license](https://www.remotion.dev/docs/license) are not included.

---

## Want Done-For-You Instead?

**Want us to audit your site and deliver a custom 30s video in 48 hours?**
→ **[LaunchBoost 48h (from $69)](https://launchboost-48h.dafen5285.workers.dev/)**

## Related Tools

- [vibe-launch-audit](https://github.com/yfdcbigb/vibe-launch-audit): free MIT 12-point pre-launch audit CLI + AI agent `SKILL.md` for vibe-coded websites (Claude Code, Cursor, Gemini CLI). Catches broken Open Graph cards, accidental `noindex`, missing favicons/sitemaps, and leaked localhost URLs or test keys.
- [Vibe-Coded Launch Pack ($19)](https://launchboost-48h.dafen5285.workers.dev/launch-pack): a separate pack of pre-launch SEO and share-card fixes for vibe-coded websites.

---

## License

MIT — free to use, modify, and ship in commercial projects. Remotion is a separate dependency with [its own license](https://www.remotion.dev/docs/license): free for individuals and small companies, paid for larger ones.
