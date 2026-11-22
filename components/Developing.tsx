"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

type DevelopingProps = {
  progress: number;
};

type Sparkle = {
  id: number;
  char: string;
  x: number;
  y: number;
  color: string;
};

const SPARKLE_CHARS = ["✦", "♡", "⋆", "✨", "✿", "✧"];
const SPARKLE_COLORS = ["#FF85A1", "#FAD02C", "#A0C4FF", "#BDB2FF", "#FFCAD4"];

export default function Developing({ progress }: DevelopingProps) {
  const [shakeBonus, setShakeBonus] = useState(0);
  const [isShaking, setIsShaking] = useState(false);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const shakeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const cleanupTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Clean up any pending timeouts on unmount
  useEffect(() => {
    return () => {
      if (shakeTimeoutRef.current) {
        clearTimeout(shakeTimeoutRef.current);
      }
      if (cleanupTimeoutRef.current) {
        clearTimeout(cleanupTimeoutRef.current);
      }
    };
  }, []);

  // Effective visual progress (0-100)
  const effectiveProgress = Math.min(100, Math.round(progress + shakeBonus));
  const p = effectiveProgress / 100;

  // Emerging slide distance: starts tucked at -112px, slides down smoothly to 0px
  const slideY = -112 * (1 - p);

  // Chemical develop filter grading: dark/hazy/blur -> clear/warm pastel glow
  const brightness = 0.35 + 0.70 * p;
  const contrast = 0.70 + 0.30 * p;
  const saturate = 0.25 + 0.90 * p;
  const blurVal = (1 - p) * 4.5;
  const sepiaVal = (1 - p) * 0.35;
  const hazeOpacity = Math.max(0, 0.85 - p * 0.9);

  const developFilter = `brightness(${brightness.toFixed(2)}) contrast(${contrast.toFixed(2)}) saturate(${saturate.toFixed(2)}) blur(${blurVal.toFixed(1)}px) sepia(${sepiaVal.toFixed(2)})`;

  // Rotating cozy captions synced to progress
  const getCaption = (val: number) => {
    if (val < 26) return "warming up the film...";
    if (val < 56) return "mixing pastel tones ✨";
    if (val < 86) return "sprinkling scrapbook magic ♡";
    return "almost ready!";
  };

  // Interactive Shake to Develop handler
  const handleShake = () => {
    // 1. Trigger shake animation
    setIsShaking(true);
    if (shakeTimeoutRef.current) {
      clearTimeout(shakeTimeoutRef.current);
    }
    shakeTimeoutRef.current = setTimeout(() => {
      setIsShaking(false);
    }, 550);

    // 2. Playful nudge to visual progress (+4% per shake, max +15%)
    setShakeBonus((prev) => Math.min(15, prev + 4));

    // 3. Spawn burst of 5 floating sparkles/hearts
    const newSparkles: Sparkle[] = Array.from({ length: 5 }, (_, i) => ({
      id: Date.now() + i + Math.random(),
      char: SPARKLE_CHARS[Math.floor(Math.random() * SPARKLE_CHARS.length)],
      x: (Math.random() - 0.5) * 110,
      y: -15 - Math.random() * 45,
      color: SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
    }));

    setSparkles((prev) => [...prev.slice(-10), ...newSparkles]);

    // Clean up sparkles after animation
    if (cleanupTimeoutRef.current) {
      clearTimeout(cleanupTimeoutRef.current);
    }
    cleanupTimeoutRef.current = setTimeout(() => {
      setSparkles((prev) =>
        prev.filter((s) => !newSparkles.some((ns) => ns.id === s.id))
      );
    }, 800);
  };

  return (
    <motion.section
      key="developing"
      className="developing screen"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.35 }}
    >
      <div className="developing-card">
        {/* Dual pastel washi tapes on top corners */}
        <div className="card-washi-tape tape-pink tape-corner-left" />
        <div className="card-washi-tape tape-yellow tape-corner-right" />

        {/* Floating Scrapbook Doodles around card (desktop only) */}
        <svg
          className="develop-doodle doodle-top-left doodle-desktop-only"
          viewBox="0 0 32 32"
          width="28"
          height="28"
          aria-hidden="true"
        >
          <path
            d="M16 2 C16 9, 23 16, 30 16 C23 16, 16 23, 16 30 C16 23, 9 16, 2 16 C9 16, 16 9, 16 2 Z"
            fill="#FAD02C"
          />
        </svg>

        <svg
          className="develop-doodle doodle-top-right doodle-desktop-only"
          viewBox="0 0 32 32"
          width="26"
          height="26"
          aria-hidden="true"
        >
          <path
            d="M16 28 C16 28, 4 20, 4 11 C4 6, 8 3, 12.5 3 C14.5 3, 15.5 4, 16 5 C16.5 4, 17.5 3, 19.5 3 C24 3, 28 6, 28 11 C28 20, 16 28, 16 28 Z"
            fill="#FF85A1"
          />
        </svg>

        <svg
          className="develop-doodle doodle-bottom-left doodle-desktop-only"
          viewBox="0 0 32 32"
          width="24"
          height="24"
          aria-hidden="true"
        >
          <path
            d="M16 3 L19.5 12 L29 12 L21.5 17.5 L24.5 27 L16 21 L7.5 27 L10.5 17.5 L3 12 L12.5 12 Z"
            fill="#A0C4FF"
          />
        </svg>

        <svg
          className="develop-doodle doodle-bottom-right doodle-desktop-only"
          viewBox="0 0 32 32"
          width="22"
          height="22"
          aria-hidden="true"
        >
          <circle cx="16" cy="16" r="4.5" fill="#BDB2FF" />
          <circle cx="7" cy="7" r="2.5" fill="#FFCAD4" />
          <circle cx="25" cy="25" r="3" fill="#FFD6A5" />
        </svg>

        {/* Lab Icon Badge */}
        <div className="develop-icon-wrap">
          <Sparkles size={26} className="develop-icon" />
        </div>

        {/* Eyebrow & Rotating Handwritten Headings */}
        <span className="develop-eyebrow">✦ 35MM • MEMORY LAB ✦</span>
        <h2 className="develop-heading">{getCaption(effectiveProgress)}</h2>
        <p className="develop-subheading">
          giving your photos that vintage film glow ✨
        </p>

        {/* Progress Bar Container */}
        <div className="develop-bar-container">
          <div className="develop-bar">
            <motion.span
              style={{
                width: `${effectiveProgress}%`,
              }}
              transition={{ ease: "easeOut" }}
            />
          </div>
          <span className="percent">{effectiveProgress}%</span>
        </div>

        {/* MAGICAL POLAROID DEVELOPING RIG */}
        <div className="polaroid-develop-rig">
          {/* Printer Chassis with status indicator and slot opening */}
          <div className="printer-chassis">
            <div className="printer-chassis-top">
              <div className="printer-led-group">
                <span className="printer-led-dot" />
                <span className="printer-led-text">DEVELOPING</span>
              </div>
              <span className="printer-brand">✦ INSTA-35 LAB ✦</span>
              <span className="printer-heart">♡</span>
            </div>
            <div className="printer-slot-opening">
              <div className="printer-slot-dark" />
            </div>
          </div>

          {/* Slide Window with Emerging Polaroid */}
          <div className="polaroid-slide-window">
            <div
              className={`emerging-polaroid ${isShaking ? "polaroid-shaking" : ""}`}
              style={{
                transform: `translateY(${slideY}px)`,
              }}
              onClick={handleShake}
              role="button"
              tabIndex={0}
              title="Click or tap to shake and develop faster!"
            >
              {/* Cute mini washi tape accent on Polaroid top */}
              <div className="polaroid-mini-tape" />

              {/* Developing Film Surface with chemical grade filter */}
              <div
                className="polaroid-photo-frame"
                style={{
                  filter: developFilter,
                }}
              >
                <div className="polaroid-photo-surface">
                  <div className="mini-photo-art">
                    <span className="mini-photo-sun">✦</span>
                    <div className="mini-photo-hills" />
                    <div className="mini-photo-sparkles">
                      <span>✧</span>
                      <span>⋆</span>
                      <span>✦</span>
                    </div>
                  </div>
                  {/* Dissolving chemical film haze */}
                  <div
                    className="polaroid-film-haze"
                    style={{
                      opacity: hazeOpacity,
                    }}
                  />
                </div>
              </div>

              {/* Polaroid bottom chin */}
              <div className="polaroid-chin">
                <span className="chin-caption">sweet memories ♡</span>
                <span className="chin-date">35mm lab</span>
              </div>
            </div>

            {/* Sparkle burst particles on shake */}
            <AnimatePresence>
              {sparkles.map((sp) => (
                <motion.span
                  key={sp.id}
                  className="shake-sparkle-particle"
                  initial={{ opacity: 1, scale: 0.6, x: 0, y: 0 }}
                  animate={{
                    opacity: 0,
                    scale: 1.4,
                    x: sp.x,
                    y: sp.y,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.75, ease: "easeOut" }}
                  style={{ color: sp.color }}
                >
                  {sp.char}
                </motion.span>
              ))}
            </AnimatePresence>
          </div>

          {/* Shake to Develop Pill Button */}
          <div className="shake-interaction-area">
            <button
              type="button"
              className={`shake-pill-button ${isShaking ? "active" : ""}`}
              onClick={handleShake}
              aria-label="Shake Polaroid to develop faster"
            >
              <Sparkles size={12} className="shake-pill-icon" />
              <span>
                {isShaking ? "✨ Shaking magic..." : "✨ Tap or shake to develop"}
              </span>
            </button>
          </div>
        </div>

        {/* Postage Stamp Badge in bottom corner */}
        <div className="film-stamp-badge" title="Authentic 35mm Scrapbook Lab">
          <span className="stamp-num">FILM NO. 01</span>
          <span className="stamp-heart">♡</span>
        </div>
      </div>
    </motion.section>
  );
}
