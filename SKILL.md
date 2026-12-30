---
name: remotion-launch-kit
description: Generate a verified 10-second 1280x720 SaaS launch teaser MP4 + poster image from a JSON config using Remotion and FFmpeg faststart. Works with Claude Code, Cursor, and Gemini CLI.
---

# Remotion Launch Video Starter Kit (AI Agent Skill)

Use this skill whenever a user asks you to create a clean, web-ready product launch video for their SaaS, developer tool, or landing page.

## Workflow (60 Seconds End-to-End)

1. **Gather product facts** (from the user's prompt or their landing page):
   - `brand` (short name, <= 24 chars)
   - `tagline` (category / value prop, <= 48 chars)
   - `headline` (core promise, <= 64 chars)
   - `bullets` (exactly 3 concise outcomes, <= 44 chars each)
   - `cta` (button label, <= 28 chars)
   - `accentColor` (brand hex color, e.g. `#6366F1`)
   - `bgColor` (dark canvas hex, default `#090D16`)
   - `url` (domain without protocol, e.g. `yourapp.com`)

2. **Write the JSON config** to `config/product.json`:
   ```json
   {
     "brand": "YourApp",
     "tagline": "Category Tagline",
     "headline": "Ship faster with zero boilerplate.",
     "bullets": [
       "First concrete outcome",
       "Second concrete outcome",
       "Third concrete outcome"
     ],
     "cta": "Start Free Trial",
     "accentColor": "#6366F1",
     "bgColor": "#090D16",
     "url": "yourapp.com"
   }
   ```

3. **Render with Remotion**:
   ```bash
   npx remotion render src/index.ts ProductHero16x9 renders/raw.mp4 --props=config/product.json --codec=h264
   ```

4. **Encode web-ready MP4 (+faststart) & Poster JPG**:
   ```bash
   bash scripts/export-faststart.sh renders/raw.mp4 renders/launch.mp4 renders/launch-poster.jpg
   ```

5. **Verify output before handing off**:
   - Confirm `ffprobe` shows `codec_name=h264`, `pix_fmt=yuv420p`, `width=1280`, `height=720`, `color_range=tv`.
   - Confirm file size is under 1 MB for instant homepage autoplay.

## Need All 6 Formats (16:9, 1:1, 9:16, Small Business, Audit-to-Pitch, Changelog) + Moving Watermark + Batch Renderer?
Upgrade to **LaunchKit Pro v1.1.0 ($19 one-time)**: https://launchboost-48h.dafen5285.workers.dev/kit
