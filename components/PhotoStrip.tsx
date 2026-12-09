"use client";
import { toJpeg } from "html-to-image";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { getFilterStyle, type Filter } from "../lib/filters";
import {
  LIGHT_STREAK_OPTIONS,
  type LightStreakPosition,
  isVintageFilter,
  renderFilteredPhoto,
} from "../lib/vintageFilters";
import { removeStickerBg } from "../lib/removeStickerBg";
import StripCustomizer from "./StripCustomizer";
import StickerEditor from "./StickerEditor";

import {
  Download,
  Heart,
  RotateCcw,
  
} from "lucide-react";

import type {
  Dispatch,
  SetStateAction,
} from "react";

type StripStyle =
  | "classic"
  | "midnight"
  | "blush"
  | "lavender"
  | "film";

type StripLayout =
  | "classic"
  | "grid"
  | "horizontal";

type Decoration =
  | "none"
  | "hearts"
  | "doubleHeart"
  | "stars"
  | "glitter"
  | "ribbon"
  | "bow"
  | "flowers"
  | "daisy"
  | "tulip"
  | "cherries"
  | "strawberry"
  | "butterfly"
  | "moon"
  | "doodles"
  | "camera"
  | "clover";

type StripFont =
  | "classic"
  | "typewriter"
  | "handwritten";

type FilterOption = {
  id: Filter;
  label: string;
  className: string;
};

/* --------------------------------
   STICKER TYPES
-------------------------------- */

type StickerType =
  | "hearts"
  | "doubleHeart"
  | "stars"
  | "glitter"
  | "ribbon"
  | "bow"
  | "flowers"
  | "daisy"
  | "tulip"
  | "cherries"
  | "strawberry"
  | "butterfly"
  | "moon"
  | "doodles"
  | "camera"
  | "clover"
  | "custom";

type Sticker = {
  id: number;
  type: StickerType;
  symbol: string;
  imageUrl?: string;
  x: number;
  y: number;
  size: number;
  rotation?: number;
};

/* --------------------------------
   PROPS
-------------------------------- */

type PhotoStripProps = {
  photos: string[];

  filter: Filter;
  filters: FilterOption[];
  filteredClass: string;

  lightStreakPosition: LightStreakPosition;
  onSelectLightStreak: (pos: LightStreakPosition) => void;
  lightStreakIntensity: number;
  setLightStreakIntensity: Dispatch<SetStateAction<number>>;

  memory: string;

  setFilter: (filter: Filter) => void;

  setMemory: Dispatch<
    SetStateAction<string>
  >;

  /* customization */

  stripStyle: StripStyle;
  layout: StripLayout;
  decoration: Decoration;

  title: string;
  subtitle: string;

  showDate: boolean;
  showBranding: boolean;

  font: StripFont;

  customColor: string;

  /* setters */

  setStripStyle: Dispatch<
    SetStateAction<StripStyle>
  >;

  setLayout: Dispatch<
    SetStateAction<StripLayout>
  >;

  setDecoration: Dispatch<
    SetStateAction<Decoration>
  >;

  setTitle: Dispatch<
    SetStateAction<string>
  >;

  setSubtitle: Dispatch<
    SetStateAction<string>
  >;

  setShowDate: Dispatch<
    SetStateAction<boolean>
  >;

  setShowBranding: Dispatch<
    SetStateAction<boolean>
  >;

  setFont: Dispatch<
    SetStateAction<StripFont>
  >;

  setCustomColor: Dispatch<
    SetStateAction<string>
  >;

  onDownload: () => void;

  onReset: () => void;
};

/* --------------------------------
   STICKER SYMBOLS
-------------------------------- */

const stickerSymbols: Record<
  StickerType,
  string
> = {
  hearts: "♡",
  doubleHeart: "💕",
  stars: "✦",
  glitter: "✧",
  ribbon: "🎀",
  bow: "୨୧",
  flowers: "✿",
  daisy: "🌼",
  tulip: "🌷",
  cherries: "🍒",
  strawberry: "🍓",
  butterfly: "🦋",
  moon: "🌙",
  doodles: "☁",
  camera: "📷",
  clover: "🍀",
  custom: "🖼",
};

