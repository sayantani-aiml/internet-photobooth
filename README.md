# The Internet Photobooth (V2) 📸 ✨

A nostalgic, Pinterest-coded pastel scrapbook photobooth right in your browser. Capture memories with your webcam, apply curated aesthetic color-grading filters, decorate with custom stickers and washi tapes, and download your finished photostrip in high-res JPEG.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Try_Photobooth_V2-ff6e83?style=for-the-badge&logo=googlechrome&logoColor=white)](https://sayantani-aiml.github.io/internet-photobooth/)

🌐 **Live Demo:** [https://sayantani-aiml.github.io/internet-photobooth/](https://sayantani-aiml.github.io/internet-photobooth/)

---

## 🎀 What's New in V2?

The **V2 Update** completely reimagines the experience into a cozy, tactile digital scrapbook:

### 1. 🎨 Pinterest-Coded Pastel Scrapbook Aesthetic
- Warm cream background (`#FDFBF7`), soft paper-white cards, dual angled pastel washi tapes, and delicate hand-drawn doodles.
- Playful typography with **Shantell Sans**, **Caveat**, and **DM Mono**.
- Immersive tactile transitions across all 5 stages: **Landing**, **Setup**, **Camera Booth**, **Developing Lab**, and **Result Customizer**.

### 2. 🎞️ Dual-Tab Filter Studio (`Moods` | `Vintage Cam`)
Real-time 60fps live viewfinder and unified `<canvas>` export with zero double-filtering:
- **Moods (9 Aesthetic Color Filters):**
  - **Classic**: Timeless high-contrast black-and-white.
  - **Cherry**: Warm rose flush with gentle contrast.
  - **Vintage**: Sepia-rich nostalgic 70s disposable film.
  - **Dream**: Ethereal lavender glow with softened highlights.
  - **Sunbeam**: Soft golden-hour glow with warm peach wash.
  - **Hibiscus**: Moodier hibiscus pink with rich ruby shadows.
  - **Dusk**: Matte amber-peach evening glow.
  - **Sunset**: Sunset-lamp fiery amber-orange saturation.
  - **Midnight**: Moody indigo-violet twilight tones.
- **Vintage Cam (6 Hardware-Inspired Analog & Digicam Modes):**
  - **Konica**: Rosy-pinkish 35mm analog film tone with highlight halation, vintage dust specks, and film grain.
  - **4S**: Dreamy, hazy early-2010s phone aesthetic with soft optical lens bloom and faded shadows.
  - **Kodak CCD**: Punchy golden-amber Y2K compact digicam look.
  - **Fujifilm**: Airy Japanese film look with emerald-teal shadows and creamy highlights.
  - **Leica**: High-contrast, moody editorial street-photography profile with optical vignette.
  - **Digicam**: Cool-toned 2000s direct-flash snapshot aesthetic.

### 3. 🔥 Adjustable 35mm Light Streaks & Retro Date Stamp
- **Global 35mm Light Streaks (Live + Post-Capture)**: Available across all filters (and auto-enabled on **Konica**) with 8 position modes (`Off`, `Auto`, `Top Right`, `Top Left`, `Bottom Left`, `Bottom Right`, `Top`, `Bottom`) and a **10%–100% intensity slider** in both the camera booth and Strip Editor.
- **Per-Frame Alternating Leaks**: In **Auto** mode, consecutive frames in a 2–6 photo strip automatically cycle through distinct 35mm light streak angles for an authentic analog film strip feel.
- **Retro LED Date Stamp**: Toggleable `'YY MM DD` glowing orange digicam timestamp rendered cleanly onto captures without front-camera mirroring issues.

### 4. 📷 Smart Camera Booth & Interactive Pose Guide
- **Built-In Interactive Pose Guide**: On-screen pose reference card inside the live camera viewfinder (`PoseGuide`) with themed packs and shuffle support to help frame shots quickly.
- **Session Flexibility**: Choose between `2`, `3`, `4`, `5`, or `6` photos.
- **Strip Layouts**: Classic Vertical Strip, 2×2 / 2×3 Grid, or Modern Horizontal Banner.
- **↺ Retake Last Shot**: Reshoot any individual photo during the session without starting over.
- **⇄ Flip Cam (Mobile-Only)**: Instant front ↔ back camera switching with automatic mirroring correction.
- **Studio Controls**: Flash toggle, audio cue sounds, 1.0x–1.6x digital zoom, horizontal mirror toggle, and composition grid lines.

### 5. ✨ Magical Polaroid Developing Screen
- Realistic instant printer slot with a miniature Polaroid sliding out as progress completes.
- **Chemical Film Fade-In**: Photos start dark, blurry, and hazy, gradually developing into clear, bright, warm tones.
- **"Tap / Shake to Develop"**: Interactive Polaroid wiggle animation and floating pastel sparkle bursts (`✦`, `♡`, `⋆`) that playfully nudge progress.
- Rotating cozy status captions (*"warming up the film..."*, *"mixing pastel tones ✨"*, *"sprinkling scrapbook magic ♡"*).

### 6. 🎀 Scrapbook Sticker Studio
- **Built-in Stickers**: Ribbons, bows, daisies, cherries, hearts, stars, and butterflies.
- **Custom PNG Upload & Clipboard Paste (`Ctrl+V` / `Cmd+V`)**: Paste or upload any image directly onto the strip.
- **Client-Side Background Removal**: Instant zero-dependency canvas background removal converts white/solid backgrounds into transparent stickers.
- **Canva-Style Diagonal Corner Resizing**: Pull the bottom-right corner handle diagonally in/out with smooth live scaling.
- Drag, reposition, rotate, resize, and delete (`×`) any sticker freely.

### 7. 🔒 100% Private & Browser-Only
- **Unified Single-Pass `<canvas>` Compositing Pipeline**: Captures clean raw frames and applies optical bloom, shadow lift, light streaks, film grain, and dust specks identically across the 60fps live viewfinder, Strip Editor, and exported strips—preventing double-filtering.
- All webcam capture, sticker processing, filter grading, and export happen **locally in your browser**.
- Zero images are ever uploaded to any server or external API.
- Instant high-resolution export via `html-to-image`.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (Static Export for GitHub Pages)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Animation**: [Framer Motion](https://www.framer-motion.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Compositing & Export Engine**: Unified HTML5 `<canvas>` pipeline + `html-to-image` (High-DPI client-side rendering)
- **Styling**: Vanilla CSS with custom properties & Google Web Fonts (Space Grotesk, Shantell Sans, Caveat, Baloo 2, DM Mono, Playfair Display)

---

## 🚀 Getting Started

### Prerequisites

Make sure you have **Node.js** (v18+) and **npm** installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/sayantani-aiml/internet-photobooth.git
   ```

2. Navigate into the project folder:
   ```bash
   cd internet-photobooth
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser and allow webcam permissions when prompted! 📷

---

## 📸 How It Works

1. **Step into the Booth**: Click **Open Booth** from the scrapbook landing page.
2. **Customize Setup**: Pick your photo count (`2`–`6`) and layout format (`Classic`, `Grid`, or `Horizontal`).
3. **Strike a Pose**: Use the countdown timer, composition grid, and retake tool to capture your best angles.
4. **Watch It Develop**: Enjoy the Polaroid chemical reveal or tap/shake the Polaroid to develop faster!
5. **Style & Decorate**: Swap filters, choose paper borders, paste custom stickers (`Ctrl+V`), and write your memory caption.
6. **Save Your Memory**: Click **Download Strip** for a high-res JPEG photostrip ready to print or share. 💗

---

## 📁 Project Structure

```text
internet-photobooth/
├── app/
│   ├── globals.css         # Unified V2 scrapbook design system & animations
│   ├── layout.tsx          # Root layout with fonts & metadata
│   └── page.tsx            # Main state machine & stage orchestrator
│
├── components/
│   ├── Landing.tsx         # Pinterest-coded hero, features, guide & about
│   ├── BoothSetup.tsx      # Photo count & layout configuration card
│   ├── CameraBooth.tsx     # Viewfinder, bloom/streak overlays, countdown, retake & camera flip
│   ├── PoseGuide.tsx       # Interactive pose reference overlay inside the viewfinder
│   ├── Developing.tsx      # Animated Polaroid slide-out & shake interaction
│   ├── PhotoStrip.tsx      # Rendered strip with unified compositing, streak controls & export
│   ├── StickerEditor.tsx   # Canvas drag, corner resize, paste & background removal
│   └── StripCustomizer.tsx # Frame styles, background colors & font options
│
├── data/
│   └── poses.ts            # Curated pose packs for PoseGuide
│
├── lib/
│   ├── filters.ts          # 9 Moods + Vintage Cam CSS grading lookup
│   ├── vintageFilters.ts   # 6 Vintage Cam recipes, 35mm light streaks, date stamp & canvas compositor
│   └── removeStickerBg.ts  # Zero-dependency client-side canvas bg remover
│
├── public/
│   └── textures/           # Film grain & paper textures
│
├── next.config.ts          # Static export & GitHub Pages basePath configuration
├── package.json
└── README.md
```

---

## 🔐 Privacy by Design

The Internet Photobooth is strictly client-side:
- 📷 Photos are captured directly from your local MediaStream.
- 💻 Filters, stickers, and image processing run on local HTML5 Canvas.
- ☁️ No backend, no cookies, no tracking, and no external photo uploads.
- 💾 Strips are generated directly in browser memory and saved to your Downloads folder.

---

## 🤝 Contributing

Contributions, issues, and feature suggestions are always welcome! Feel free to fork the repository, make your changes, and submit a pull request.

---

## 👩‍💻 Author

**Sayantani Das**
- GitHub: [@sayantani-aiml](https://github.com/sayantani-aiml)
- Project Repository: [internet-photobooth](https://github.com/sayantani-aiml/internet-photobooth)

---

## 📄 License

This project is open-source and created for learning, experimentation, and personal creative use.
