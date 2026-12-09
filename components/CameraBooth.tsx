"use client";

import {
  type CSSProperties,
  Dispatch,
  RefObject,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";

import { motion } from "framer-motion";

import {
  Camera,
  Check,
  Volume2,
  VolumeX,
  RotateCcw,
  Grid3X3,
  Minus,
  Plus,
} from "lucide-react";

import { getFilterStyle, type Filter } from "../lib/filters";
import {
  LIGHT_STREAK_OPTIONS,
  type LightStreakPosition,
  VINTAGE_FILTER_LIST,
  VINTAGE_PRESETS,
  formatRetroDateStamp,
  getLightStreakLayersCss,
  isVintageFilter,
  resolveLightStreakPosition,
} from "../lib/vintageFilters";
import { POSE_PACKS, type Pose, type PosePackId } from "../data/poses";
import { PoseGuide } from "./PoseGuide";

type FilterOption = {
  id: Filter;
  label: string;
  className: string;
};

type CameraBoothProps = {
  videoRef: RefObject<HTMLVideoElement | null>;

  photoCount: number;
  countdown: number | null;
  flash: boolean;
  prompt: string;
  error: string;

  sound: boolean;
  setSound: Dispatch<SetStateAction<boolean>>;

  filteredClass: string;
  photosTaken: number;
  photos: string[];

  onSnap: () => void;

  filter: Filter;
  filters: FilterOption[];
  setFilter: (filter: Filter) => void;

  dateStampEnabled: boolean;
  setDateStampEnabled: Dispatch<SetStateAction<boolean>>;
  lightStreakPosition: LightStreakPosition;
  onSelectLightStreak: (pos: LightStreakPosition) => void;
  lightStreakIntensity: number;
  setLightStreakIntensity: Dispatch<SetStateAction<number>>;
  autoStreakIndex: number;

  onBack?: () => void;
};

/* =========================================================
   LIVE FILTER THUMBNAIL
   ========================================================= */

function LiveFilterPreview({
  sourceVideoRef,
  filterClass,
  videoReady,
}: {
  sourceVideoRef: RefObject<HTMLVideoElement | null>;
  filterClass: string;
  videoReady?: boolean;
}) {
  const previewRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const source = sourceVideoRef.current;
    const preview = previewRef.current;

    if (!source || !preview) {
      return;
    }

    const attachStream = async () => {
      const stream = source.srcObject;

      if (!(stream instanceof MediaStream)) {
        return;
      }

      if (preview.srcObject !== stream) {
        preview.srcObject = stream;
      }

      try {
        await preview.play();
      } catch {
        // Browser may block autoplay until camera is active.
      }
    };

    void attachStream();

    source.addEventListener("loadedmetadata", attachStream);
    source.addEventListener("play", attachStream);

    return () => {
      source.removeEventListener("loadedmetadata", attachStream);
      source.removeEventListener("play", attachStream);
      preview.pause();
      preview.srcObject = null;
    };
  }, [sourceVideoRef, videoReady]);

  return (
    <span className={`camera-filter-preview ${filterClass}`}>
      <video
        ref={previewRef}
        className={`camera-filter-video ${filterClass}`}
        playsInline
        muted
      />

      <span className={`camera-filter-overlay ${filterClass}`} />

      <span className="filter-preview-shine" />

      <span className="filter-preview-spark">✦</span>
    </span>
  );
}