/* --------------------------------
   COMPONENT
-------------------------------- */

export default function PhotoStrip({
  photos,

  filter,
  filters,
  filteredClass,

  lightStreakPosition,
  onSelectLightStreak,
  lightStreakIntensity,
  setLightStreakIntensity,

  memory,
  setFilter,
  setMemory,

  stripStyle,
  layout,
  decoration,

  title,
  subtitle,

  showDate,
  showBranding,

  font,
  customColor,

  setStripStyle,
  setLayout,
  setDecoration,

  setTitle,
  setSubtitle,

  setShowDate,
  setShowBranding,

  setFont,

  setCustomColor,

  onDownload,
  onReset,
}: PhotoStripProps) {
  const [renderedPhotos, setRenderedPhotos] = useState<string[]>(photos);

  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(() => {
      void Promise.all(
        photos.map((rawUrl, frameIndex) =>
          renderFilteredPhoto(rawUrl, {
            filter,
            streakPosition: lightStreakPosition,
            streakIntensity: lightStreakIntensity,
            frameIndex,
          })
        )
      )
        .then((results) => {
          if (!cancelled) {
            setRenderedPhotos(results);
          }
        })
        .catch(() => {
          if (!cancelled) {
            setRenderedPhotos(photos);
          }
        });
    }, 40);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [photos, filter, lightStreakPosition, lightStreakIntensity]);

  const stripRef =
    useRef<HTMLDivElement>(null);

  /* --------------------------------
     STICKER STATE
  -------------------------------- */

  const [stickers, setStickers] =
    useState<Sticker[]>([]);

  const [selectedStickerId, setSelectedStickerId] =
    useState<number | null>(null);

  const [nextStickerId, setNextStickerId] =
    useState(1);

  const [autoRemoveBg, setAutoRemoveBg] =
    useState(true);

  const [isExporting, setIsExporting] =
    useState(false);

  /* --------------------------------
     ADD STICKER
  -------------------------------- */

  const addSticker = (
    type: StickerType
  ) => {

    const newSticker: Sticker = {
      id: nextStickerId,

      type,

      symbol: stickerSymbols[type],

      /*
        Start each sticker at a
        slightly different position.
      */

      x: 50 + (nextStickerId * 7) % 30,

      y: 15 + (nextStickerId * 11) % 65,

      size: 30,
      rotation: 0,
    };

    setStickers((current) => [
      ...current,
      newSticker,
    ]);

    setSelectedStickerId(
      newSticker.id
    );

    setNextStickerId(
      (current) => current + 1
    );
  };

  /* --------------------------------
     ADD CUSTOM IMAGE STICKER
  -------------------------------- */

  const addCustomSticker = async (
    rawImageUrl: string
  ) => {
    let finalImageUrl = rawImageUrl;

    if (autoRemoveBg) {
      try {
        finalImageUrl = await removeStickerBg(rawImageUrl);
      } catch (error) {
        console.warn("Auto-remove background failed, using original:", error);
      }
    }

    const newSticker: Sticker = {
      id: nextStickerId,
      type: "custom",
      symbol: "🖼",
      imageUrl: finalImageUrl,
      x: 50,
      y: 50,
      size: 48,
      rotation: 0,
    };

    setStickers((current) => [
      ...current,
      newSticker,
    ]);

    setSelectedStickerId(
      newSticker.id
    );

    setNextStickerId(
      (current) => current + 1
    );
  };

  /* --------------------------------
     CLIPBOARD PASTE LISTENER
  -------------------------------- */

  useEffect(() => {
    const handlePaste = (event: ClipboardEvent) => {
      const activeEl = document.activeElement;
      const tagName = activeEl?.tagName.toUpperCase();
      if (
        tagName === "INPUT" ||
        tagName === "TEXTAREA" ||
        (activeEl as HTMLElement)?.isContentEditable
      ) {
        return;
      }

      const items = event.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item.type.startsWith("image/")) {
          const file = item.getAsFile();
          if (file) {
            event.preventDefault();
            const reader = new FileReader();
            reader.onload = (loadEvent) => {
              const result = loadEvent.target?.result;
              if (typeof result === "string") {
                addCustomSticker(result);
              }
            };
            reader.readAsDataURL(file);
            break;
          }
        }
      }
    };

    window.addEventListener("paste", handlePaste);
    return () => {
      window.removeEventListener("paste", handlePaste);
    };
  }, [nextStickerId, autoRemoveBg]);

  /* --------------------------------
     SELECT STICKER
  -------------------------------- */

  const selectSticker = (
    id: number
  ) => {
    setSelectedStickerId(id);
  };

  /* --------------------------------
     DELETE STICKER
  -------------------------------- */

  const deleteSticker = (
    idToDelete?: number
  ) => {
    const targetId =
      idToDelete ?? selectedStickerId;

    if (
      targetId === null
    ) {
      return;
    }

    setStickers((current) =>
      current.filter(
        (sticker) =>
          sticker.id !==
          targetId
      )
    );

    if (
      selectedStickerId === targetId
    ) {
      setSelectedStickerId(null);
    }
  };

  /* --------------------------------
     UPDATE STICKER SIZE
  -------------------------------- */

  const updateStickerSizeById = (
    id: number,
    size: number
  ) => {
    setStickers((current) =>
      current.map((sticker) =>
        sticker.id === id
          ? {
              ...sticker,
              size,
            }
          : sticker
      )
    );
  };

  const updateStickerSize = (
    size: number
  ) => {
    if (
      selectedStickerId === null
    ) {
      return;
    }
    updateStickerSizeById(selectedStickerId, size);
  };
  

  /* --------------------------------
     UPDATE STICKER POSITION
  -------------------------------- */

  const updateStickerPosition = (
    id: number,
    x: number,
    y: number
  ) => {

    setStickers((current) =>
      current.map((sticker) =>
        sticker.id === id
          ? {
              ...sticker,
              x,
              y,
            }
          : sticker
      )
    );
  };
  

  /* --------------------------------
     UPDATE STICKER ROTATION
  -------------------------------- */

  const updateStickerRotationById = (
    id: number,
    rotation: number
  ) => {
    setStickers((current) =>
      current.map((sticker) =>
        sticker.id === id
          ? {
              ...sticker,
              rotation,
            }
          : sticker
      )
    );
  };

  /* --------------------------------
     CLICK OUTSIDE TO DESELECT STICKER
  -------------------------------- */

  useEffect(() => {
    const handlePointerDownOutside = (event: PointerEvent) => {
      if (selectedStickerId === null) return;

      const target = event.target as HTMLElement | null;
      if (!target) return;

      if (
        target.closest(".placed-sticker") ||
        target.closest(".sticker-controls") ||
        target.closest(".sticker-resize-handle") ||
        target.closest(".sticker-rotate-handle") ||
        target.closest(".sticker-delete-button") ||
        target.closest(".custom-sticker-upload-row") ||
        target.closest(".decoration-row")
      ) {
        return;
      }

      setSelectedStickerId(null);
    };

    window.addEventListener("pointerdown", handlePointerDownOutside);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDownOutside);
    };
  }, [selectedStickerId]);

  /* --------------------------------
     CURRENT SELECTED STICKER
  -------------------------------- */

  const selectedSticker =
    stickers.find(
      (sticker) =>
        sticker.id ===
        selectedStickerId
    );

  const decorationSize =
    selectedSticker?.size ?? 30;

   const downloadCurrentStrip = async () => {
    if (!stripRef.current || isExporting) return;

    try {
      setIsExporting(true);
      setSelectedStickerId(null);

      // Wait a tick for React to re-render without selection controls
      await new Promise((resolve) => setTimeout(resolve, 60));
      await document.fonts.ready;

      const dataUrl = await toJpeg(
        stripRef.current,
        {
          quality: 0.96,
          pixelRatio: Math.max(window.devicePixelRatio || 2, 2),
          cacheBust: true,
          backgroundColor:
            customColor || "#f5eee1",
          filter: (domNode: HTMLElement) => {
            if (
              domNode.classList &&
              (domNode.classList.contains("sticker-delete-button") ||
               domNode.classList.contains("sticker-resize-handle") ||
               domNode.classList.contains("sticker-rotate-handle") ||
               domNode.getAttribute?.("data-export-ignore") === "true")
            ) {
              return false;
            }
            return true;
          },
        }
      );

      const link = document.createElement("a");

      link.download =
        `${(
          memory.trim() ||
          "internet-photobooth"
        )
          .replace(/[^a-z0-9]+/gi, "-")
          .toLowerCase()}.jpg`;

      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error(
        "Failed to download strip:",
        error
      );
    } finally {
      setIsExporting(false);
    }
  };


  /* --------------------------------
     JSX START
  -------------------------------- */

  return (
    <motion.section
      key="result"
      className="result screen"
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
    >

      {/* HEADER */}

      <div className="result-header">

        <p className="eyebrow">
          YOU MADE A MEMORY ✦
        </p>

        <button
          className="icon-button"
          onClick={onReset}
          aria-label="Take another"
        >
          <RotateCcw size={18} />
        </button>

      </div>

      {/* PHOTO STRIP */}

      <motion.div
        ref={stripRef}
        className={`photo-strip strip-style-${stripStyle} layout-${layout} font-${font}`}

        style={{
          backgroundColor:
            customColor,
        }}

        onPointerDown={(e) => {
          if (e.target === stripRef.current) {
            setSelectedStickerId(null);
          }
        }}

        initial={{
          y: 100,
          rotate: 2,
          opacity: 0,
        }}

        animate={{
          y: 0,
          rotate: -1,
          opacity: 1,
        }}

        transition={{
          type: "spring",
          damping: 15,
        }}
      >

        {/* PHOTOS */}

        {photos.map(
          (photo, i) => {
            const skipCssOverlays =
              isVintageFilter(filter) || filter === "normal";

            return (
              <div
                className={`strip-photo ${skipCssOverlays ? "" : filteredClass}`}
                key={`${photo}-${i}`}
              >

                <img
                  src={renderedPhotos[i] ?? photo}
                  alt={`Photobooth shot ${i + 1}`}
                  style={{
                    filter: "none",
                  }}
                />

                {!skipCssOverlays && (
                  <>
                    <span
                      className="film-grain"
                      aria-hidden="true"
                    />

                    <span
                      className="photo-vignette"
                      aria-hidden="true"
                    />

                    <span
                      className={`photo-filter-overlay filter-overlay-${filter}`}
                      aria-hidden="true"
                    />

                    <span
                      className={`light-leak light-leak-${filter}`}
                      aria-hidden="true"
                    />
                  </>
                )}

              </div>
            );
          }
        )}

        {/* FOOTER */}

        <div className="strip-footer">

          {showBranding && (
            <strong>
              {title ||
                "THE INTERNET"}

              <br />

              {subtitle ||
                "PHOTOBOOTH"}
            </strong>
          )}

          <span>
            ♥
          </span>

          <small>
            {memory.trim() ||
              "a tiny memory"}
          </small>

        </div>

      <StickerEditor
        stickers={stickers}
        selectedStickerId={selectedStickerId}
        stripRef={stripRef}
        onSelect={selectSticker}
        onMove={updateStickerPosition}
        onResize={updateStickerSizeById}
        onRotate={updateStickerRotationById}
        onDelete={deleteSticker}
        isExporting={isExporting}
      />
      </motion.div>
            {/* LEFT COLUMN: FILTERS, MEMORY, ACTIONS */}

      <div className="result-left-column">

        {/* FILTERS */}

        <div className="filter-panel">

          <p className="section-label">
            CHOOSE YOUR FILTER
          </p>

          <div className="filter-row">

            {filters.map((f) => (

              <button
                key={f.id}

                className={`filter-choice ${
                  filter === f.id
                    ? "selected"
                    : ""
                }`}

                onClick={() =>
                  setFilter(f.id)
                }
              >

                <span
                  className={`filter-thumb ${f.className}`}
                >

                  <img
                    src={photos[0]}
                    alt=""
                    style={{
                      filter: getFilterStyle(f.id),
                    }}
                  />

                  <span
                    className={`photo-filter-overlay filter-overlay-${f.id}`}
                    aria-hidden="true"
                  />

                </span>

                <span>
                  {f.label}
                </span>

              </button>

            ))}

          </div>

        </div>

        {/* 35MM LIGHT STREAK CONTROLS (STRIP EDITOR) */}

        <div className="strip-streak-panel" role="group" aria-label="Strip light streak controls">
          <div className="strip-streak-header">
            <span className="section-label">STREAK:</span>
          </div>

          <div className="streak-pills strip-streak-pills">
            {LIGHT_STREAK_OPTIONS.map((opt) => {
              const isSelected = lightStreakPosition === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`streak-pill ${isSelected ? "active" : ""}`}
                  onClick={() => onSelectLightStreak(opt.id)}
                  aria-pressed={isSelected}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {lightStreakPosition !== "off" && (
            <label className="strip-streak-intensity-row">
              <span className="strip-streak-intensity-label">Intensity</span>
              <input
                type="range"
                min={10}
                max={100}
                step={1}
                value={lightStreakIntensity}
                onChange={(e) => setLightStreakIntensity(Number(e.target.value))}
                className="streak-intensity-slider strip-streak-slider"
                aria-label="Light streak intensity"
              />
              <span className="streak-intensity-value">
                {lightStreakIntensity}%
              </span>
            </label>
          )}
        </div>


        {/* MEMORY NAME */}

        <div className="memory-panel">

          <p className="section-label">
            NAME YOUR MEMORY
          </p>

          <div className="memory-input-wrap">

            <input
              value={
                memory
              }

              onChange={(e) =>
                setMemory(
                  e.target.value
                )
              }

              maxLength={32}

              placeholder="late night chaos"
            />

            <Heart size={17} />

          </div>

          {showDate && (

            <p className="date">

              {new Intl.DateTimeFormat(
                "en-US",
                {
                  month:
                    "long",

                  day:
                    "numeric",

                  year:
                    "numeric",
                }
              ).format(
                new Date()
              )}

            </p>

          )}

        </div>


        {/* ACTIONS */}

        <div className="actions">

          <button
            className="primary-button"
            onClick={downloadCurrentStrip}
          >
            <Download size={18} />
            DOWNLOAD STRIP
          </button>

          <button
            className="secondary-button"
            onClick={
              onReset
            }
          >
            <RotateCcw
              size={17}
            />
            TAKE ANOTHER
          </button>

        </div>

      </div>

      {/* CUSTOMIZER */}

      <StripCustomizer

        stripStyle={
          stripStyle
        }

        layout={
          layout
        }

        decoration={
          decoration
        }

        title={
          title
        }

        subtitle={
          subtitle
        }

        showDate={
          showDate
        }

        showBranding={
          showBranding
        }

        font={
          font
        }

        customColor={
          customColor
        }

        decorationSize={
          decorationSize
        }

        setStripStyle={
          setStripStyle
        }

        setLayout={
          setLayout
        }

        setDecoration={
          setDecoration
        }

        setTitle={
          setTitle
        }

        setSubtitle={
          setSubtitle
        }

        setShowDate={
          setShowDate
        }

        setShowBranding={
          setShowBranding
        }

        setFont={
          setFont
        }

        setCustomColor={
          setCustomColor
        }

        onDecorationSizeChange={
          updateStickerSize
        }

        onAddDecoration={
          addSticker
        }

        onAddCustomSticker={
          addCustomSticker
        }

        autoRemoveBg={
          autoRemoveBg
        }

        setAutoRemoveBg={
          setAutoRemoveBg
        }

      />


      {/* PRIVACY */}

      <p className="privacy">

        <span>
          🔒 photos stay on your device
        </span>

        <span>
          ☻ no sign up required
        </span>

        <span>
          ✦ works on desktop & mobile
        </span>

      </p>

    </motion.section>
  );
}
