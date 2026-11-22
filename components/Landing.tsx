"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Scissors,
  Palette,
  Download,
  ShieldCheck,
  Smile,
} from "lucide-react";

type LandingProps = {
  onEnter?: () => void;
  onStart?: () => void;
};

export default function Landing({ onEnter, onStart }: LandingProps) {
  const handleOpen = onStart || onEnter || (() => {});

  const features = [
    {
      icon: <Sparkles className="feat-icon-svg" size={22} />,
      tapeColor: "tape-pink",
      title: "4 Vintage Filters",
      desc: "Classic B&W, warm 90s Cherry, moody Vintage sepia, and dreamy ethereal glow with live camera previews.",
      badge: "Live preview",
    },
    {
      icon: <Smile className="feat-icon-svg" size={22} />,
      tapeColor: "tape-yellow",
      title: "16+ Aesthetic Stickers",
      desc: "Curated coquette bows, cherries, butterflies, daisies, stars, clouds, and vintage photobooth doodles.",
      badge: "Drag & resize",
    },
    {
      icon: <Scissors className="feat-icon-svg" size={22} />,
      tapeColor: "tape-green",
      title: "Copy-Paste Cutouts",
      desc: "Press Ctrl+V to paste any PNG from your clipboard. Automatic background removal makes it a clean sticker instantly!",
      badge: "Ctrl+V paste",
    },
    {
      icon: <Palette className="feat-icon-svg" size={22} />,
      tapeColor: "tape-purple",
      title: "Custom Paper & Fonts",
      desc: "Choose from Cream, Midnight, Blush, Lavender & Film themes, custom hex colors, and typewriter or handwritten scripts.",
      badge: "5 themes",
    },
    {
      icon: <Download className="feat-icon-svg" size={22} />,
      tapeColor: "tape-blue",
      title: "Instant Strip Download",
      desc: "Download crisp, high-resolution 2x photo strips directly to your phone or computer, ready to print or share.",
      badge: "High-res JPEG",
    },
    {
      icon: <ShieldCheck className="feat-icon-svg" size={22} />,
      tapeColor: "tape-blush",
      title: "100% Private & Free",
      desc: "No sign-up, no subscriptions, and zero tracking. Your camera stream and photos never leave your browser.",
      badge: "No login needed",
    },
  ];

  const steps = [
    {
      number: "01",
      tapeColor: "tape-pink",
      title: "Pick Your Vibe",
      desc: "Choose between 2, 3, 4, or 6 photos, and pick classic vertical strip or modern grid layout.",
      tag: "📸 2 to 6 shots",
    },
    {
      number: "02",
      tapeColor: "tape-yellow",
      title: "Strike a Pose",
      desc: "Watch the 3-second countdown with live vintage filters. Test angles, flip, zoom, and snap!",
      tag: "✨ 3... 2... 1... cheese!",
    },
    {
      number: "03",
      tapeColor: "tape-green",
      title: "Decorate Your Strip",
      desc: "Drag, drop, and resize cute stickers. Paste custom transparent PNG cutouts with automatic background removal.",
      tag: "🎀 make it yours",
    },
    {
      number: "04",
      tapeColor: "tape-purple",
      title: "Save Forever",
      desc: "Name your memory, add an optional date stamp, and download your finished keepsake strip in one click.",
      tag: "♡ a tiny keepsake",
    },
  ];

  return (
    <motion.section
      className="landing screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.02,
      }}
      transition={{ duration: 0.3 }}
    >
      {/* ================= NAVBAR ================= */}
      <nav className="site-navbar">
        <div className="site-logo">
          <span>internet</span>
          <strong>PHOTOBOOTH ♡</strong>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#guide">Guide</a>
          <a href="#about">About</a>
        </div>

        <button
          type="button"
          className="nav-booth-button"
          onClick={handleOpen}
        >
          📷 <span>Open Booth</span>
        </button>
      </nav>

      {/* ================= MAIN CONTENT ================= */}
      <main className="landing-main" id="home">
        {/* ================= HERO SECTION ================= */}
        <section className="hero-section">
          <div className="hero-copy">
            <div className="hero-doodle doodle-rays doodle-desktop-only">
              <svg viewBox="0 0 80 70" aria-hidden="true">
                <path
                  d="M18 48 L10 18 L24 25 L31 8 L39 27 L54 18 L49 51"
                  fill="none"
                  stroke="#6275C0"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="hero-doodle doodle-title-bow doodle-desktop-only">
              <svg viewBox="0 0 90 70" aria-hidden="true">
                <path
                  d="M45 30 C28 4 12 8 15 25 C18 40 34 38 45 30 C56 38 72 40 75 25 C78 8 62 4 45 30 M45 30 L45 58"
                  fill="none"
                  stroke="#E274AC"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <p className="hero-eyebrow">
              CAPTURE&nbsp; ✦ &nbsp;CUSTOMIZE&nbsp; ✦ &nbsp;CHERISH
            </p>

            <div className="hero-title">
              <h1 className="hero-internet">internet</h1>
              <h1 className="hero-photobooth">photobooth ♡</h1>
              <p className="hero-tagline">
                your moments, your aesthetic, always.
              </p>
              <div className="hero-underline" />
              <p className="hero-description">
                A customizable online photobooth to capture, decorate, and keep
                your favorite memories — right from your browser with zero
                sign-ups.
              </p>

              <div className="hero-button-row">
                <button
                  type="button"
                  className="hero-open-button"
                  onClick={handleOpen}
                >
                  📷 &nbsp; Open Booth &nbsp; →
                </button>
                <div className="doodle-swirl doodle-desktop-only">
                  <svg viewBox="0 0 60 40" width="46" height="30" aria-hidden="true">
                    <path
                      d="M6 30 C18 6 38 8 46 22 M46 22 L38 20 M46 22 L46 14"
                      fill="none"
                      stroke="#E274AC"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="swirl-note">start here!</span>
                </div>
              </div>
            </div>
          </div>

          {/* ================= PHOTOBOOTH SCENE (FIXED CONTAINER) ================= */}
          <div className="photobooth-scene-container">
            <motion.div
              className="photobooth-scene"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              {/* Doodles */}
              <motion.div
                className="scene-doodle scene-heart"
                animate={{ y: [0, -5, 0], rotate: [0, 4, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              >
                ♡
              </motion.div>

              <motion.div
                className="scene-doodle scene-plane"
                animate={{ y: [0, -4, 0], x: [0, 3, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
              >
                ✈
              </motion.div>

              <motion.div
                className="scene-doodle scene-sparkles"
                animate={{ scale: [1, 1.08, 1], rotate: [0, 3, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                ✦
                <br />
                ✦
              </motion.div>

              {/* Shadow */}
              <div className="camera-shadow" />

              {/* Film strip */}
              <motion.div
                className="film-strip"
                animate={{ y: [0, -6, 0], rotate: [12, 13.5, 12] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="film-frame frame-one" />
                <div className="film-frame frame-two" />
                <div className="film-frame frame-three" />

                <div className="film-holes top">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>

                <div className="film-holes bottom">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </motion.div>

              {/* Camera */}
              <motion.img
                src="/internet-photobooth/textures/Camera.png"
                alt="Pink camera"
                className="hero-camera"
                animate={{ y: [0, -8, 0], rotate: [0, -0.6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Right sticky note */}
              <motion.div
                className="sticky-note sticky-note-right"
                animate={{ y: [0, -4, 0], rotate: [-5, -3.5, -5] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
              >
                <div className="sticky-tape" />
                <p>
                  same
                  <br />
                  people
                  <br />
                  new
                  <br />
                  memories ♡
                </p>
              </motion.div>

              {/* Left handwritten note */}
              <motion.div
                className="sticky-note-left"
                animate={{ y: [0, -5, 0], rotate: [8, 6.5, 8] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              >
                collect
                <br />
                moments
                <br />
                not things
                <br />
                ♡
              </motion.div>

              {/* Bottom sticky note */}
              <motion.div
                className="sticky-note sticky-note-bottom"
                animate={{ y: [0, -4, 0], rotate: [4, 5.5, 4] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              >
                <div className="sticky-tape" />
                <p>
                  more than
                  <br />
                  just photos ♡
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ================= FEATURES SECTION ================= */}
        <section className="scrapbook-section" id="features">
          <div className="doodle-accent doodle-star-features doodle-desktop-only">
            <svg viewBox="0 0 30 30" width="26" height="26" aria-hidden="true">
              <path
                d="M15 2 Q15 15 2 15 Q15 15 15 28 Q15 15 28 15 Q15 15 15 2"
                fill="#F7C85C"
                opacity="0.8"
              />
            </svg>
          </div>

          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-eyebrow">✦ SCRAPBOOK HIGHLIGHTS ✦</span>
            <h2 className="section-title">Everything to Craft Cute Memories</h2>
            <p className="section-subtitle">
              Designed with vintage warmth, playful scrapbook details, and zero fluff.
            </p>
          </motion.div>

          <div className="features-grid">
            {features.map((feat, index) => (
              <motion.div
                key={feat.title}
                className="scrapbook-card feature-card"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
              >
                <div className={`card-washi-tape ${feat.tapeColor}`} />
                <div className="feature-card-header">
                  <div className="card-icon-badge">{feat.icon}</div>
                  <span className="card-mini-pill">{feat.badge}</span>
                </div>
                <h3 className="card-heading">{feat.title}</h3>
                <p className="card-text">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ================= GUIDE / HOW IT WORKS ================= */}
        <section className="scrapbook-section" id="guide">
          <div className="doodle-accent doodle-sparkle-guide doodle-desktop-only">
            <svg viewBox="0 0 40 40" width="30" height="30" aria-hidden="true">
              <path
                d="M20 4 Q20 20 4 20 Q20 20 20 36 Q20 20 36 20 Q20 20 20 4"
                fill="#6275C0"
                opacity="0.65"
              />
              <circle cx="32" cy="10" r="3" fill="#E274AC" opacity="0.75" />
            </svg>
          </div>

          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-eyebrow">✦ HOW IT WORKS ✦</span>
            <h2 className="section-title">Your 4-Step Photobooth Guide</h2>
            <p className="section-subtitle">
              From first click to keepsake photo strip in under two minutes.
            </p>
          </motion.div>

          <div className="guide-steps-grid">
            {steps.map((step, idx) => (
              <motion.div
                key={step.number}
                className="scrapbook-card guide-step-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6, rotate: idx % 2 === 0 ? -1 : 1, transition: { duration: 0.2 } }}
              >
                <div className={`card-washi-tape ${step.tapeColor}`} />
                <div className="step-badge">{step.number}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
                <div className="step-tag">{step.tag}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ================= COZY ABOUT SECTION ================= */}
        <section className="scrapbook-section" id="about">
          <motion.div
            className="about-diary-container"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className="diary-card">
              {/* Dual Washi Tapes */}
              <div className="card-washi-tape tape-pink tape-corner-left" />
              <div className="card-washi-tape tape-yellow tape-corner-right" />

              {/* Dainty corner heart doodle */}
              <div className="doodle-accent doodle-heart-about doodle-desktop-only">
                <svg viewBox="0 0 32 32" width="24" height="24" aria-hidden="true">
                  <path
                    d="M16 26 C16 26 4 19 4 11 C4 6 8 3 12 5 C14.5 6.2 16 9 16 9 C16 9 17.5 6.2 20 5 C24 3 28 6 28 11 C28 19 16 26 16 26 Z"
                    fill="none"
                    stroke="#E274AC"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.85"
                  />
                </svg>
              </div>

              <div className="diary-header">
                <span className="diary-eyebrow">OUR STORY ✦</span>
                <h2 className="diary-heading">A little note from us ♡</h2>
              </div>

              <div className="diary-body">
                <p>
                  Remember squeezing into cramped mall photobooths with friends,
                  making goofy faces, and holding the warm photo strip as it
                  printed?
                </p>
                <p>
                  We built <strong>The Internet Photobooth</strong> as a quiet love
                  letter to tangible nostalgia in an overwhelming digital world. No
                  algorithmic feeds, no sign-ups, and no subscriptions—just a cozy,
                  private corner of the internet where you can capture a sweet
                  moment, decorate it like a treasured scrapbook diary, and keep
                  it forever.
                </p>
                <p>
                  Whether it&apos;s a late-night study call, a solo goofy grin, or
                  memories with your favorite people—your moments belong to you.
                </p>
              </div>

              <div className="diary-footer">
                <p className="diary-signoff">
                  with love from the internet ♡
                </p>
                <span className="diary-stamp">EST. 2026 ✦ PHOTOBOOTH</span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ================= THANK YOU & FINAL CTA ================= */}
        <section className="scrapbook-section thank-you-section">
          <motion.div
            className="thank-you-card"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="card-washi-tape tape-pink" />
            <div className="doodle-accent doodle-star-features doodle-desktop-only">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path
                  d="M12 2 Q12 12 2 12 Q12 12 12 22 Q12 12 22 12 Q12 12 12 2"
                  fill="#E274AC"
                  opacity="0.65"
                />
              </svg>
            </div>

            <span className="thank-you-eyebrow">✦ THANK YOU FOR STOPPING BY ✦</span>
            <h2 className="thank-you-title">Ready to Make a Tiny Memory?</h2>
            <p className="thank-you-subtitle">
              Turn right now into a keepsake strip. It only takes a couple of clicks!
            </p>

            <button
              type="button"
              className="thank-you-button"
              onClick={handleOpen}
            >
              📷 &nbsp; Open Photobooth &nbsp; →
            </button>

            <div className="thank-you-pills">
              <span>✦ 100% Free</span>
              <span>✦ No Sign-Up</span>
              <span>✦ Camera Stays in Browser</span>
              <span>✦ High-Res Download</span>
            </div>
          </motion.div>
        </section>
      </main>

      {/* ================= CUTE SCRAPBOOK FOOTER ================= */}
      <footer className="landing-footer">
        <div className="footer-scrapbook-card">
          {/* Dual mini washi tapes on top corners */}
          <div className="card-washi-tape tape-yellow tape-corner-left" />
          <div className="card-washi-tape tape-pink tape-corner-right" />

          <div className="footer-columns">
            {/* Left: Brand & Cozy Tagline */}
            <div className="footer-col footer-col-brand">
              <div className="footer-brand-title">
                <span className="brand-sub">internet</span>
                <strong className="brand-main">PHOTOBOOTH ♡</strong>
              </div>
              <p className="footer-tagline">
                Your tiny pocket camera on the web — snap, scrap, &amp; save everyday memories.
              </p>
            </div>

            {/* Center: Quick Navigation */}
            <div className="footer-col footer-col-nav">
              <span className="footer-heading">✦ EXPLORE ✦</span>
              <div className="footer-nav-links">
                <a href="#home" className="footer-pill-link">
                  Home
                </a>
                <a href="#features" className="footer-pill-link">
                  Features
                </a>
                <a href="#guide" className="footer-pill-link">
                  Guide
                </a>
                <a href="#about" className="footer-pill-link">
                  About
                </a>
                <button
                  type="button"
                  className="footer-pill-link footer-open-pill"
                  onClick={handleOpen}
                >
                  📷 Open Booth
                </button>
              </div>
            </div>

            {/* Right: Postage Stamp & Back to Top */}
            <div className="footer-col footer-col-extra">
              <div className="footer-postage-stamp">
                <span className="stamp-icon" aria-hidden="true">📸 ♡</span>
                <span className="stamp-text">100% PRIVATE • BROWSER ONLY</span>
              </div>

              <a
                href="#home"
                className="footer-back-to-top"
                onClick={(e) => {
                  e.preventDefault();
                  const homeEl = document.getElementById("home");
                  if (homeEl) {
                    homeEl.scrollIntoView({ behavior: "smooth" });
                  } else {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
              >
                Back to top ↑
              </a>
            </div>
          </div>

          {/* Bottom Sign-off Bar */}
          <div className="footer-signoff-bar">
            <p className="footer-signoff-text">
              ♡ made with love on the internet ♡ • Internet Photobooth V2 • 2026 ✦
            </p>
          </div>
        </div>
      </footer>
    </motion.section>
  );
}
