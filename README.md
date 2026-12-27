# Remotion Launch Video Starter Kit + AI Agent Skill

Ship a crisp, sub-1 MB **1280×720 SaaS launch teaser video** from a single JSON file — manually or via your AI coding agent (**Claude Code**, **Cursor**, or **Gemini CLI**).

![16:9 Launch Video Preview — rendered from config/sample.json](docs/preview-16x9.jpg)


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

## Free MIT vs. $49 Pro Pack

| Feature | Free MIT (This Repo) | [$49 Pro Pack](https://launchboost-48h.dafen5285.workers.dev/kit) |
| --- | :---: | :---: |
| `ProductHero16x9` (1280×720 SaaS Hero) | ✅ | ✅ |
| `SocialSquare1x1` (1080×1080 X / LinkedIn / IG) | — | ✅ |
| `VerticalReels9x16` (1080×1920 Reels / TikTok / Shorts) | — | ✅ |
| `SmallBusinessShowcase` (1280×720 Local Merchant Promo) | — | ✅ |
| `AuditToPitch` (1280×720 Before/After Score & Gap Video) | — | ✅ |
| `FeatureChangelog` (1280×720 Release Notes Announcement) | — | ✅ |
| `MovingWatermark.tsx` (Client Preview Protection) | — | ✅ |
| `scripts/batch-render.mjs` (Multi-Product JSON Batch Pipeline) | — | ✅ |
| Pro AI Agent `SKILL.md` (All 6 Formats + Batch Mode) | Basic (1 format) | ✅ Full Pro Skill |
| Commercial License | MIT | Commercial + Client Work |

![Three formats side by side: 16:9 Product Hero, 1:1 Social Square and 9:16 Vertical Reels, rendered from JSON](docs/formats-showcase.jpg)

👉 **[Get the $49 Pro Pack (6 Templates + MovingWatermark + Batch Renderer) →](https://launchboost-48h.dafen5285.workers.dev/kit)**

---

## Want Done-For-You Instead?

**Want us to audit your site and deliver a custom 30s video in 48 hours?**
→ **[LaunchBoost 48h ($299)](https://launchboost-48h.dafen5285.workers.dev/)**

## Related Tools

- [vibe-launch-audit](https://github.com/yfdcbigb/vibe-launch-audit): free MIT 12-point pre-launch audit CLI + AI agent `SKILL.md` for vibe-coded websites (Claude Code, Cursor, Gemini CLI). Catches broken Open Graph cards, accidental `noindex`, missing favicons/sitemaps, and leaked localhost URLs or test keys.
- [Ship-Ready Launch Pack ($29) or Full Launch Bundle ($69)](https://launchboost-48h.dafen5285.workers.dev/launch-pack): the $69 bundle pairs this $49 Remotion Video Kit with the $29 Launch Pack (Save $9).

---

## License

MIT — free to use, modify, and ship in commercial projects.
