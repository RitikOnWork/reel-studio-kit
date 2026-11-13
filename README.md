# Reel Studio Kit

A free, code-driven studio for making **vertical reels** (Instagram, Shorts, TikTok). You type one line. The AI assistant writes the script, generates the voice, syncs the captions to every word, builds the scenes, renders the video, **checks its own frames**, and writes your caption and hashtags.

Free, MIT licence. Cross-platform (Windows, macOS, Linux).

Hinglish mein: ek line likho, baaki sab toolkit karega. Script, awaaz, scenes, render. Aur dikhane se pehle har frame khud check karta hai.

```bash
reel banao: 3 sleep mistakes that ruin your mornings
```

---

## What you get

- **Any kind of reel**: explainer, 3D animated character, illustrated sprite, pixel art. Scenes with titles, cards, big numbers, floating tech windows, stickers and end cards.
- **A real workflow**: research and script (hook, beats, twist, CTA, sources) -> approval -> voice -> word-synced captions -> scenes -> render -> self-check -> caption and hashtags.
- **Your voice**: OpenAI voice, ElevenLabs voice, free Edge neural voice (`edge-tts`), or your own audio recording.
- **Captions that sync on every word** (free, local Whisper, runs offline on your machine).
- **Multiple avatar styles**: 3D cartoon programmer, flat mascot, illustrated sprite sheet, pixel sheet.
- **Your brand**: colours, font, corner radius, handle in one file. Neutral presets included (`cleanLight`, `boldDark`, `softPastel`).
- **Hook and pacing rules** built in: hook in 3 s, new scene every 4-8 s, something moves every ~2 s, under 60 s, comment-keyword CTA.
- **Self-check**: renders frames with Instagram's no-go zones drawn on, measures every element (overflow, safe zone, overlaps, empty scenes) and builds a contact sheet to inspect before publishing.

---

## Quick Start

### 1. Prerequisites

* **Node.js**: 18+ (tested on Node 20 and 22)
* **Python**: 3.11, 3.12, or 3.13
* **FFmpeg & FFprobe**: [Download here](https://ffmpeg.org/download.html) and ensure both are on your `PATH`.
* **Google Chrome**: Installed on your system for Remotion rendering.

### 2. Install

```bash
git clone https://github.com/your-username/reel-studio-kit.git
cd reel-studio-kit
npm install
npm run typecheck
```

### 3. One-Time Setup for Local Caption Sync

Sets up local `faster-whisper` and audio tooling:

```bash
npm run setup:captions
```

*(The first sync downloads the Whisper model once: ~480 MB).*

### 4. Try the Demos (No API Keys Needed)

Render the included worked examples:

```bash
npm run demo              # renders out/Demo.mp4
npm run render -- ml-intro # renders out/ml-intro.mp4 (3D Programmer character)
npm run studio            # live interactive preview in your browser
```

---

## Workflow: Make a Reel End-to-End

### Step 1: Scaffold a new reel
```bash
npm run new -- my-reel
```
This generates:
- `projects/my-reel/script.md`
- `projects/my-reel/voice.txt`
- `projects/my-reel/captions.txt`
- `src/reels/my-reel/Reel.tsx`
- `public/reels/my-reel/`

### Step 2: Generate or provide voiceover
Write the spoken text into `projects/my-reel/voice.txt`. Pick a provider:

**a) Free Edge Neural Voice (No API key needed)**
```bash
npm run voice -- my-reel --provider edge --voice en-IN-PrabhatNeural
```

**b) OpenAI Voice**
```bash
cp .env.example .env    # Add OPENAI_API_KEY=...
npm run voice -- my-reel --provider openai --voice cedar
```

**c) ElevenLabs**
```bash
# In .env: ELEVENLABS_API_KEY=... and ELEVENLABS_VOICE_ID=...
npm run voice -- my-reel --provider elevenlabs
```

**d) Your own recording (apni awaaz)**
```bash
npm run voice -- my-reel --provider own --file path/to/recording.m4a
```

### Step 3: Sync Captions to Every Word
```bash
npm run sync -- my-reel --lang en    # or hi for Hindi/Hinglish
```
Aligns your spoken words with Whisper timings, outputs `captions.words.json` and lipsync `mouth.json`.

### Step 4: Self-Check Safe Zones and Layout
```bash
npm run check -- my-reel
```
Inspects every second against Instagram overlay safe zones, detects text overflow, overlaps, and generates a visual contact sheet in `out/my-reel/check/contact-sheet.jpg`.

### Step 5: Render Video
```bash
npm run render -- my-reel
```
Renders the final MP4 video into `out/my-reel.mp4`.

---

## Included Reel Examples

* **`Demo`**: Explainer reel showing the kit's core pacing rules with code-drawn SVG mascot or sprite sheets.
* **`ml-intro`**: A 15-second animated explainer (*"Machine Learning Explained in 15 Seconds"*) featuring an original 3D Cartoon Programmer character, floating data terminal, kinetic 3-step pipeline, and word-synced karaoke captions.

---

## Customizing Brand & Styling

Edit `src/brand.ts`:

```typescript
export const brand: Brand = {
  colors: {
    bg: "#F8FAFC",      // Background canvas
    surface: "#FFFFFF", // Card surfaces
    text: "#0F172A",    // Main typography
    accent: "#0066FF",  // Primary highlight
    accent2: "#00E676", // Accent / badges
  },
  font: "SpaceGrotesk", // Inter, SpaceGrotesk, Nunito, or custom
  radius: 32,           // Border radius
  shadow: true,         // Soft drop shadow
  handle: "@yourhandle",
};
```

---

## Project Structure

```
├── .claude/skills/reels/    # AI agent workflow definition
├── projects/                # Scripts, spoken text, and caption sources per reel
│   ├── demo/
│   └── ml-intro/
├── public/                  # Static assets, generated audio, word timings
│   ├── avatars/             # 3D character poses, illustrated & pixel sheets
│   └── reels/
├── src/
│   ├── avatars/             # Flat mascot SVG, sprite player, 3D character
│   ├── components/          # Title, Card, BigNumber, Sticker, EndCard, Karaoke
│   ├── reels/               # Reel compositions (Demo, ml-intro, etc.)
│   ├── brand.ts             # Global brand colors & typography
│   ├── layout.ts            # 1080x1920 canvas & Instagram safe zones
│   └── presets.ts           # Visual themes (cleanLight, boldDark, softPastel)
├── tools/                   # Build tools: render, sync, check, voice, setup
└── package.json
```

---

## Licence

- **Kit**: MIT (see [LICENSE](LICENSE)). Free to use, adapt, and build commercial reels with.
- **Remotion**: Free for individuals and small teams; see [Remotion License](https://www.remotion.dev/license).
- **Fonts**: Open Font License (OFL) via Google Fonts.
