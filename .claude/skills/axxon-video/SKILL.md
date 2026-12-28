---
name: axxon-video
description: Make a vertical TikTok / Instagram Reel showcasing a study.axxonhero.com topic. Use when asked for AXXON videos, reels, TikToks or edits.
---

1. Pick a topic slug from https://study.axxonhero.com/systems (the URL is /topics/<slug>).
2. From `axxon-video/`, run `node make.js <slug> <outDir>`. It writes a 20 s 1080x1920 MP4 and a caption .txt.
3. Watch a few frames before sharing: check captions, and that no unsuitable speed-diagnosis case is shown.
4. The MP4 has a silent audio track; add a sound inside TikTok / Instagram.
5. Do not post anything without the user's go-ahead for that batch or a standing instruction.
6. Do not claim the content is clinician reviewed; the site says it is not.

Needs Node, Playwright with Chromium, and ffmpeg.