export default function CameraBooth({
  videoRef,
  photoCount,
  countdown,
  flash,
  prompt,
  error,
  sound,
  setSound,
  filteredClass,
  photosTaken,
  photos,
  onSnap,
  filter,
  filters,
  setFilter,
  dateStampEnabled,
  setDateStampEnabled,
  lightStreakPosition,
  onSelectLightStreak,
  lightStreakIntensity,
  setLightStreakIntensity,
  autoStreakIndex,
  onBack,
}: CameraBoothProps) {
  const [zoom, setZoom] = useState(1);
  const [flipped, setFlipped] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const bloomVideoRef = useRef<HTMLVideoElement | null>(null);

  const [filterTab, setFilterTab] = useState<"moods" | "vintage">(() =>
    isVintageFilter(filter) ? "vintage" : "moods"
  );
  const userToggledDateStampRef = useRef(false);

  const handleSelectTab = (tab: "moods" | "vintage") => {
    setFilterTab(tab);
    if (tab === "vintage" && !userToggledDateStampRef.current) {
      setDateStampEnabled(true);
    }
  };

  const handleToggleDateStamp = () => {
    userToggledDateStampRef.current = true;
    setDateStampEnabled((prev) => !prev);
  };

  const activeVintagePreset = isVintageFilter(filter)
    ? VINTAGE_PRESETS[filter]
    : null;

  const hasLiveBloom = Boolean(activeVintagePreset?.highlightBloom);

  const normalOption = filters.find((f) => f.id === "normal") ?? {
    id: "normal" as Filter,
    label: "Normal",
    className: "filter-normal",
  };

  const visibleFilters: FilterOption[] =
    filterTab === "moods"
      ? filters
      : [normalOption, ...VINTAGE_FILTER_LIST];

  const liveDateText = formatRetroDateStamp();
  const resolvedLiveStreak = resolveLightStreakPosition(
    lightStreakPosition,
    autoStreakIndex
  );
  const liveStreakLayers = resolvedLiveStreak
    ? getLightStreakLayersCss(resolvedLiveStreak)
    : null;
  const streakOpacity = Math.max(0.1, Math.min(1, lightStreakIntensity / 100));

  // Pose Inspiration / Pose Reference state
  const [selectedPackId, setSelectedPackId] =
    useState<PosePackId>("classic-cute");
  const [packPoses, setPackPoses] = useState<Pose[]>(
    () => POSE_PACKS[0].poses
  );
  const [showPoses, setShowPoses] = useState(true);

  const handleSelectPack = (packId: PosePackId) => {
    setSelectedPackId(packId);
    const found = POSE_PACKS.find((p) => p.id === packId);
    if (found) {
      setPackPoses([...found.poses]);
    }
  };

  const handleShufflePoses = () => {
    const activeIndex = Math.min(
      (photos || []).length,
      Math.max(0, photoCount - 1)
    );
    setPackPoses((prev) => {
      if (prev.length <= 1) return prev;
      const previousActiveId = prev[activeIndex]?.id;
      const next = [...prev];
      for (let i = next.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [next[i], next[j]] = [next[j], next[i]];
      }
      // Guarantee the visible pose changes on shuffle
      if (next[activeIndex]?.id === previousActiveId) {
        const swapIndex = (activeIndex + 1) % next.length;
        [next[activeIndex], next[swapIndex]] = [
          next[swapIndex],
          next[activeIndex],
        ];
      }
      return next;
    });
  };

  // Re-render trigger when modifying photos array for retakes
  const [, setRenderTrigger] = useState(0);

  // Mobile detection for Front <-> Back flip
  const [isMobile, setIsMobile] = useState(false);
  const [facingMode, setFacingMode] = useState<"user" | "environment">("user");

  // Sync secondary live bloom <video> with the primary stream (zero extra decode overhead)
  useEffect(() => {
    const source = videoRef.current;
    const bloom = bloomVideoRef.current;
    if (!source || !bloom || !hasLiveBloom) {
      if (bloom) {
        bloom.pause();
        bloom.srcObject = null;
      }
      return;
    }

    const syncStream = async () => {
      const stream = source.srcObject;
      if (!(stream instanceof MediaStream)) return;
      if (bloom.srcObject !== stream) {
        bloom.srcObject = stream;
      }
      try {
        await bloom.play();
      } catch {
        // Autoplay may wait until stream is active.
      }
    };

    void syncStream();
    source.addEventListener("loadedmetadata", syncStream);
    source.addEventListener("play", syncStream);

    return () => {
      source.removeEventListener("loadedmetadata", syncStream);
      source.removeEventListener("play", syncStream);
      bloom.pause();
      bloom.srcObject = null;
    };
  }, [videoRef, videoReady, hasLiveBloom, facingMode]);

  useEffect(() => {
    const checkMobile = () => {
      const hasCoarse =
        typeof window !== "undefined" &&
        window.matchMedia("(pointer: coarse)").matches;
      const isMobileUA =
        typeof navigator !== "undefined" &&
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
          navigator.userAgent
        );
      setIsMobile(Boolean(hasCoarse || isMobileUA));
    };

    checkMobile();
  }, []);

  /*
   * Mirroring calculation:
   * Front camera ("user") is mirrored by default; toggling "flipped" unmirrors it.
   * Back camera ("environment") is unmirrored by default; toggling "flipped" mirrors it.
   */
  const isMirrored = facingMode === "user" ? !flipped : flipped;

  /*
   * If facingMode is environment (back camera), intercept canvas.getContext('2d').drawImage
   * on the hidden canvas so the captured photo is not mirrored backwards.
   */
  useEffect(() => {
    if (typeof document === "undefined") return;

    const canvas = document.querySelector<HTMLCanvasElement>(".hidden-canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const ctxAny = ctx as any;
    if (!ctxAny.__origDrawImage) {
      ctxAny.__origDrawImage = ctx.drawImage.bind(ctx);
    }

    if (facingMode === "environment") {
      ctx.drawImage = function (...args: any[]) {
        ctx.save();
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
        ctxAny.__origDrawImage.apply(ctx, args);
        ctx.restore();
      } as any;
    } else {
      ctx.drawImage = ctxAny.__origDrawImage;
    }

    return () => {
      if (ctxAny.__origDrawImage) {
        ctx.drawImage = ctxAny.__origDrawImage;
      }
    };
  }, [facingMode]);

  /*
   * Switch between front and back camera on mobile devices
   */
  const toggleFacingMode = async () => {
    const video = videoRef.current;
    if (!video || !navigator.mediaDevices?.getUserMedia) return;

    const nextMode: "user" | "environment" =
      facingMode === "user" ? "environment" : "user";

    try {
      // 1. Cleanly stop current tracks
      const currentStream = video.srcObject as MediaStream | null;
      if (currentStream && typeof currentStream.getTracks === "function") {
        currentStream.getTracks().forEach((track) => track.stop());
      }

      // 2. Request new stream with next facingMode in HD with graceful fallback
      let newStream: MediaStream;
      try {
        newStream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: nextMode },
            width: { ideal: 1920 },
            height: { ideal: 1080 },
          },
          audio: false,
        });
      } catch (hdErr) {
        console.warn("HD getUserMedia failed, falling back to basic facingMode:", hdErr);
        newStream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: nextMode },
          },
          audio: false,
        });
      }

      // 3. Attach and play
      video.srcObject = newStream;
      await video.play();
      setFacingMode(nextMode);
    } catch (err) {
      console.warn("Could not switch camera facingMode:", err);
      // Fallback: attempt to restore previous camera
      try {
        let fallbackStream: MediaStream;
        try {
          fallbackStream = await navigator.mediaDevices.getUserMedia({
            video: {
              facingMode: { ideal: facingMode },
              width: { ideal: 1920 },
              height: { ideal: 1080 },
            },
            audio: false,
          });
        } catch {
          fallbackStream = await navigator.mediaDevices.getUserMedia({
            video: {
              facingMode: { ideal: facingMode },
            },
            audio: false,
          });
        }
        video.srcObject = fallbackStream;
        await video.play();
      } catch (fallbackErr) {
        console.error("Failed to restore fallback camera:", fallbackErr);
      }
    }
  };

  /*
   * Make sure the video actually starts playing
   * after the DOM element has mounted.
   */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    setVideoReady(false);

    const handleLoaded = async () => {
      try {
        await video.play();
        setVideoReady(true);
      } catch (err) {
        console.error("Video playback failed:", err);
      }
    };

    video.addEventListener("loadedmetadata", handleLoaded);

    if (video.readyState >= 2) {
      void handleLoaded();
    }

    return () => {
      video.removeEventListener("loadedmetadata", handleLoaded);
    };
  }, [videoRef]);

  /*
   * Retake last shot:
   * Removes the most recently captured photo from the captured array,
   * decrements the counter, and lets user reshoot cleanly.
   */
  const currentPhotos = photos || [];
  const capturedCount = currentPhotos.length;
  const isCountingDown = countdown !== null;

  const handleRetake = () => {
    if (capturedCount > 0 && !isCountingDown) {
      currentPhotos.pop();
      setRenderTrigger((v) => v + 1);
    }
  };

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (typeof window !== "undefined") {
      // Return to setup stage
      window.history.back();
    }
  };

  return (
    <motion.section
      key="camera"
      className="camera-stage screen"
      initial={{
        opacity: 0,
        scale: 0.98,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      transition={{
        duration: 0.45,
      }}
    >
      {/* =====================================
          DECORATIVE BACKGROUND DOODLES
         ===================================== */}
      <div className="camera-decoration camera-star-one doodle-desktop-only">
        ✦
      </div>
      <div className="camera-decoration camera-star-two doodle-desktop-only">
        ✧
      </div>
      <div className="camera-decoration camera-heart doodle-desktop-only">
        ♡
      </div>

      {/* =====================================
          TOP BAR
         ===================================== */}
      <header className="camera-topbar">
        <div className="camera-topbar-left">
          {onBack && (
            <button
              type="button"
              className="back-button camera-back-btn"
              onClick={handleBack}
            >
              ← BACK
            </button>
          )}

          <span className="rec-indicator">
            <i />
            REC
          </span>
        </div>

        <div className="shot-counter">
          <span className="shot-num">
            {String(Math.min(capturedCount + 1, photoCount)).padStart(2, "0")}
          </span>
          <span className="shot-divider">/</span>
          <span className="shot-total">
            {String(photoCount).padStart(2, "0")}
          </span>
          <small className="shot-label">
            little moment no. {Math.min(capturedCount + 1, photoCount)} ♡
          </small>
        </div>

        <div className="camera-topbar-right">
          <button
            type="button"
            className="glass-icon-button sound-toggle-btn"
            onClick={() => setSound((current) => !current)}
            aria-label="Toggle sound"
            title={sound ? "Mute sounds" : "Enable sounds"}
          >
            {sound ? <Volume2 size={17} /> : <VolumeX size={17} />}
          </button>
        </div>
      </header>

      {/* =====================================
          MAIN CAMERA AREA
         ===================================== */}
      <div className="booth-camera-layout">
        {/* PHOTO PREVIEW RAIL */}
        <aside className="photo-preview-rail">
          <div className="preview-label">✦ memories ✦</div>

          <div className="preview-slots">
            {Array.from({ length: photoCount }, (_, index) => {
              const image = currentPhotos[index];
              const isCurrent = index === capturedCount;

              return (
                <motion.div
                  key={index}
                  className={`preview-slot ${
                    isCurrent ? "preview-current" : ""
                  } ${image ? "preview-filled" : ""}`}
                  animate={
                    isCurrent
                      ? {
                          scale: [1, 1.04, 1],
                        }
                      : {}
                  }
                  transition={{
                    duration: 1.8,
                    repeat: isCurrent ? Infinity : 0,
                  }}
                >
                  {image ? (
                    <img
                      src={image}
                      alt={`Captured photo ${index + 1}`}
                      style={{ filter: getFilterStyle(filter) }}
                    />
                  ) : (
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  )}

                  <small>{String(index + 1).padStart(2, "0")}</small>
                </motion.div>
              );
            })}
          </div>
        </aside>

        {/* CAMERA COLUMN */}
        <div className="camera-column">
          {/* CAMERA FRAME (Polaroid scrapbook card) */}
          <div className="camera-frame-wrapper">
            {/* Scrapbook washi tape on top of the polaroid card */}
            <div className="card-washi-tape tape-pink tape-corner-left" />
            <div className="card-washi-tape tape-yellow tape-corner-right" />

            <div className="camera-frame">
              <video
                ref={videoRef}
                className={`camera-video ${filteredClass} ${
                  isMirrored ? "camera-flipped" : ""
                }`}
                playsInline
                autoPlay
                muted
                onCanPlay={() => setVideoReady(true)}
                style={{
                  transform: `
                    scaleX(${isMirrored ? -1 : 1})
                    scale(${zoom})
                  `,
                }}
              />

              {/* Shared-stream live optical bloom layer (4S & Konica) */}
              {activeVintagePreset?.highlightBloom && (
                <video
                  ref={bloomVideoRef}
                  className="camera-video camera-bloom-video"
                  playsInline
                  autoPlay
                  muted
                  aria-hidden="true"
                  style={{
                    transform: `
                      scaleX(${isMirrored ? -1 : 1})
                      scale(${zoom})
                    `,
                    filter: activeVintagePreset.highlightBloom.cssFilter,
                    opacity: activeVintagePreset.highlightBloom.opacity,
                  }}
                />
              )}

              {/* Filter */}
              <div className={`view-filter ${filteredClass}`} />

              {/* Vintage Cam Live Viewfinder Overlays (60fps, pointer-events-none, unmirrored) */}
              {activeVintagePreset && (
                <>
                  {activeVintagePreset.shadowLifts.map((liftColor, idx) => (
                    <div
                      key={`lift-${idx}`}
                      className="vintage-live-overlay"
                      aria-hidden="true"
                      style={{
                        background: liftColor,
                        mixBlendMode: "lighten",
                      }}
                    />
                  ))}

                  {activeVintagePreset.washes.map((wash, idx) => (
                    <div
                      key={`wash-${idx}`}
                      className="vintage-live-overlay"
                      aria-hidden="true"
                      style={{
                        background: wash.color,
                        mixBlendMode:
                          wash.blendMode as CSSProperties["mixBlendMode"],
                      }}
                    />
                  ))}

                  {activeVintagePreset.flashHotspotCss && (
                    <div
                      className="vintage-live-overlay vintage-live-leak"
                      aria-hidden="true"
                      style={{
                        background: activeVintagePreset.flashHotspotCss,
                        mixBlendMode: "screen",
                      }}
                    />
                  )}

                  {activeVintagePreset.liveVignetteCss && (
                    <div
                      className="vintage-live-overlay"
                      aria-hidden="true"
                      style={{
                        background: activeVintagePreset.liveVignetteCss,
                        mixBlendMode: "multiply",
                      }}
                    />
                  )}

                  {activeVintagePreset.grainOpacity > 0 && (
                    <div
                      className="vintage-live-overlay vintage-live-grain"
                      aria-hidden="true"
                      style={{
                        opacity: activeVintagePreset.grainOpacity,
                      }}
                    />
                  )}

                  {activeVintagePreset.dustOpacity &&
                    activeVintagePreset.dustOpacity > 0 && (
                      <div
                        className="vintage-live-overlay vintage-live-dust"
                        aria-hidden="true"
                        style={{
                          opacity: activeVintagePreset.dustOpacity,
                        }}
                      />
                    )}
                </>
              )}

              {/* Global 35mm Light Streak Live Viewfinder Overlay (all filters, unmirrored) */}
              {liveStreakLayers && (
                <>
                  <div
                    className="vintage-live-overlay vintage-live-leak"
                    aria-hidden="true"
                    style={{
                      background: liveStreakLayers.radialCss,
                      mixBlendMode: "screen",
                      opacity: streakOpacity,
                    }}
                  />
                  <div
                    className="vintage-live-overlay vintage-live-leak"
                    aria-hidden="true"
                    style={{
                      background: liveStreakLayers.streakCss,
                      mixBlendMode: "screen",
                      opacity: 0.38 * streakOpacity,
                    }}
                  />
                </>
              )}

              {/* Live Retro Date Stamp Preview (unmirrored) */}
              {dateStampEnabled && (
                <div className="live-date-stamp" aria-hidden="true">
                  {liveDateText}
                </div>
              )}

              {/* Grid */}
              {showGrid && (
                <div className="camera-grid">
                  {Array.from({ length: 9 }, (_, index) => (
                    <span key={index} />
                  ))}
                </div>
              )}

              {/* Corners */}
              <div className="camera-corner corner-tl" />
              <div className="camera-corner corner-tr" />
              <div className="camera-corner corner-bl" />
              <div className="camera-corner corner-br" />

              {/* Floating Pose Guide Overlay (UI only, never captured) */}
              <PoseGuide
                poses={packPoses}
                photoCount={photoCount}
                currentShotIndex={capturedCount}
                selectedPackId={selectedPackId}
                onSelectPack={handleSelectPack}
                onShuffle={handleShufflePoses}
                showPoses={showPoses}
                onToggleShowPoses={() => setShowPoses((prev) => !prev)}
              />

              {/* Camera status */}
              {!videoReady && !error && (
                <div className="camera-loading">
                  <div className="loading-ring" />
                  <span>opening the booth...</span>
                </div>
              )}

              {/* Countdown */}
              {countdown !== null && (
                <motion.div
                  key={countdown}
                  className="countdown"
                  initial={{
                    scale: 1.45,
                    opacity: 0,
                  }}
                  animate={{
                    scale: 1,
                    opacity: 1,
                  }}
                  transition={{
                    duration: 0.22,
                  }}
                >
                  {countdown === 0 ? "✦" : countdown}
                </motion.div>
              )}

              {/* Flash */}
              {flash && (
                <motion.div
                  className="flash"
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                  exit={{
                    opacity: 0,
                  }}
                />
              )}
            </div>
          </div>

          {/* =================================
              CAMERA CONTROLS
             ================================= */}
          <div className="camera-controls">
            {/* Zoom */}
            <div className="zoom-control">
              <button
                type="button"
                onClick={() =>
                  setZoom((value) =>
                    Math.max(1, Number((value - 0.1).toFixed(1)))
                  )
                }
                disabled={zoom <= 1}
                aria-label="Zoom out"
              >
                <Minus size={14} />
              </button>

              <span>{zoom.toFixed(1)}×</span>

              <button
                type="button"
                onClick={() =>
                  setZoom((value) =>
                    Math.min(1.6, Number((value + 0.1).toFixed(1)))
                  )
                }
                aria-label="Zoom in"
              >
                <Plus size={14} />
              </button>
            </div>

            {/* Mobile-Only Front <-> Back Camera Switch */}
            {isMobile && (
              <button
                type="button"
                className={`glass-control-button flip-cam-button ${
                  facingMode === "environment" ? "control-active" : ""
                }`}
                onClick={toggleFacingMode}
                title="Switch between front and back camera"
              >
                <span>⇄</span>
                {facingMode === "user" ? "Back Cam" : "Front Cam"}
              </button>
            )}

            {/* Desktop Horizontal Mirror Toggle */}
            {!isMobile && (
              <button
                type="button"
                className={`glass-control-button ${
                  flipped ? "control-active" : ""
                }`}
                onClick={() => setFlipped((value) => !value)}
                title="Mirror camera horizontally"
              >
                <RotateCcw size={14} />
                Mirror
              </button>
            )}

            {/* Grid */}
            <button
              type="button"
              className={`glass-control-button ${
                showGrid ? "control-active" : ""
              }`}
              onClick={() => setShowGrid((value) => !value)}
              title="Toggle framing grid"
            >
              <Grid3X3 size={14} />
              Grid
            </button>

            {/* Retake Last Shot (in controls row) */}
            {capturedCount > 0 && !isCountingDown && (
              <button
                type="button"
                className="glass-control-button retake-control-btn"
                onClick={handleRetake}
                title="Undo and reshoot the previous photo"
              >
                <RotateCcw size={14} />
                Retake Last
              </button>
            )}
          </div>

          {/* Prompt */}
          <p className="prompt">{prompt}</p>

          {/* Error */}
          {error && <div className="camera-error">{error}</div>}

          {/* SNAP BUTTON & RETAKE PILL ROW */}
          <div className="snap-actions-row">
            <motion.button
              type="button"
              className="snap-button"
              onClick={onSnap}
              disabled={
                countdown !== null ||
                !!error ||
                !videoReady ||
                capturedCount >= photoCount
              }
              whileHover={{
                scale: 1.03,
              }}
              whileTap={{
                scale: 0.95,
              }}
            >
              <Camera size={18} />
              <span>
                {capturedCount === 0
                  ? "SNAP"
                  : `NEXT SHOT (${capturedCount + 1}/${photoCount})`}
              </span>
              <span className="snap-arrow">→</span>
            </motion.button>

            {/* Prominent Retake Pill beside/below Snap when photo taken */}
            {capturedCount > 0 && !isCountingDown && (
              <button
                type="button"
                className="retake-pill-button"
                onClick={handleRetake}
                title="Undo and reshoot the previous photo"
              >
                ↺ Retake Last
              </button>
            )}
          </div>

          {/* Filter Category Tabs + Retro Date Stamp Toggle */}
          <div className="filter-tabs-bar">
            <div className="filter-tab-pills" role="tablist" aria-label="Filter categories">
              <button
                type="button"
                role="tab"
                aria-selected={filterTab === "moods"}
                className={`filter-tab-pill ${filterTab === "moods" ? "active" : ""}`}
                onClick={() => handleSelectTab("moods")}
                disabled={countdown !== null}
              >
                Moods
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filterTab === "vintage"}
                className={`filter-tab-pill ${filterTab === "vintage" ? "active" : ""}`}
                onClick={() => handleSelectTab("vintage")}
                disabled={countdown !== null}
              >
                Vintage Cam
              </button>
            </div>

            <button
              type="button"
              className={`date-stamp-toggle ${dateStampEnabled ? "active" : ""}`}
              onClick={handleToggleDateStamp}
              disabled={countdown !== null}
              aria-pressed={dateStampEnabled}
              title={`Retro Date Stamp (${liveDateText})`}
            >
              <span className="date-stamp-dot" />
              <span>Date Stamp: {dateStampEnabled ? "ON" : "OFF"}</span>
            </button>
          </div>

          {/* Global 35mm Light Streak Position Bar + Intensity Slider */}
          <div className="streak-bar" role="group" aria-label="Light streak controls">
            <span className="streak-bar-label">Streak:</span>
            <div className="streak-pills">
              {LIGHT_STREAK_OPTIONS.map((opt) => {
                const isSelected = lightStreakPosition === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`streak-pill ${isSelected ? "active" : ""}`}
                    onClick={() => onSelectLightStreak(opt.id)}
                    disabled={countdown !== null}
                    aria-pressed={isSelected}
                  >
                    {opt.label}
                  </button>
                );
              })}

              {lightStreakPosition !== "off" && (
                <label className="streak-intensity-control" title="Light streak intensity">
                  <input
                    type="range"
                    min={10}
                    max={100}
                    step={1}
                    value={lightStreakIntensity}
                    onChange={(e) => setLightStreakIntensity(Number(e.target.value))}
                    disabled={countdown !== null}
                    className="streak-intensity-slider"
                    aria-label="Light streak intensity"
                  />
                  <span className="streak-intensity-value">
                    {lightStreakIntensity}%
                  </span>
                </label>
              )}
            </div>
          </div>

          {/* Filter selection cards */}
          <div className="camera-filter-list">
            {visibleFilters.map((item) => {
              const active = filter === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  className={`camera-filter-card ${active ? "selected" : ""}`}
                  onClick={() => setFilter(item.id)}
                  disabled={countdown !== null}
                  aria-label={`Use ${item.label} filter`}
                >
                  <LiveFilterPreview
                    sourceVideoRef={videoRef}
                    filterClass={item.className}
                    videoReady={videoReady}
                  />

                  <span className="camera-filter-name">{item.label}</span>

                  {active && (
                    <span className="camera-filter-check">
                      <Check size={10} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Progress dots */}
          <div className="progress-dots">
            {Array.from({ length: photoCount }, (_, index) => (
              <span
                key={index}
                className={
                  index < capturedCount
                    ? "done"
                    : index === capturedCount
                    ? "current"
                    : ""
                }
              >
                {index + 1}
              </span>
            ))}
          </div>

          <p className="camera-footer-note">
            made for silly poses &amp; good memories ♡
          </p>
        </div>
      </div>
    </motion.section>
  );
}