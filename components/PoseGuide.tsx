"use client";

import { useState } from "react";
import { Camera, Heart, Shuffle, Smile, Sparkles, Star, X } from "lucide-react";
import { POSE_PACKS, type Pose, type PosePackId } from "../data/poses";

const BASE_PATH = "/internet-photobooth";

function resolvePoseImageSrc(imagePath: string) {
  if (imagePath.startsWith("http") || imagePath.startsWith(BASE_PATH)) {
    return imagePath;
  }
  return `${BASE_PATH}${imagePath.startsWith("/") ? "" : "/"}${imagePath}`;
}

const FALLBACK_ICONS = [Sparkles, Heart, Star, Smile, Camera];

export type PoseGuideProps = {
  poses: Pose[];
  photoCount: number;
  currentShotIndex: number;
  selectedPackId: PosePackId;
  onSelectPack: (packId: PosePackId) => void;
  onShuffle: () => void;
  showPoses: boolean;
  onToggleShowPoses: () => void;
};

export function PoseGuide({
  poses,
  photoCount,
  currentShotIndex,
  selectedPackId,
  onSelectPack,
  onShuffle,
  showPoses,
  onToggleShowPoses,
}: PoseGuideProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const totalShots = Math.max(1, photoCount);
  const clampedIndex = Math.min(Math.max(0, currentShotIndex), totalShots - 1);
  const currentShot = clampedIndex + 1;
  const currentPose = poses[clampedIndex] ?? poses[0];

  const currentPackIndex = Math.max(
    0,
    POSE_PACKS.findIndex((pack) => pack.id === selectedPackId)
  );
  const currentPack = POSE_PACKS[currentPackIndex] ?? POSE_PACKS[0];

  const handleCyclePack = () => {
    const nextPack = POSE_PACKS[(currentPackIndex + 1) % POSE_PACKS.length];
    onSelectPack(nextPack.id);
  };

  if (!showPoses) {
    return (
      <button
        type="button"
        className="pose-floating-show-pill"
        onClick={onToggleShowPoses}
        title="Show pose guide"
        aria-label="Show pose guide"
      >
        <span>✨ Poses</span>
      </button>
    );
  }

  if (!currentPose) {
    return null;
  }

  const FallbackIcon = FALLBACK_ICONS[clampedIndex % FALLBACK_ICONS.length];
  const isImageFailed = Boolean(failedImages[currentPose.id]);

  return (
    <div
      className="pose-floating-card"
      role="region"
      aria-label="Pose guide"
      aria-live="polite"
    >
      {/* Top Image Area */}
      <div className="pose-floating-media">
        {isImageFailed ? (
          <div className="pose-floating-fallback" aria-hidden="true">
            <FallbackIcon size={28} strokeWidth={2} />
          </div>
        ) : (
          <img
            src={resolvePoseImageSrc(currentPose.image)}
            alt={currentPose.label}
            className="pose-floating-img"
            onError={() =>
              setFailedImages((prev) =>
                prev[currentPose.id] ? prev : { ...prev, [currentPose.id]: true }
              )
            }
          />
        )}

        {/* Floating Corner Controls */}
        <button
          type="button"
          className="pose-floating-ctrl pose-floating-ctrl-left"
          onClick={onShuffle}
          title="Shuffle pose"
          aria-label="Shuffle pose"
        >
          <Shuffle size={12} strokeWidth={2.2} />
        </button>

        <button
          type="button"
          className="pose-floating-ctrl pose-floating-ctrl-right"
          onClick={onToggleShowPoses}
          title="Hide pose guide"
          aria-label="Hide pose guide"
        >
          <X size={12} strokeWidth={2.4} />
        </button>
      </div>

      {/* Bottom Text Area */}
      <div className="pose-floating-body">
        <span className="pose-floating-counter">
          Pose {currentShot} of {totalShots}
        </span>
        <strong className="pose-floating-title">{currentPose.label}</strong>
        <p className="pose-floating-tip">{currentPose.tip}</p>

        <button
          type="button"
          className="pose-floating-pack-pill"
          onClick={handleCyclePack}
          title="Switch pose pack"
          aria-label={`Pose pack: ${currentPack.name}. Click to switch pack`}
        >
          <span>
            {currentPack.badge} {currentPack.name}
          </span>
          <span className="pose-floating-pack-arrow" aria-hidden="true">
            ↻
          </span>
        </button>
      </div>
    </div>
  );
}
