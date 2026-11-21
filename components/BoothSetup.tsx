"use client";

import { Camera } from "lucide-react";
import { motion } from "framer-motion";

export type StripLayout =
  | "classic"
  | "grid"
  | "horizontal";

type BoothSetupProps = {
  photoCount: number;
  setPhotoCount: (count: number) => void;

  layout: StripLayout;
  setLayout: (layout: StripLayout) => void;

  onStart: () => void;
  onBack: () => void;
};

const layouts: {
  id: StripLayout;
  label: string;
  description: string;
  tapeColor: string;
}[] = [
  {
    id: "classic",
    label: "CLASSIC",
    description: "One photo below another",
    tapeColor: "tape-pink",
  },
  {
    id: "grid",
    label: "GRID",
    description: "Photos arranged in a grid",
    tapeColor: "tape-yellow",
  },
  {
    id: "horizontal",
    label: "HORIZONTAL",
    description: "Photos side by side",
    tapeColor: "tape-purple",
  },
];

export default function BoothSetup({
  photoCount,
  setPhotoCount,
  layout,
  setLayout,
  onStart,
  onBack,
}: BoothSetupProps) {
  return (
    <motion.section
      className="setup screen"
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        y: -20,
      }}
      transition={{ duration: 0.35 }}
    >
      {/* HEADER */}
      <div className="setup-header">
        <button
          type="button"
          className="back-button"
          onClick={onBack}
        >
          ← BACK
        </button>

        <div className="setup-title-group">
          <p className="eyebrow setup-eyebrow">
            ✦ THE INTERNET PHOTOBOOTH ✦
          </p>
          <h2 className="setup-heading">
            Let&apos;s Set Up ♡
          </h2>
          <p className="setup-subheading">
            pick your shots &amp; strip style
          </p>
        </div>

        {/* Doodle accent near header */}
        <div className="doodle-accent doodle-setup-header doodle-desktop-only">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path
              d="M12 2 Q12 12 2 12 Q12 12 12 22 Q12 12 22 12 Q12 12 12 2"
              fill="#F7C85C"
              opacity="0.85"
            />
          </svg>
        </div>
      </div>

      {/* PHOTO COUNT */}
      <div className="setup-section">
        <p className="section-label">
          <span>📸</span> HOW MANY PHOTOS? <span>📸</span>
        </p>

        <div className="photo-count-options">
          {[2, 3, 4, 5, 6].map((count) => (
            <button
              key={count}
              type="button"
              className={
                photoCount === count
                  ? "photo-count-option selected"
                  : "photo-count-option"
              }
              onClick={() => setPhotoCount(count)}
            >
              {count}
            </button>
          ))}
        </div>
      </div>

      {/* LAYOUT */}
      <div className="setup-section setup-layout-section">
        <div className="doodle-accent doodle-setup-layout doodle-desktop-only">
          <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true">
            <path
              d="M16 26 C16 26 4 19 4 11 C4 6 8 3 12 5 C14.5 6.2 16 9 16 9 C16 9 17.5 6.2 20 5 C24 3 28 6 28 11 C28 19 16 26 16 26 Z"
              fill="none"
              stroke="#E274AC"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.75"
            />
          </svg>
        </div>

        <p className="section-label">
          <span>✨</span> CHOOSE YOUR LAYOUT <span>✨</span>
        </p>

        <div className="layout-preview-grid">
          {layouts.map((item) => {
            const selected = layout === item.id;

            return (
              <button
                key={item.id}
                type="button"
                className={
                  selected
                    ? "layout-preview selected"
                    : "layout-preview"
                }
                onClick={() => setLayout(item.id)}
              >
                {/* Washi Tape */}
                <div className={`card-washi-tape ${item.tapeColor}`} />

                {/* DEMO */}
                <div className={`layout-demo layout-demo-${item.id}`}>
                  {Array.from({
                    length: photoCount,
                  }).map((_, index) => (
                    <span
                      key={index}
                      className="demo-photo"
                    >
                      <span>📷</span>
                    </span>
                  ))}
                </div>

                <strong>{item.label}</strong>
                <small>{item.description}</small>
              </button>
            );
          })}
        </div>
      </div>

      {/* START */}
      <div className="setup-cta-wrapper">
        <div className="doodle-accent doodle-setup-cta doodle-desktop-only">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path
              d="M12 2 Q12 12 2 12 Q12 12 12 22 Q12 12 22 12 Q12 12 12 2"
              fill="#6275C0"
              opacity="0.7"
            />
          </svg>
        </div>

        <button
          type="button"
          className="primary-button setup-start"
          onClick={onStart}
        >
          START CAMERA &nbsp;
          <Camera size={19} />
        </button>

        <p className="tiny-note">
          You can customize your strip after taking your photos ♡
        </p>
      </div>
    </motion.section>
  );
}